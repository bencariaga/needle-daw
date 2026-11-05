/**
 * edit.ts — Audio editing operations for Needle DAW
 *
 * Each operation snapshots its target track buffers, creates replacement
 * AudioBuffers, and updates the focused waveform after applying the edit.
 *
 * The clipboard stores sample-rate/channel-preserving track groups so
 * selections can be copied and pasted across selected tracks.
 */

import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { removeSampleRange, sampleIndexToTimelineTime, sliceSampleRange, timelineSelectionToSampleRange, timelineTimeToSampleIndex } from '@/ts/main-page/track-waveform/audio/edit-range';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations/current-time';
import * as state from '@/ts/main-page/track-waveform/state';
import { captureTrackAudioHistory, getAudioEditTargets, getProject, restoreTrackAudioHistory, type PopulatedTrackModel } from '@/ts/project';

const MAX_UNDO_STEPS = 50;

interface ClipboardTrack {
    sampleRate: number;
    channels: Float32Array[];
}

interface TrackEditPlan {
    track: PopulatedTrackModel;
    buffer: AudioBuffer;
    range: [number, number];
}

interface TrackBufferChange {
    trackId: string;
    buffer: AudioBuffer;
    startOffset?: number;
}

let clipboard: ClipboardTrack[] | null = null;

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function getEditPlans(): TrackEditPlan[] {
    const selectionStart = Math.min(state.selectionStart, state.selectionEnd);
    const selectionEnd = Math.max(state.selectionStart, state.selectionEnd);
    return getAudioEditTargets().flatMap((track) => {
        const buffer = track.audioBuffer;
        if (!buffer) return [];
        const range = timelineSelectionToSampleRange(selectionStart, selectionEnd, track.startOffset, buffer.sampleRate, buffer.length);
        return range ? [{ track, buffer, range }] : [];
    });
}

export function hasAudioEditSelection(): boolean {
    return getEditPlans().length > 0;
}

/** Push a single-track or grouped snapshot onto the shared history stack. */
function saveToUndo(trackIds: string[]): boolean {
    const entries = trackIds.flatMap((trackId) => {
        const entry = captureTrackAudioHistory(trackId);
        return entry ? [entry] : [];
    });
    if (entries.length !== trackIds.length || entries.length === 0) return false;
    const historyEntry: state.HistoryEntry = entries.length === 1
        ? entries[0]!
        : { kind: 'audio-buffer-group', entries };
    const next = [...state.undoHistory, historyEntry];
    if (next.length > MAX_UNDO_STEPS) next.shift();
    state.setUndoHistory(next);
    state.setRedoHistory([]);
    return true;
}

/**
 * Create a new AudioBuffer that is a copy of `src`
 * with the region [startSample, endSample) replaced by `fill`.
 * If `fill` is null, the region is zeroed (silence).
 * If `fill` is a Float32Array[], it is pasted in.
 */
function regionReplace(src: AudioBuffer, startSample: number, endSample: number, fill: Float32Array[] | null): AudioBuffer {
    if (!state.audioCtx) throw new Error('No AudioContext');
    const numChannels = src.numberOfChannels;
    const newBuf = state.audioCtx.createBuffer(numChannels, src.length, src.sampleRate);
    for (let c = 0; c < numChannels; c++) {
        const srcData = src.getChannelData(c);
        const dst = newBuf.getChannelData(c);
        dst.set(srcData);
        if (fill === null) {
            dst.fill(0, startSample, endSample);
        } else if (fill[c]) {
            const len = Math.min(fill[c].length, endSample - startSample);
            dst.set(fill[c].subarray(0, len), startSample);
        }
    }
    return newBuf;
}

/**
 * Create a new AudioBuffer containing only [startSample, endSample) from src.
 */
function regionSlice(src: AudioBuffer, startSample: number, endSample: number): AudioBuffer {
    if (!state.audioCtx) throw new Error('No AudioContext');
    const numChannels = src.numberOfChannels;
    const length = endSample - startSample;
    const newBuf = state.audioCtx.createBuffer(numChannels, Math.max(1, length), src.sampleRate);
    for (let c = 0; c < numChannels; c++) {
        newBuf.getChannelData(c).set(sliceSampleRange(src.getChannelData(c), startSample, endSample));
    }
    return newBuf;
}

/**
 * Create a new AudioBuffer with [startSample, endSample) removed entirely.
 * Returns an AudioBuffer containing everything before and after the region.
 */
