/**
 * edit.ts — Audio editing operations for Needle DAW
 *
 * Each operation:
 *  1. Saves the current buffer to the undo history stack.
 *  2. Produces a new AudioBuffer via Web Audio API (non-destructive).
 *  3. Updates state and triggers a waveform redraw.
 *
 * The clipboard holds raw Float32Array channel data (one per channel)
 * so it survives AudioBuffer recreation.
 */

import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { removeSampleRange, sampleIndexToTimelineTime, sliceSampleRange, timelineSelectionToSampleRange, timelineTimeToSampleIndex } from '@/ts/main-page/track-waveform/audio/edit-range';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations/current-time';
import * as state from '@/ts/main-page/track-waveform/state';
import { captureTrackAudioHistory, getProject, restoreTrackAudioHistory } from '@/ts/project';

const MAX_UNDO_STEPS = 50;

// In-memory clipboard: channel data arrays keyed by channel index.
let clipboard: Float32Array[] | null = null;

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/** Push the current buffer onto the undo stack, clear redo. */
function saveToUndo() {
    if (!state.audioBuffer) return;
    const trackId = getProject().focusedTrackId;
    if (!trackId) return;
    const entry = captureTrackAudioHistory(trackId);
    if (!entry) return;
    entry.pauseTime = state.isPlaying || state.isFadingOut ? getCurrentTime() : state.pauseTime;
    const next = [...state.undoHistory, entry];
    if (next.length > MAX_UNDO_STEPS) next.shift();
    state.setUndoHistory(next);
    state.setRedoHistory([]);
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

/** Map the timeline selection to the active clip's buffer-relative sample range. */
function selectionSamples(): [number, number] | null {
    if (!state.audioBuffer) return null;
    return timelineSelectionToSampleRange(state.selectionStart, state.selectionEnd, state.trackStartOffset, state.audioBuffer.sampleRate, state.audioBuffer.length);
}

/** Apply a new buffer and refresh the display. */
function applyNewBuffer(buf: AudioBuffer, pauseTime = state.pauseTime) {
    if (state.isPlaying || state.isFadingOut) stop(true);
    state.setPauseTime(pauseTime);
    state.setAudioBuffer(buf);
    drawWaveform();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

// ---------------------------------------------------------------------------
// Public edit operations
// ---------------------------------------------------------------------------

/** Silence (zero) the selected region without removing it. */
export function silenceSelection() {
    if (!state.audioBuffer) return;
    const range = selectionSamples();
    if (!range) return;
    saveToUndo();
    const [startSample, endSample] = range;
    const pauseTime = state.isPlaying || state.isFadingOut ? getCurrentTime() : state.pauseTime;
    applyNewBuffer(regionReplace(state.audioBuffer, startSample, endSample, null), pauseTime);
}

/** Cut: copy selected region to clipboard, then remove it from the buffer. */
export function cutSelection() {
    if (!state.audioBuffer) return;
    const range = selectionSamples();
    if (!range) return;
    saveToUndo();
    const [startSample, endSample] = range;

    // Copy region to clipboard
    clipboard = [];
    for (let c = 0; c < state.audioBuffer.numberOfChannels; c++) {
        clipboard.push(state.audioBuffer.getChannelData(c).slice(startSample, endSample));
    }

    const newBuf = regionRemove(state.audioBuffer, startSample, endSample);

    // Collapse selection to cut point
    const cutTime = sampleIndexToTimelineTime(startSample, state.trackStartOffset, state.audioBuffer.sampleRate);
    state.setSelectionStart(cutTime);
    state.setSelectionEnd(cutTime);
    state.setPauseTime(cutTime);

    applyNewBuffer(newBuf);
}

/** Copy the selected region into the clipboard without modifying the buffer. */
export function copySelection() {
    if (!state.audioBuffer) return;
    const range = selectionSamples();
    if (!range) return;
    const [startSample, endSample] = range;
    clipboard = [];
    for (let c = 0; c < state.audioBuffer.numberOfChannels; c++) {
        clipboard.push(state.audioBuffer.getChannelData(c).slice(startSample, endSample));
    }
}

/** Delete (same as cut but does not update clipboard). */
export function deleteSelection() {
    if (!state.audioBuffer) return;
    const range = selectionSamples();
    if (!range) return;
    saveToUndo();
    const [startSample, endSample] = range;

    const newBuf = regionRemove(state.audioBuffer, startSample, endSample);
    const cutTime = sampleIndexToTimelineTime(startSample, state.trackStartOffset, state.audioBuffer.sampleRate);
    state.setSelectionStart(cutTime);
    state.setSelectionEnd(cutTime);
    state.setPauseTime(cutTime);

    applyNewBuffer(newBuf);
}

/** Trim: remove everything OUTSIDE the selection. */
export function trimToSelection() {
    if (!state.audioBuffer) return;
    const range = selectionSamples();
    if (!range) return;
    saveToUndo();
    const [startSample, endSample] = range;
    const sliced = regionSlice(state.audioBuffer, startSample, endSample);

    state.setTrackStartOffset(sampleIndexToTimelineTime(startSample, state.trackStartOffset, state.audioBuffer.sampleRate));
    state.setSelectionStart(0);
    state.setSelectionEnd(0);
    state.setPauseTime(state.trackStartOffset);

    applyNewBuffer(sliced);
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

/** Paste clipboard contents at the current cursor position or replace the active selection. */
export function paste() {
    if (!clipboard || !state.audioBuffer || !state.audioCtx) return;
    saveToUndo();

    const rate = state.audioBuffer.sampleRate;
    const numChannels = state.audioBuffer.numberOfChannels;
    const clipLen = clipboard[0]?.length || 0;
    if (clipLen === 0) return;

    const range = selectionSamples();
    let insertSample: number;
    let removeLen = 0;

    if (range) {
        insertSample = range[0];
        removeLen = range[1] - range[0];
    } else {
        const insertTime = state.selectionStart === state.selectionEnd ? state.pauseTime : Math.min(state.selectionStart, state.selectionEnd);
        insertSample = timelineTimeToSampleIndex(insertTime, state.trackStartOffset, rate, state.audioBuffer.length);
    }

    const newLength = state.audioBuffer.length - removeLen + clipLen;
    const newBuf = state.audioCtx.createBuffer(numChannels, Math.max(1, newLength), rate);

    for (let c = 0; c < numChannels; c++) {
        const srcData = state.audioBuffer.getChannelData(c);
        const dst = newBuf.getChannelData(c);
        const clipData = clipboard[Math.min(c, clipboard.length - 1)];

        // Before insertion point
        dst.set(srcData.subarray(0, insertSample), 0);
        // Inserted clipboard data
        dst.set(clipData, insertSample);
        // After replacement/insertion point
        dst.set(srcData.subarray(insertSample + removeLen), insertSample + clipLen);
    }

    const insertStartTime = sampleIndexToTimelineTime(insertSample, state.trackStartOffset, rate);
    const newInsertEndTime = sampleIndexToTimelineTime(insertSample + clipLen, state.trackStartOffset, rate);
    state.setSelectionStart(insertStartTime);
    state.setSelectionEnd(newInsertEndTime);
    state.setPauseTime(newInsertEndTime);

    applyNewBuffer(newBuf);
}