function regionRemove(src: AudioBuffer, startSample: number, endSample: number): AudioBuffer {
    if (!state.audioCtx) throw new Error('No AudioContext');
    const numChannels = src.numberOfChannels;
    const newLength = src.length - (endSample - startSample);
    const newBuf = state.audioCtx.createBuffer(numChannels, Math.max(1, newLength), src.sampleRate);
    for (let c = 0; c < numChannels; c++) {
        newBuf.getChannelData(c).set(removeSampleRange(src.getChannelData(c), startSample, endSample));
    }
    return newBuf;
}

/** Apply one atomic edit across tracks and refresh only the focused waveform. */
function applyBufferChanges(changes: TrackBufferChange[], pauseTime = state.pauseTime) {
    if (changes.length === 0) return;
    const interruptedPlayback = state.isPlaying || state.isFadingOut;
    if (interruptedPlayback) stop(true);
    state.setPauseTime(pauseTime);
    if (interruptedPlayback) {
        const latestHistory = state.undoHistory[state.undoHistory.length - 1];
        const entries = latestHistory?.kind === 'audio-buffer-group'
            ? latestHistory.entries
            : latestHistory?.kind === 'audio-buffer'
                ? [latestHistory]
                : [];
        entries.forEach((entry) => { entry.pauseTime = pauseTime; });
    }
    for (const change of changes) {
        const track = getProject().tracks.find((candidate) => candidate.id === change.trackId);
        if (!track) continue;
        track.audioBuffer = change.buffer;
        if (change.startOffset !== undefined) track.startOffset = change.startOffset;
        if (track.id === getProject().focusedTrackId) {
            if (change.startOffset !== undefined) state.setTrackStartOffset(change.startOffset);
            state.setAudioBuffer(change.buffer);
        }
    }
    window.dispatchEvent(new CustomEvent('project-update', { detail: getProject() }));
    drawWaveform();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

// ---------------------------------------------------------------------------
// Public edit operations
// ---------------------------------------------------------------------------

/** Silence (zero) the selected region without removing it. */
export function silenceSelection() {
    const plans = getEditPlans();
    if (!plans.length || !saveToUndo(plans.map(({ track }) => track.id))) return;
    const changes = plans.map(({ track, buffer, range: [startSample, endSample] }) => ({
        trackId: track.id,
        buffer: regionReplace(buffer, startSample, endSample, null),
    }));
    const pauseTime = state.isPlaying || state.isFadingOut ? getCurrentTime() : state.pauseTime;
    applyBufferChanges(changes, pauseTime);
}

/** Cut: copy selected region to clipboard, then remove it from the buffer. */
export function cutSelection() {
    const plans = getEditPlans();
    if (!plans.length || !saveToUndo(plans.map(({ track }) => track.id))) return;
    copySelection();
    const changes = plans.map(({ track, buffer, range: [startSample, endSample] }) => ({
        trackId: track.id,
        buffer: regionRemove(buffer, startSample, endSample),
    }));
    const focusedPlan = plans.find(({ track }) => track.id === getProject().focusedTrackId) ?? plans[0]!;
    const cutTime = sampleIndexToTimelineTime(focusedPlan.range[0], focusedPlan.track.startOffset, focusedPlan.buffer.sampleRate);
    state.setSelectionStart(cutTime);
    state.setSelectionEnd(cutTime);
    state.setPauseTime(cutTime);

    applyBufferChanges(changes, cutTime);
}

/** Copy the selected region into the clipboard without modifying the buffer. */
export function copySelection() {
    if (state.selectionStart === state.selectionEnd) return;
    const selectionStart = Math.min(state.selectionStart, state.selectionEnd);
    const selectionEnd = Math.max(state.selectionStart, state.selectionEnd);
    const targets = getAudioEditTargets();
    if (targets.length === 0) return;
    const copiedTracks = targets.map((track) => {
        const buffer = track.audioBuffer;
        const range = timelineSelectionToSampleRange(selectionStart, selectionEnd, track.startOffset, buffer.sampleRate, buffer.length);
        const [startSample, endSample] = range ?? [0, 0];
        return {
            sampleRate: buffer.sampleRate,
            channels: Array.from({ length: buffer.numberOfChannels }, (_, channel) => buffer.getChannelData(channel).slice(startSample, endSample)),
        };
    });
    if (copiedTracks.every(({ channels }) => channels.every((channel) => channel.length === 0))) return;
    clipboard = copiedTracks;
}

/** Delete (same as cut but does not update clipboard). */
export function deleteSelection() {
    const plans = getEditPlans();
    if (!plans.length || !saveToUndo(plans.map(({ track }) => track.id))) return;
    const changes = plans.map(({ track, buffer, range: [startSample, endSample] }) => ({
        trackId: track.id,
        buffer: regionRemove(buffer, startSample, endSample),
    }));
    const focusedPlan = plans.find(({ track }) => track.id === getProject().focusedTrackId) ?? plans[0]!;
    const cutTime = sampleIndexToTimelineTime(focusedPlan.range[0], focusedPlan.track.startOffset, focusedPlan.buffer.sampleRate);
    state.setSelectionStart(cutTime);
    state.setSelectionEnd(cutTime);
    state.setPauseTime(cutTime);

    applyBufferChanges(changes, cutTime);
}

/** Trim: remove everything OUTSIDE the selection. */
export function trimToSelection() {
    const plans = getEditPlans();
    if (!plans.length || !saveToUndo(plans.map(({ track }) => track.id))) return;
    const changes = plans.map(({ track, buffer, range: [startSample, endSample] }) => ({
        trackId: track.id,
        buffer: regionSlice(buffer, startSample, endSample),
        startOffset: sampleIndexToTimelineTime(startSample, track.startOffset, buffer.sampleRate),
    }));
    const focusedChange = changes.find(({ trackId }) => trackId === getProject().focusedTrackId) ?? changes[0]!;
    state.setSelectionStart(0);
    state.setSelectionEnd(0);
    state.setPauseTime(focusedChange.startOffset!);
    applyBufferChanges(changes, focusedChange.startOffset);
}

/** Undo the last edit operation. */
export function undo() {
    if (state.undoHistory.length === 0) return;
    const prev = state.undoHistory[state.undoHistory.length - 1];

    if (prev.kind === 'track-structure') {
        state.setUndoHistory(state.undoHistory.slice(0, -1));
        state.setRedoHistory([...state.redoHistory, prev]);
        prev.undo();
        return;
    }

    if (prev.kind === 'audio-buffer-group') {
        const currentEntries = prev.entries.map(({ trackId }) => captureTrackAudioHistory(trackId));
        if (currentEntries.some((entry) => !entry)) return;
        const validCurrentEntries = currentEntries.filter((entry): entry is state.AudioBufferHistoryEntry => entry !== null);
        if (state.isPlaying || state.isFadingOut) {
            const currentTime = getCurrentTime();
            validCurrentEntries.forEach((entry) => { entry.pauseTime = currentTime; });
            stop(true);
            state.setPlaybackStatus('paused');
        }
        for (const entry of prev.entries) {
            if (!restoreTrackAudioHistory(entry)) return;
        }
        state.setUndoHistory(state.undoHistory.slice(0, -1));
        const redoEntry: state.AudioBufferGroupHistoryEntry = { kind: 'audio-buffer-group', entries: validCurrentEntries };
        state.setRedoHistory([...state.redoHistory, redoEntry]);
        if (prev.entries.some(({ trackId }) => getProject().focusedTrackId === trackId)) drawWaveform();
        return;
    }

    const currentEntry = captureTrackAudioHistory(prev.trackId);
    if (!currentEntry) return;
    if (state.isPlaying || state.isFadingOut) {
        currentEntry.pauseTime = getCurrentTime();
        stop(true);
        state.setPlaybackStatus('paused');
    }
    if (!restoreTrackAudioHistory(prev)) return;
    state.setUndoHistory(state.undoHistory.slice(0, -1));
    state.setRedoHistory([...state.redoHistory, currentEntry]);
    if (getProject().focusedTrackId === prev.trackId) drawWaveform();
}

/** Redo the last undone operation. */
export function redo() {
    if (state.redoHistory.length === 0) return;
    const next = state.redoHistory[state.redoHistory.length - 1];

    if (next.kind === 'track-structure') {
        state.setRedoHistory(state.redoHistory.slice(0, -1));
        state.setUndoHistory([...state.undoHistory, next].slice(-50));
        next.redo();
        return;
    }

    if (next.kind === 'audio-buffer-group') {
        const currentEntries = next.entries.map(({ trackId }) => captureTrackAudioHistory(trackId));
        if (currentEntries.some((entry) => !entry)) return;
        const validCurrentEntries = currentEntries.filter((entry): entry is state.AudioBufferHistoryEntry => entry !== null);
        if (state.isPlaying || state.isFadingOut) {
            const currentTime = getCurrentTime();
            validCurrentEntries.forEach((entry) => { entry.pauseTime = currentTime; });
            stop(true);
            state.setPlaybackStatus('paused');
        }
        for (const entry of next.entries) {
            if (!restoreTrackAudioHistory(entry)) return;
        }
        state.setRedoHistory(state.redoHistory.slice(0, -1));
        const undoEntry: state.AudioBufferGroupHistoryEntry = { kind: 'audio-buffer-group', entries: validCurrentEntries };
        state.setUndoHistory([...state.undoHistory, undoEntry].slice(-MAX_UNDO_STEPS));
        if (next.entries.some(({ trackId }) => getProject().focusedTrackId === trackId)) drawWaveform();
        return;
    }

    const currentEntry = captureTrackAudioHistory(next.trackId);
    if (!currentEntry) return;
    if (state.isPlaying || state.isFadingOut) {
        currentEntry.pauseTime = getCurrentTime();
        stop(true);
        state.setPlaybackStatus('paused');
    }
    if (!restoreTrackAudioHistory(next)) return;
    state.setRedoHistory(state.redoHistory.slice(0, -1));
    state.setUndoHistory([...state.undoHistory, currentEntry].slice(-50));
    if (getProject().focusedTrackId === next.trackId) drawWaveform();
}

/** Expose current clipboard existence for UI enable/disable checks. */
export function hasClipboard(): boolean {
    return clipboard !== null;
}

export function canPasteToSelectedTracks(): boolean {
    const copiedTracks = clipboard;
    if (!copiedTracks || !state.audioCtx) return false;
    const targets = getAudioEditTargets();
    if (targets.length !== copiedTracks.length) return false;
    const hasTimeSelection = state.selectionStart !== state.selectionEnd;
    let hasPasteContent = false;
    for (let index = 0; index < targets.length; index++) {
        const track = targets[index]!;
        const source = copiedTracks[index]!;
        const buffer = track.audioBuffer;
        if ((source.channels[0]?.length ?? 0) === 0) continue;
        if (source.sampleRate !== buffer.sampleRate || source.channels.length !== buffer.numberOfChannels) return false;
        if (hasTimeSelection && !timelineSelectionToSampleRange(
            state.selectionStart,
            state.selectionEnd,
            track.startOffset,
            buffer.sampleRate,
            buffer.length,
        )) continue;
        hasPasteContent = true;
    }
    return hasPasteContent;
}

/** Paste clipboard contents at the current cursor position or replace the active selection. */
export function paste() {
    if (!clipboard || !state.audioCtx) return;
    const targets = getAudioEditTargets();
    if (targets.length !== clipboard.length) {
        state.setStatusRightText('Paste cancelled: select the same number of audio tracks as the copied tracks.');
        return;
    }

    const hasTimeSelection = state.selectionStart !== state.selectionEnd;
    const plans: { track: PopulatedTrackModel; newBuffer: AudioBuffer; insertStartTime: number; insertEndTime: number }[] = [];
    for (let index = 0; index < targets.length; index++) {
        const track = targets[index]!;
        const buffer = track.audioBuffer;
        const source = clipboard[index]!;
        const clipLength = source.channels[0]?.length ?? 0;
        if (clipLength === 0) continue;
        if (source.sampleRate !== buffer.sampleRate || source.channels.length !== buffer.numberOfChannels) {
            state.setStatusRightText('Paste cancelled: copied audio must match the selected track sample rate and channel count.');
            return;
        }

        const range = timelineSelectionToSampleRange(
            state.selectionStart,
            state.selectionEnd,
            track.startOffset,
            buffer.sampleRate,
            buffer.length,
        );
        if (hasTimeSelection && !range) continue;
        const insertSample = range
            ? range[0]
            : timelineTimeToSampleIndex(state.pauseTime, track.startOffset, buffer.sampleRate, buffer.length);
        const removeLength = range ? range[1] - range[0] : 0;
        const newLength = buffer.length - removeLength + clipLength;
        const newBuffer = state.audioCtx.createBuffer(buffer.numberOfChannels, Math.max(1, newLength), buffer.sampleRate);
        for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
            const sourceData = buffer.getChannelData(channel);
            const destination = newBuffer.getChannelData(channel);
            destination.set(sourceData.subarray(0, insertSample), 0);
            destination.set(source.channels[channel]!, insertSample);
            destination.set(sourceData.subarray(insertSample + removeLength), insertSample + clipLength);
        }
        plans.push({
            track,
            newBuffer,
            insertStartTime: sampleIndexToTimelineTime(insertSample, track.startOffset, buffer.sampleRate),
            insertEndTime: sampleIndexToTimelineTime(insertSample + clipLength, track.startOffset, buffer.sampleRate),
        });
    }
    if (!plans.length || !saveToUndo(plans.map(({ track }) => track.id))) return;
    const focusedPlan = plans.find(({ track }) => track.id === getProject().focusedTrackId) ?? plans[0]!;
    state.setSelectionStart(focusedPlan.insertStartTime);
    state.setSelectionEnd(focusedPlan.insertEndTime);
    state.setPauseTime(focusedPlan.insertEndTime);
    applyBufferChanges(plans.map(({ track, newBuffer }) => ({ trackId: track.id, buffer: newBuffer })), focusedPlan.insertEndTime);
}
