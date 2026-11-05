/**
 * project.ts — Multi-track Project Model & State Management
 *
 * Implements the multi-track mixing & project model for Needle DAW:
 * - Project definition with ID, title, sampleRate, tempo, timeSignature, tracks
 * - Per-track properties: identity, audio, mix controls, layout, and selection metadata
 * - Track creation, deletion, reordering, renaming, selection, mute, solo, gain, pan
 * - Project serialization: versioned .needle files, legacy JSON import, localStorage persistence
 * - Audio mixing: offline/real-time multi-track mixdown
 */

import { encodeWav } from '@/ts/main-page/track-waveform/audio/export';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import * as state from '@/ts/main-page/track-waveform/state';
import { clampClipStartOffset } from '@/ts/main-page/track-waveform/core/helpers/timeline';
// (readStorage / writeStorage reserved for future per-key persistence)

export interface TrackModel {
    id: string;
    name: string;
    gainDb: number;
    pan: number; // -1 to 1
    muted: boolean;
    soloed: boolean;
    collapsed: boolean;
    height?: number;
    channelSplitRatio?: number;
    color?: string;
    isSelected: boolean;
    startOffset: number; // seconds
    mediaId?: string;
    audioBuffer?: AudioBuffer | null;
}

export type PopulatedTrackModel = TrackModel & { audioBuffer: AudioBuffer };

export interface TrackPositionChange {
    moveBy(deltaSeconds: number): void;
    commit(): void;
}

export const DEFAULT_TRACK_HEIGHT = 350;
export const MIN_TRACK_HEIGHT = 220;
export const MAX_TRACK_HEIGHT = 800;

export interface ProjectModel {
    id: string;
    title: string;
    sampleRate: number;
    tempo: number;
    timeSignature: [number, number];
    tracks: TrackModel[];
    focusedTrackId: string | null;
    /** Compatibility alias for the focused track in older project integrations. */
    selectedTrackId: string | null;
}

const STORAGE_KEY_PROJECT = 'needle.project.current';
const PROJECT_FILE_MAGIC = new Uint8Array([78, 68, 87, 80, 82, 79, 74, 0]);
const PROJECT_FILE_VERSION = 2;
const PROJECT_FILE_HEADER_SIZE = 16;
const MAX_PROJECT_FILE_SIZE = 512 * 1024 * 1024;
const MAX_PROJECT_TRACKS = 256;
const MAX_TRACK_START_OFFSET_SECONDS = Number.MAX_SAFE_INTEGER / (2 * 384000);
let projectPickerSequence = 0;

interface ProjectMediaManifest {
    mediaId: string;
    sampleRate: number;
    channels: number;
    frameCount: number;
    encoding: 'float32le-planar';
    byteOffset: number;
    byteLength: number;
}

interface ProjectFileManifest {
    project: ProjectModel;
    media: ProjectMediaManifest[];
}

interface DecodedProjectFile {
    project: ProjectModel;
    audioBuffers: Map<string, AudioBuffer>;
    legacy: boolean;
}

function createDefaultProject(): ProjectModel {
    return {
        id: `proj-${Date.now()}`,
        title: 'Untitled Project',
        sampleRate: 44100,
        tempo: 120,
        timeSignature: [4, 4],
        tracks: [
            {
                id: 'track-1',
                name: 'Audio Track 1',
                gainDb: 0,
                pan: 0,
                muted: false,
                soloed: false,
                collapsed: false,
                height: DEFAULT_TRACK_HEIGHT,
                channelSplitRatio: 0.5,
                isSelected: true,
                startOffset: 0,
            },
        ],
        focusedTrackId: 'track-1',
        selectedTrackId: 'track-1',
    };
}

let currentProject: ProjectModel = (() => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY_PROJECT);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && Array.isArray(parsed.tracks) && parsed.tracks.length > 0) {
                const focusedTrackId = parsed.focusedTrackId ?? parsed.selectedTrackId ?? null;
                const focusedTrackExists = parsed.tracks.some((track: TrackModel) => track.id === focusedTrackId);
                return {
                    ...parsed,
                    focusedTrackId: focusedTrackExists ? focusedTrackId : parsed.tracks[0].id,
                    selectedTrackId: focusedTrackExists ? focusedTrackId : parsed.tracks[0].id,
                };
            }
        }
    } catch {
        // fallback
    }
    return createDefaultProject();
})();

let trackSelectionAnchorId: string | null = currentProject.tracks.find((track) => track.isSelected)?.id ?? currentProject.focusedTrackId;

interface TrackStructureSnapshot {
    project: ProjectModel;
    trackReferences: Map<string, TrackModel>;
    trackSelectionAnchorId: string | null;
    selectionStart: number;
    selectionEnd: number;
    pauseTime: number;
}

function cloneTrack(track: TrackModel): TrackModel {
    return { ...track };
}

function captureTrackStructureSnapshot(): TrackStructureSnapshot {
    return {
        project: {
            ...currentProject,
            timeSignature: [...currentProject.timeSignature],
            tracks: currentProject.tracks.map(cloneTrack),
        },
        trackReferences: new Map(currentProject.tracks.map((track) => [track.id, track])),
        trackSelectionAnchorId,
        selectionStart: state.selectionStart,
        selectionEnd: state.selectionEnd,
        pauseTime: state.pauseTime,
    };
}

function restoreTrackStructureSnapshot(snapshot: TrackStructureSnapshot): void {
    stopPlaybackForTrackMutation();
    const currentTracks = new Map(currentProject.tracks.map((track) => [track.id, track]));
    const restoredTracks = snapshot.project.tracks.map((savedTrack) => {
        const track = snapshot.trackReferences.get(savedTrack.id) ?? currentTracks.get(savedTrack.id) ?? cloneTrack(savedTrack);
        Object.assign(track, savedTrack);
        return track;
    });
    currentProject = {
        ...snapshot.project,
        timeSignature: [...snapshot.project.timeSignature],
        tracks: restoredTracks,
    };
    trackSelectionAnchorId = snapshot.trackSelectionAnchorId;

    const focusedTrack = getFocusedTrack();
    state.setAudioBuffer(focusedTrack?.audioBuffer ?? null);
    state.setTrackStartOffset(focusedTrack?.startOffset ?? 0);
    state.setChannelSplitRatio(focusedTrack?.channelSplitRatio ?? 0.5);
    syncFocusedTrackAudioControls(focusedTrack);
    state.setSelectionStart(snapshot.selectionStart);
    state.setSelectionEnd(snapshot.selectionEnd);
    state.setPauseTime(snapshot.pauseTime);
    notifyProjectChanged();
}

function recordTrackStructureChange(before: TrackStructureSnapshot, mergeKey?: string): void {
    const now = Date.now();
    const lastEntry = state.undoHistory[state.undoHistory.length - 1];
    if (mergeKey && lastEntry?.kind === 'track-structure' && lastEntry.mergeKey === mergeKey && now - lastEntry.lastUpdatedAt < 750) {
        lastEntry.refreshAfter?.();
        lastEntry.lastUpdatedAt = now;
    } else {
        let after = captureTrackStructureSnapshot();
        const entry: state.TrackStructureHistoryEntry = {
            kind: 'track-structure',
            undo: () => restoreTrackStructureSnapshot(before),
            redo: () => restoreTrackStructureSnapshot(after),
            mergeKey,
            lastUpdatedAt: now,
            refreshAfter: () => {
                after = captureTrackStructureSnapshot();
            },
        };
        state.setUndoHistory([...state.undoHistory, entry].slice(-50));
    }
    state.setRedoHistory([]);
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

function persistProject(): void {
    try {
        // Don't serialize non-serializable AudioBuffers into localStorage
        const serializable = {
            ...currentProject,
            tracks: currentProject.tracks.map(({ audioBuffer: _audioBuffer, ...rest }) => rest),
        };
        localStorage.setItem(STORAGE_KEY_PROJECT, JSON.stringify(serializable));
    } catch {
        // storage quota exceeded or disabled
    }
}

function notifyProjectChanged(): void {
    persistProject();
    window.dispatchEvent(new CustomEvent('project-update', { detail: currentProject }));
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

function stopPlaybackForTrackMutation(): void {
    if (!state.isPlaying && !state.isFadingOut) return;
    stop(true);
    state.setPlaybackStatus('paused');
}

function preventProjectReplacementDuringRecording(): boolean {
    if (!state.isRecording) return false;
    state.setStatusRightText('Project change cancelled. Stop recording before trying again.');
    return true;
}

export function getProject(): ProjectModel {
    return currentProject;
}

export function getTracks(): TrackModel[] {
    return currentProject.tracks;
}

export function getAudioEditTargets(): PopulatedTrackModel[] {
    return getTrackOperationTargets().filter((track): track is PopulatedTrackModel => track.audioBuffer !== null && track.audioBuffer !== undefined);
}

export function beginSelectedTrackPositionChange(): TrackPositionChange | null {
    const targets = getAudioEditTargets();
    if (targets.length === 0) return null;

    const before = captureTrackStructureSnapshot();
    const initialOffsets = new Map(targets.map((track) => [track.id, track.startOffset]));
    let changed = false;
    let committed = false;
    let playbackStopped = false;

    return {
        moveBy(deltaSeconds) {
            if (committed || !finiteNumber(deltaSeconds)) return;
            if (deltaSeconds === 0) return;
            if (!playbackStopped) {
                stopPlaybackForTrackMutation();
                playbackStopped = true;
            }
            const width = state.canvasInstance?.width ?? 0;
            const zoom = state.zoomLevel;
            changed = false;

            for (const track of targets) {
                if (!track.audioBuffer) continue;
                const initialOffset = initialOffsets.get(track.id);
                if (initialOffset === undefined) continue;
                const nextOffset = clampClipStartOffset(
                    initialOffset + deltaSeconds,
                    track.audioBuffer.duration,
                    width,
                    zoom,
                    track.audioBuffer.length,
                );
                track.startOffset = nextOffset;
                if (track.id === currentProject.focusedTrackId) state.setTrackStartOffset(nextOffset, false);
                changed ||= nextOffset !== initialOffset;
            }

            window.dispatchEvent(new CustomEvent('project-update', { detail: currentProject }));
            window.dispatchEvent(new CustomEvent('waveform-update'));
        },
        commit() {
            if (committed) return;
            committed = true;
            if (!changed) return;
            recordTrackStructureChange(before);
            notifyProjectChanged();
        },
    };
}

function getTrackOperationTargets(): TrackModel[] {
    const selectedTracks = currentProject.tracks.filter((track) => track.isSelected);
    return selectedTracks.length > 0 ? selectedTracks : [getFocusedTrack()].filter((track): track is TrackModel => Boolean(track));
}

export function canRemoveSelectedTracks(): boolean {
    return currentProject.tracks.length > 1;
}

export function removeSelectedTracks(): void {
    if (!canRemoveSelectedTracks()) return;
    const targets = getTrackOperationTargets();
    const targetIds = new Set(targets.map((track) => track.id));
    if (targetIds.size >= currentProject.tracks.length) {
        const keepId = currentProject.focusedTrackId ?? currentProject.tracks[0]!.id;
        targetIds.delete(keepId);
    }
    if (targetIds.size === 0) return;

    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    const firstRemovedIndex = currentProject.tracks.findIndex((track) => targetIds.has(track.id));
    currentProject.tracks = currentProject.tracks.filter((track) => !targetIds.has(track.id));
    if (currentProject.focusedTrackId && targetIds.has(currentProject.focusedTrackId)) {
        const nextFocused = currentProject.tracks[Math.min(firstRemovedIndex, currentProject.tracks.length - 1)]!;
        focusTrack(nextFocused.id);
    }
    if (!currentProject.tracks.some((track) => track.isSelected)) {
        const focusedTrack = getFocusedTrack();
        if (focusedTrack) focusedTrack.isSelected = true;
    }
    if (!currentProject.tracks.some((track) => track.id === trackSelectionAnchorId)) {
        trackSelectionAnchorId = currentProject.tracks.find((track) => track.isSelected)?.id ?? currentProject.focusedTrackId;
    }
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function toggleSelectedTracksMute(): void {
    const targets = getTrackOperationTargets();
    if (targets.length === 0) return;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    const nextMuted = !targets.every((track) => track.muted);
    targets.forEach((track) => { track.muted = nextMuted; });
    syncFocusedTrackAudioControls(getFocusedTrack());
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function toggleSelectedTracksSolo(): void {
    const targets = getTrackOperationTargets();
    if (targets.length === 0) return;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    const nextSoloed = !targets.every((track) => track.soloed);
    targets.forEach((track) => { track.soloed = nextSoloed; });
    syncFocusedTrackAudioControls(getFocusedTrack());
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function canDuplicateSelectedTracks(): boolean {
    const targets = getTrackOperationTargets();
    return targets.length > 0 && currentProject.tracks.length + targets.length <= MAX_PROJECT_TRACKS;
}

export function duplicateSelectedTracks(): TrackModel[] {
    const sources = getTrackOperationTargets();
    if (sources.length === 0) return [];
    if (currentProject.tracks.length + sources.length > MAX_PROJECT_TRACKS) {
        state.setStatusRightText(`Cannot duplicate tracks: the project limit is ${MAX_PROJECT_TRACKS} tracks.`);
        return [];
    }

    const before = captureTrackStructureSnapshot();
    const sourceIds = new Set(sources.map((track) => track.id));
    const insertionIndex = Math.max(...sources.map((track) => currentProject.tracks.indexOf(track))) + 1;
    const duplicates = sources.map((source) => {
        const id = createTrackId();
        return {
            ...source,
            id,
            name: `${source.name} copy`,
            isSelected: true,
            mediaId: source.audioBuffer ? `media-${id}` : undefined,
        };
    });
    currentProject.tracks.forEach((track) => {
        if (sourceIds.has(track.id)) track.isSelected = false;
    });
    currentProject.tracks.splice(insertionIndex, 0, ...duplicates);
    trackSelectionAnchorId = duplicates[0]!.id;
    focusTrack(duplicates[0]!.id);
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return duplicates;
}

export function getSelectedTrack(): TrackModel | undefined {
    return getFocusedTrack();
}

export function getFocusedTrack(): TrackModel | undefined {
    return currentProject.tracks.find((track) => track.id === currentProject.focusedTrackId);
}

export function captureTrackAudioHistory(trackId: string): state.AudioBufferHistoryEntry | null {
    const track = currentProject.tracks.find((candidate) => candidate.id === trackId);
    if (!track) return null;
    return {
        kind: 'audio-buffer',
        trackId,
        buffer: track.audioBuffer ?? null,
        mediaId: track.mediaId,
        selectionStart: state.selectionStart,
        selectionEnd: state.selectionEnd,
        pauseTime: state.pauseTime,
        trackStartOffset: track.startOffset,
    };
}

export function restoreTrackAudioHistory(entry: state.AudioBufferHistoryEntry): boolean {
    const track = currentProject.tracks.find((candidate) => candidate.id === entry.trackId);
    if (!track) {
        state.setStatusRightText('Unable to restore audio history because its track no longer exists.');
        return false;
    }

    track.audioBuffer = entry.buffer;
    if (entry.mediaId) track.mediaId = entry.mediaId;
    else delete track.mediaId;
    track.startOffset = entry.trackStartOffset;
    state.setSelectionStart(entry.selectionStart);
    state.setSelectionEnd(entry.selectionEnd);
    state.setPauseTime(entry.pauseTime);

    if (currentProject.focusedTrackId === track.id) {
        state.setTrackStartOffset(entry.trackStartOffset);
        state.setAudioBuffer(entry.buffer);
        if (entry.mediaId) track.mediaId = entry.mediaId;
        else delete track.mediaId;
    }
    notifyProjectChanged();
    return true;
}

export function addTrack(name?: string): TrackModel {
    const before = captureTrackStructureSnapshot();
    const trackNumber = currentProject.tracks.length + 1;
    const id = createTrackId();
    const newTrack: TrackModel = {
        id,
        name: name || `Audio Track ${trackNumber}`,
        gainDb: 0,
        pan: 0,
        muted: false,
        soloed: false,
        collapsed: false,
        height: DEFAULT_TRACK_HEIGHT,
        channelSplitRatio: 0.5,
        isSelected: false,
        startOffset: 0,
    };
    currentProject.tracks.push(newTrack);
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return newTrack;
}

export function addAudioTrack(audioBuffer: AudioBuffer, name: string): TrackModel {
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    const displayName = name.replace(/\.[^.]+$/, '').trim();
    const selectedTrack = getSelectedTrack();
    if (selectedTrack && !selectedTrack.audioBuffer) {
        selectedTrack.audioBuffer = audioBuffer;
        selectedTrack.name = displayName || selectedTrack.name;
        selectedTrack.mediaId = `media-${selectedTrack.id}`;
        state.setAudioBuffer(audioBuffer);
        recordTrackStructureChange(before);
        notifyProjectChanged();
        return selectedTrack;
    }

    const trackNumber = currentProject.tracks.length + 1;
    const id = createTrackId();
    const track: TrackModel = {
        id,
        name: displayName || `Audio Track ${trackNumber}`,
        gainDb: 0,
        pan: 0,
        muted: false,
        soloed: false,
        collapsed: false,
        height: DEFAULT_TRACK_HEIGHT,
        channelSplitRatio: 0.5,
        isSelected: false,
        startOffset: 0,
    };
    currentProject.tracks.push(track);
    track.audioBuffer = audioBuffer;
    track.mediaId = `media-${track.id}`;
    selectTrack(track.id);
    recordTrackStructureChange(before);
    return track;
}

function createTrackId(): string {
    let id: string;
    do {
        id = `track-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    } while (currentProject.tracks.some((track) => track.id === id));
    return id;
}

export function removeTrack(id: string): void {
    if (currentProject.tracks.length <= 1) {
        return;
    }
    const removedIndex = currentProject.tracks.findIndex((track) => track.id === id);
    if (removedIndex < 0) return;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    const wasFocused = currentProject.focusedTrackId === id;
    currentProject.tracks = currentProject.tracks.filter((t) => t.id !== id);
    if (wasFocused) {
        const nextFocused = currentProject.tracks[Math.min(removedIndex, currentProject.tracks.length - 1)]!;
        focusTrack(nextFocused.id);
    }
    if (trackSelectionAnchorId === id) {
        trackSelectionAnchorId = currentProject.tracks.find((track) => track.isSelected)?.id ?? currentProject.focusedTrackId;
    }
    if (!currentProject.tracks.some((track) => track.isSelected) && currentProject.focusedTrackId) {
        const focusedTrack = currentProject.tracks.find((track) => track.id === currentProject.focusedTrackId);
        if (focusedTrack) focusedTrack.isSelected = true;
    }
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function duplicateTrack(id: string): TrackModel | undefined {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    if (index < 0) return undefined;
    const before = captureTrackStructureSnapshot();
    const source = currentProject.tracks[index]!;
    const duplicateId = createTrackId();

    const duplicate: TrackModel = {
        ...source,
        id: duplicateId,
        name: `${source.name} copy`,
        isSelected: false,
        mediaId: source.audioBuffer ? `media-${duplicateId}` : undefined,
    };
    currentProject.tracks.splice(index + 1, 0, duplicate);
    selectTrack(duplicate.id);
    recordTrackStructureChange(before);
    return duplicate;
}

export function moveTrack(id: string, destinationIndex: number): void {
    const currentIndex = currentProject.tracks.findIndex((track) => track.id === id);
    if (currentIndex < 0 || !Number.isInteger(destinationIndex)) return;
    const targetIndex = Math.max(0, Math.min(destinationIndex, currentProject.tracks.length - 1));
    if (currentIndex === targetIndex) return;
    const before = captureTrackStructureSnapshot();
    const [track] = currentProject.tracks.splice(currentIndex, 1);
    currentProject.tracks.splice(targetIndex, 0, track!);
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function moveTrackUp(id: string): void {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    if (index > 0) moveTrack(id, index - 1);
}

export function moveTrackDown(id: string): void {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    if (index >= 0 && index < currentProject.tracks.length - 1) moveTrack(id, index + 1);
}

export function moveTrackToTop(id: string): void {
    moveTrack(id, 0);
}

export function moveTrackToBottom(id: string): void {
    moveTrack(id, currentProject.tracks.length - 1);
}

function syncFocusedTrackAudioControls(track?: TrackModel): void {
    state.setTrackGainDb(track?.gainDb ?? 0);
    state.setTrackPan(track?.pan ?? 0);
    state.applyMute(track?.muted ?? false);
    state.setIsSoloed(currentProject.tracks.some((candidate) => candidate.soloed));
}

function createBufferCopy(source: AudioBuffer, channels: number): AudioBuffer | null {
    if (!state.audioCtx) {
        state.setStatusRightText('Audio is not initialized. Retry audio before changing track channels.');
        return null;
    }
    return state.audioCtx.createBuffer(channels, source.length, source.sampleRate);
}

export function canSplitStereoTrack(id: string): boolean {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    return Boolean(state.audioCtx && currentProject.tracks.length < MAX_PROJECT_TRACKS && track?.audioBuffer?.numberOfChannels === 2);
}

function splitStereoTrack(id: string, keepStereoPanning: boolean): boolean {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    const track = currentProject.tracks[index];
    if (currentProject.tracks.length >= MAX_PROJECT_TRACKS || !track?.audioBuffer || track.audioBuffer.numberOfChannels !== 2) return false;

    const leftBuffer = createBufferCopy(track.audioBuffer, 1);
    if (!leftBuffer) return false;
    const rightBuffer = createBufferCopy(track.audioBuffer, 1);
    if (!rightBuffer) return false;
    leftBuffer.getChannelData(0).set(track.audioBuffer.getChannelData(0));
    rightBuffer.getChannelData(0).set(track.audioBuffer.getChannelData(1));

    const rightId = createTrackId();
    const rightTrack: TrackModel = {
        ...track,
        id: rightId,
        name: `${track.name} Right`,
        pan: keepStereoPanning ? 1 : 0,
        channelSplitRatio: 0.5,
        isSelected: track.isSelected,
        mediaId: `media-${rightId}`,
        audioBuffer: rightBuffer,
    };

    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    focusTrack(id);
    state.setTrackStartOffset(track.startOffset);
    track.name = `${track.name} Left`;
    track.pan = keepStereoPanning ? -1 : 0;
    track.channelSplitRatio = 0.5;
    track.audioBuffer = leftBuffer;
    currentProject.tracks.splice(index + 1, 0, rightTrack);
    state.setAudioBuffer(leftBuffer);
    syncFocusedTrackAudioControls(track);
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return true;
}

/** Split a stereo track into hard-left and hard-right mono tracks. */
export function splitStereoTrackToPannedMono(id: string): boolean {
    return splitStereoTrack(id, true);
}

/** Split a stereo track into two center-panned mono tracks. */
export function splitStereoToMono(id: string): boolean {
    return splitStereoTrack(id, false);
}

interface StereoMergeLayout {
    firstOffset: number;
    secondOffset: number;
    startOffset: number;
    frameCount: number;
    pan: number;
}

function getStereoMergeLayout(id: string): StereoMergeLayout | null {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    const first = currentProject.tracks[index];
    const second = currentProject.tracks[index + 1];
    const firstBuffer = first?.audioBuffer;
    const secondBuffer = second?.audioBuffer;
    if (!first || !second || !firstBuffer || !secondBuffer || firstBuffer.numberOfChannels !== 1 || secondBuffer.numberOfChannels !== 1) return null;
    if (firstBuffer.sampleRate !== secondBuffer.sampleRate || first.gainDb !== second.gainDb || first.muted !== second.muted || first.soloed !== second.soloed) return null;

    const panMatches = first.pan === 0 && second.pan === 0;
    const isPannedStereoPair = first.pan === -1 && second.pan === 1;
    if (!panMatches && !isPannedStereoPair) return null;

    const sampleRate = firstBuffer.sampleRate;
    const startOffset = Math.min(first.startOffset, second.startOffset);
    const firstSampleOffset = (first.startOffset - startOffset) * sampleRate;
    const secondSampleOffset = (second.startOffset - startOffset) * sampleRate;
    const firstOffset = Math.round(firstSampleOffset);
    const secondOffset = Math.round(secondSampleOffset);
    if (Math.abs(firstSampleOffset - firstOffset) > 0.0001 || Math.abs(secondSampleOffset - secondOffset) > 0.0001) return null;

    const frameCount = Math.max(firstOffset + firstBuffer.length, secondOffset + secondBuffer.length);
    const byteLength = frameCount * 2 * Float32Array.BYTES_PER_ELEMENT;
    if (!Number.isSafeInteger(frameCount) || frameCount < 1 || !Number.isSafeInteger(byteLength) || byteLength > MAX_PROJECT_FILE_SIZE) return null;
    return {
        firstOffset,
        secondOffset,
        startOffset,
        frameCount,
        pan: isPannedStereoPair ? 0 : first.pan,
    };
}

/** Whether this mono track and its immediately following mono track can be joined without resampling. */
export function canMakeStereoTrack(id: string): boolean {
    return Boolean(state.audioCtx && getStereoMergeLayout(id));
}

/** Combine this mono track and the following mono track as left and right stereo channels. */
export function makeStereoTrack(id: string): boolean {
    const index = currentProject.tracks.findIndex((track) => track.id === id);
    const first = currentProject.tracks[index];
    const second = currentProject.tracks[index + 1];
    const layout = getStereoMergeLayout(id);
    if (!first?.audioBuffer || !second?.audioBuffer || !layout) return false;

    if (!state.audioCtx) {
        state.setStatusRightText('Audio is not initialized. Retry audio before changing track channels.');
        return false;
    }
    const stereoBuffer = state.audioCtx.createBuffer(2, layout.frameCount, first.audioBuffer.sampleRate);
    stereoBuffer.getChannelData(0).set(first.audioBuffer.getChannelData(0), layout.firstOffset);
    stereoBuffer.getChannelData(1).set(second.audioBuffer.getChannelData(0), layout.secondOffset);

    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    focusTrack(id);
    first.audioBuffer = stereoBuffer;
    first.startOffset = layout.startOffset;
    first.pan = layout.pan;
    first.channelSplitRatio = 0.5;
    first.isSelected ||= second.isSelected;
    if (trackSelectionAnchorId === second.id) trackSelectionAnchorId = id;
    currentProject.tracks.splice(index + 1, 1);
    state.setAudioBuffer(stereoBuffer);
    state.setTrackStartOffset(first.startOffset);
    syncFocusedTrackAudioControls(first);
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return true;
}

/** Exchange the left and right channels without changing the track's identity or metadata. */
export function swapStereoChannels(id: string): boolean {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    const source = track?.audioBuffer;
    if (!track || !source || source.numberOfChannels !== 2) return false;
    const swappedBuffer = createBufferCopy(source, 2);
    if (!swappedBuffer) return false;
    swappedBuffer.getChannelData(0).set(source.getChannelData(1));
    swappedBuffer.getChannelData(1).set(source.getChannelData(0));

    stopPlaybackForTrackMutation();
    focusTrack(id);
    state.setTrackStartOffset(track.startOffset);
    const previousBuffer = track.audioBuffer;
    if (!previousBuffer) return false;
    const historyEntry: state.AudioBufferHistoryEntry = {
        kind: 'audio-buffer',
        trackId: id,
        buffer: previousBuffer,
        selectionStart: state.selectionStart,
        selectionEnd: state.selectionEnd,
        pauseTime: state.pauseTime,
        trackStartOffset: track.startOffset,
    };
    state.setUndoHistory([...state.undoHistory, historyEntry].slice(-50));
    state.setRedoHistory([]);
    track.audioBuffer = swappedBuffer;
    state.setAudioBuffer(swappedBuffer);
    syncFocusedTrackAudioControls(track);
    notifyProjectChanged();
    return true;
}

export function canSwapStereoChannels(id: string): boolean {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    return Boolean(state.audioCtx && track?.audioBuffer?.numberOfChannels === 2);
}

export function setTrackHeight(id: string, height: number): void {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    if (!track || !finiteNumber(height)) return;
    const boundedHeight = Math.round(Math.max(MIN_TRACK_HEIGHT, Math.min(MAX_TRACK_HEIGHT, height)));
    if ((track.height ?? DEFAULT_TRACK_HEIGHT) === boundedHeight) return;
    track.height = boundedHeight;
    notifyProjectChanged();
}

export function setTrackChannelSplitRatio(id: string, ratio: number): void {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    if (!track || !finiteNumber(ratio)) return;
    const boundedRatio = Math.max(0.1, Math.min(0.9, ratio));
    if ((track.channelSplitRatio ?? 0.5) === boundedRatio) return;
    track.channelSplitRatio = boundedRatio;
    if (currentProject.focusedTrackId === id && state.channelSplitRatio !== boundedRatio) {
        state.setChannelSplitRatio(boundedRatio);
    }
    notifyProjectChanged();
}

export function toggleTrackCollapsed(id: string): void {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    if (!track) return;
    const before = captureTrackStructureSnapshot();
    track.collapsed = !track.collapsed;
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function renameTrack(id: string, newName: string): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    const trimmedName = newName.trim();
    if (!track || !trimmedName || track.name === trimmedName) return;
    const before = captureTrackStructureSnapshot();
    track.name = trimmedName;
    recordTrackStructureChange(before);
    notifyProjectChanged();
}

export function focusTrack(id: string): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (!track) return;
    if (currentProject.focusedTrackId === id) return;
    currentProject.focusedTrackId = id;
    currentProject.selectedTrackId = id;
    state.setAudioBuffer(track.audioBuffer ?? null);
    state.setTrackStartOffset(track.startOffset);
    state.setChannelSplitRatio(track.channelSplitRatio ?? 0.5);
    syncFocusedTrackAudioControls(track);
    notifyProjectChanged();
}

export function selectTrack(id: string): void {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    if (!track) return;
    for (const candidate of currentProject.tracks) candidate.isSelected = candidate.id === id;
    trackSelectionAnchorId = id;
    focusTrack(id);
    notifyProjectChanged();
}

export function toggleTrackSelection(id: string): void {
    const track = currentProject.tracks.find((candidate) => candidate.id === id);
    if (!track) return;
    track.isSelected = !track.isSelected;
    if (track.isSelected) {
        trackSelectionAnchorId = id;
    } else if (trackSelectionAnchorId === id) {
        trackSelectionAnchorId = currentProject.tracks.find((candidate) => candidate.isSelected)?.id ?? currentProject.focusedTrackId;
    }
    notifyProjectChanged();
}

export function selectTrackRange(id: string): void {
    const anchorIndex = currentProject.tracks.findIndex((track) => track.id === trackSelectionAnchorId);
    const targetIndex = currentProject.tracks.findIndex((track) => track.id === id);
    if (anchorIndex < 0 || targetIndex < 0) return;
    const rangeStart = Math.min(anchorIndex, targetIndex);
    const rangeEnd = Math.max(anchorIndex, targetIndex);
    currentProject.tracks.forEach((track, index) => {
        track.isSelected = index >= rangeStart && index <= rangeEnd;
    });
    focusTrack(id);
    notifyProjectChanged();
}

export function setTrackGain(id: string, gainDb: number): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (!track || !finiteNumber(gainDb) || track.gainDb === gainDb) return;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    track.gainDb = gainDb;
    if (id === currentProject.focusedTrackId) state.setTrackGainDb(gainDb);
    recordTrackStructureChange(before, `gain:${id}`);
    notifyProjectChanged();
}

export function setTrackPan(id: string, pan: number): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (!track || !finiteNumber(pan)) return;
    const boundedPan = Math.max(-1, Math.min(1, pan));
    if (track.pan === boundedPan) return;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    track.pan = boundedPan;
    if (id === currentProject.focusedTrackId) state.setTrackPan(boundedPan);
    recordTrackStructureChange(before, `pan:${id}`);
    notifyProjectChanged();
}

export function toggleTrackMute(id: string): boolean {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (!track) return false;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    track.muted = !track.muted;
    if (id === currentProject.focusedTrackId) state.applyMute(track.muted);
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return track.muted;
}

export function toggleTrackSolo(id: string): boolean {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (!track) return false;
    stopPlaybackForTrackMutation();
    const before = captureTrackStructureSnapshot();
    track.soloed = !track.soloed;
    state.setIsSoloed(currentProject.tracks.some((candidate) => candidate.soloed));
    recordTrackStructureChange(before);
    notifyProjectChanged();
    return track.soloed;
}

export function updateTrackProperties(id: string, updates: Partial<Omit<TrackModel, 'id'>>): void {
    const track = currentProject.tracks.find((t) => t.id === id);
    if (track) {
        if ('startOffset' in updates && (!finiteNumber(updates.startOffset) || Math.abs(updates.startOffset) > MAX_TRACK_START_OFFSET_SECONDS)) {
            throw new RangeError('Track start offset is outside the safe timeline range.');
        }
        if (['audioBuffer', 'gainDb', 'muted', 'pan', 'soloed', 'startOffset'].some((key) => key in updates)) {
            stopPlaybackForTrackMutation();
        }
        Object.assign(track, updates);
        if (currentProject.focusedTrackId === id) {
            if ('audioBuffer' in updates) state.setAudioBuffer(track.audioBuffer ?? null);
            if ('startOffset' in updates) state.setTrackStartOffset(track.startOffset);
            if ('channelSplitRatio' in updates) state.setChannelSplitRatio(track.channelSplitRatio ?? 0.5);
            syncFocusedTrackAudioControls(track);
        }
        notifyProjectChanged();
    }
}

export function setProjectTempo(tempo: number): void {
    currentProject.tempo = Math.max(20, Math.min(400, tempo));
    notifyProjectChanged();
}

export function setProjectTimeSignature(num: number, den: number): void {
    currentProject.timeSignature = [num, den];
    notifyProjectChanged();
}

export function newProject(title = 'Untitled Project'): void {
    if (preventProjectReplacementDuringRecording()) return;
    if (state.isPlaying || state.isFadingOut) stop(true);
    currentProject = createDefaultProject();
    trackSelectionAnchorId = currentProject.tracks.find((track) => track.isSelected)?.id ?? currentProject.focusedTrackId;
    currentProject.title = title;
    state.setAudioBuffer(null);
    state.setTrackStartOffset(0);
    state.setChannelSplitRatio(0.5);
    syncFocusedTrackAudioControls(getFocusedTrack());
    state.setUndoHistory([]);
    state.setRedoHistory([]);
    state.setPauseTime(0);
    state.setPlaybackStatus('stopped');
    state.setSelectionStart(0);
    state.setSelectionEnd(0);
    notifyProjectChanged();
    window.dispatchEvent(new CustomEvent('project-activated', { detail: currentProject.id }));
}

/** Associate the active waveform buffer with the selected project track. */
export function associatePrimaryTrackWithAudio(): void {
    const selectedTrack = getSelectedTrack();
    if (!selectedTrack || !state.audioBuffer) return;
    selectedTrack.audioBuffer = state.audioBuffer;
    selectedTrack.mediaId ??= `media-${selectedTrack.id}`;
    notifyProjectChanged();
}

window.addEventListener('active-audio-buffer-change', (event) => {
    const track = getSelectedTrack();
    if (!track) return;
    const audioBuffer = (event as CustomEvent<AudioBuffer | null>).detail;
    track.audioBuffer = audioBuffer;
    if (audioBuffer) track.mediaId ??= `media-${track.id}`;
    else delete track.mediaId;
    persistProject();
    window.dispatchEvent(new CustomEvent('project-update', { detail: currentProject }));
});

window.addEventListener('active-track-offset-change', (event) => {
    const track = getSelectedTrack();
    const offset = (event as CustomEvent<number>).detail;
    if (!track?.audioBuffer || !finiteNumber(offset)) return;
    if (track.startOffset !== offset) stopPlaybackForTrackMutation();
    track.startOffset = offset;
    persistProject();
});

function serializableProject(project: ProjectModel): ProjectModel {
    return {
        ...project,
        tracks: project.tracks.map(({ audioBuffer: _audioBuffer, ...track }) => track),
    };
}

function createProjectFile(): ArrayBuffer {
    let projectChanged = false;
    if (!currentProject.tracks.length) throw new Error('A project must contain a track.');
    const selectedTrack = getSelectedTrack();
    if (selectedTrack && state.audioBuffer) selectedTrack.audioBuffer = state.audioBuffer;
    const media: ProjectMediaManifest[] = [];
    let payloadByteLength = 0;
    for (const track of currentProject.tracks) {
        const audioBuffer = track.audioBuffer;
        if (!audioBuffer) {
            if (track.mediaId) {
                delete track.mediaId;
                projectChanged = true;
            }
            continue;
        }
        const byteLength = audioBuffer.length * audioBuffer.numberOfChannels * Float32Array.BYTES_PER_ELEMENT;
        if (!Number.isSafeInteger(byteLength) || byteLength < 0 || !Number.isSafeInteger(payloadByteLength + byteLength)) {
            throw new Error(`Track "${track.name}" is too large to serialize.`);
        }
        const mediaId = `media-${track.id}`;
        if (track.mediaId !== mediaId) {
            track.mediaId = mediaId;
            projectChanged = true;
        }
        media.push({
            mediaId,
            sampleRate: audioBuffer.sampleRate,
            channels: audioBuffer.numberOfChannels,
            frameCount: audioBuffer.length,
            encoding: 'float32le-planar',
            byteOffset: payloadByteLength,
            byteLength,
        });
        payloadByteLength += byteLength;
    }
    if (projectChanged) notifyProjectChanged();

    const manifest: ProjectFileManifest = {
        project: serializableProject(currentProject),
        media,
    };
    const manifestBytes = new TextEncoder().encode(JSON.stringify(manifest));
    const totalByteLength = PROJECT_FILE_HEADER_SIZE + manifestBytes.length + payloadByteLength;
    if (totalByteLength > MAX_PROJECT_FILE_SIZE) {
        throw new Error('Project files cannot exceed 512 MiB.');
    }

    const fileBytes = new ArrayBuffer(totalByteLength);
    const bytes = new Uint8Array(fileBytes);
    bytes.set(PROJECT_FILE_MAGIC);
    const header = new DataView(bytes.buffer);
    header.setUint32(8, PROJECT_FILE_VERSION, true);
    header.setUint32(12, manifestBytes.length, true);
    bytes.set(manifestBytes, PROJECT_FILE_HEADER_SIZE);

    const payloadStart = PROJECT_FILE_HEADER_SIZE + manifestBytes.length;
    const samples = new DataView(bytes.buffer, payloadStart, payloadByteLength);
    let mediaOffset = 0;
    for (const track of currentProject.tracks) {
        const audioBuffer = track.audioBuffer;
        if (!audioBuffer) continue;
        for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
            const channelData = audioBuffer.getChannelData(channel);
            for (let frame = 0; frame < channelData.length; frame++) {
                samples.setFloat32(mediaOffset, channelData[frame], true);
                mediaOffset += Float32Array.BYTES_PER_ELEMENT;
            }
        }
    }

    return fileBytes;
}

/**
 * Save project file (.needle versioned binary format)
 */
export function saveProjectFile(): void {
    let url: string | null = null;
    try {
        const bytes = createProjectFile();
        const blob = new Blob([bytes], { type: 'application/octet-stream' });
        const projectFileUrl = URL.createObjectURL(blob);
        url = projectFileUrl;

        const anchor = document.createElement('a');
        anchor.href = projectFileUrl;
        anchor.download = `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}.needle`;
        document.body.appendChild(anchor);
        try {
            anchor.click();
        } finally {
            document.body.removeChild(anchor);
        }
        setTimeout(() => URL.revokeObjectURL(projectFileUrl), 5000);
    } catch (error) {
        if (url) URL.revokeObjectURL(url);
        console.error('Failed to create project file:', error);
        window.alert('Unable to save the project file.');
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function finiteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}

function safeInteger(value: unknown): value is number {
    return typeof value === 'number' && Number.isSafeInteger(value);
}

function validateProject(value: unknown): ProjectModel | null {
    if (!isRecord(value) || !Array.isArray(value.tracks) || value.tracks.length === 0 || value.tracks.length > MAX_PROJECT_TRACKS) return null;
    if (typeof value.id !== 'string' || !value.id || typeof value.title !== 'string') return null;
    if (!finiteNumber(value.sampleRate) || value.sampleRate <= 0) return null;
    if (!finiteNumber(value.tempo) || value.tempo < 20 || value.tempo > 400) return null;
    if (!Array.isArray(value.timeSignature) || value.timeSignature.length !== 2 || !value.timeSignature.every((part) => Number.isInteger(part) && part > 0)) {
        return null;
    }

    const tracks: TrackModel[] = [];
    const trackIds = new Set<string>();
    for (const trackValue of value.tracks) {
        if (!isRecord(trackValue)) return null;
        const { id, name, gainDb, pan, muted, soloed, collapsed, height, channelSplitRatio, color, isSelected, startOffset, mediaId } = trackValue;
        if (typeof id !== 'string' || !id || trackIds.has(id) || typeof name !== 'string' || !finiteNumber(gainDb) || !finiteNumber(pan) || pan < -1 || pan > 1 || typeof muted !== 'boolean' || typeof soloed !== 'boolean' || typeof collapsed !== 'boolean' || (height !== undefined && (!finiteNumber(height) || height < MIN_TRACK_HEIGHT || height > MAX_TRACK_HEIGHT)) || (channelSplitRatio !== undefined && (!finiteNumber(channelSplitRatio) || channelSplitRatio < 0.1 || channelSplitRatio > 0.9)) || (color !== undefined && typeof color !== 'string') || typeof isSelected !== 'boolean' || !finiteNumber(startOffset) || Math.abs(startOffset) > MAX_TRACK_START_OFFSET_SECONDS || (mediaId !== undefined && (typeof mediaId !== 'string' || !mediaId))) {
            return null;
        }
        trackIds.add(id);
        tracks.push({
            id,
            name,
            gainDb,
            pan,
            muted,
            soloed,
            collapsed,
            height: typeof height === 'number' ? height : DEFAULT_TRACK_HEIGHT,
            channelSplitRatio: typeof channelSplitRatio === 'number' ? channelSplitRatio : 0.5,
            color: typeof color === 'string' ? color : undefined,
            isSelected,
            startOffset,
            mediaId: typeof mediaId === 'string' ? mediaId : undefined,
        });
    }

    const savedFocusedTrackId = value.focusedTrackId === undefined ? (value.selectedTrackId ?? null) : value.focusedTrackId;
    if (savedFocusedTrackId !== null && (typeof savedFocusedTrackId !== 'string' || !trackIds.has(savedFocusedTrackId))) {
        return null;
    }
    const focusedTrackId = typeof savedFocusedTrackId === 'string' ? savedFocusedTrackId : tracks[0]!.id;
    if (!tracks.some((track) => track.isSelected)) {
        const legacySelectedId = typeof value.selectedTrackId === 'string' ? value.selectedTrackId : focusedTrackId;
        const legacySelectedTrack = tracks.find((track) => track.id === legacySelectedId);
        if (legacySelectedTrack) legacySelectedTrack.isSelected = true;
    }

    return {
        id: value.id,
        title: value.title,
        sampleRate: value.sampleRate,
        tempo: value.tempo,
        timeSignature: [value.timeSignature[0], value.timeSignature[1]],
        tracks,
        focusedTrackId,
        selectedTrackId: focusedTrackId,
    };
}

function validateV1MediaManifest(value: unknown, project: ProjectModel, payloadLength: number): { valid: true; media: ProjectMediaManifest[] } | { valid: false } {
    if (!Array.isArray(value) || value.length > 1) return { valid: false };
    const references = project.tracks.filter((track) => track.mediaId);
    if (value.length === 0) {
        return payloadLength === 0 && references.length === 0 ? { valid: true, media: [] } : { valid: false };
    }

    const mediaValue = value[0];
    if (!isRecord(mediaValue)) return { valid: false };
    const { mediaId, sampleRate, channels, frameCount, encoding, byteOffset, byteLength } = mediaValue;
    const byteLengthExpected = safeInteger(frameCount) && safeInteger(channels) ? frameCount * channels * Float32Array.BYTES_PER_ELEMENT : -1;
    if (typeof mediaId !== 'string' || !mediaId || mediaId !== project.tracks[0]?.mediaId || references.length !== 1 || !finiteNumber(sampleRate) || sampleRate < 3000 || sampleRate > 384000 || !safeInteger(channels) || channels < 1 || channels > 32 || !safeInteger(frameCount) || frameCount < 1 || encoding !== 'float32le-planar' || byteOffset !== 0 || !safeInteger(byteLength) || !Number.isSafeInteger(byteLengthExpected) || byteLength !== byteLengthExpected || byteLength !== payloadLength) {
        return { valid: false };
    }
    return {
        valid: true,
        media: [
            {
                mediaId,
                sampleRate,
                channels,
                frameCount,
                encoding,
                byteOffset,
                byteLength,
            },
        ],
    };
}

function validateV2MediaManifest(value: unknown, project: ProjectModel, payloadLength: number): { valid: true; media: ProjectMediaManifest[] } | { valid: false } {
    if (!Array.isArray(value) || value.length > project.tracks.length) return { valid: false };
    const trackByMediaId = new Map(project.tracks.filter((track) => track.mediaId).map((track) => [track.mediaId!, track]));
    if (trackByMediaId.size !== project.tracks.filter((track) => track.mediaId).length || trackByMediaId.size !== value.length) return { valid: false };

    const media: ProjectMediaManifest[] = [];
    const seenMediaIds = new Set<string>();
    let expectedOffset = 0;
    for (const mediaValue of value) {
        if (!isRecord(mediaValue)) return { valid: false };
        const { mediaId, sampleRate, channels, frameCount, encoding, byteOffset, byteLength } = mediaValue;
        const expectedLength = safeInteger(frameCount) && safeInteger(channels) ? frameCount * channels * Float32Array.BYTES_PER_ELEMENT : -1;
        if (typeof mediaId !== 'string' || !mediaId || seenMediaIds.has(mediaId) || !trackByMediaId.has(mediaId) || !finiteNumber(sampleRate) || sampleRate < 3000 || sampleRate > 384000 || !safeInteger(channels) || channels < 1 || channels > 32 || !safeInteger(frameCount) || frameCount < 1 || encoding !== 'float32le-planar' || byteOffset !== expectedOffset || !safeInteger(byteLength) || !Number.isSafeInteger(expectedLength) || byteLength !== expectedLength || !Number.isSafeInteger(expectedOffset + byteLength) || expectedOffset + byteLength > payloadLength) {
            return { valid: false };
        }
        seenMediaIds.add(mediaId);
        media.push({ mediaId, sampleRate, channels, frameCount, encoding, byteOffset, byteLength });
        expectedOffset += byteLength;
    }

    return expectedOffset === payloadLength ? { valid: true, media } : { valid: false };
}

function decodeProjectFile(bytes: Uint8Array): DecodedProjectFile {
    const hasMagic = bytes.length >= PROJECT_FILE_MAGIC.length && PROJECT_FILE_MAGIC.every((byte, index) => bytes[index] === byte);
    if (!hasMagic) {
        const data: unknown = JSON.parse(new TextDecoder().decode(bytes));
        const project = validateProject(isRecord(data) && 'project' in data ? data.project : data);
        if (!project) throw new Error('Invalid legacy project metadata.');
        return { project, audioBuffers: new Map(), legacy: true };
    }

    if (bytes.length < PROJECT_FILE_HEADER_SIZE) throw new Error('Truncated project header.');
    const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const version = header.getUint32(8, true);
    if (version !== 1 && version !== PROJECT_FILE_VERSION) throw new Error('Unsupported project file version.');
    const manifestLength = header.getUint32(12, true);
    const payloadStart = PROJECT_FILE_HEADER_SIZE + manifestLength;
    if (manifestLength === 0 || payloadStart > bytes.length) throw new Error('Invalid project manifest bounds.');

    const manifestValue: unknown = JSON.parse(new TextDecoder().decode(bytes.subarray(PROJECT_FILE_HEADER_SIZE, payloadStart)));
    if (!isRecord(manifestValue)) throw new Error('Invalid project manifest.');
    const project = validateProject(manifestValue.project);
    if (!project) throw new Error('Invalid project metadata.');
    const payloadLength = bytes.length - payloadStart;
    const mediaResult = version === 1 ? validateV1MediaManifest(manifestValue.media, project, payloadLength) : validateV2MediaManifest(manifestValue.media, project, payloadLength);
    if (!mediaResult.valid) throw new Error('Invalid project media manifest.');
    const media = mediaResult.media;
    if (!media.length) return { project, audioBuffers: new Map(), legacy: false };

    initAudio();
    const audioContext = state.audioCtx;
    if (!audioContext) throw new Error('AudioContext is unavailable.');
    const samples = new DataView(bytes.buffer, bytes.byteOffset + payloadStart, payloadLength);
    const audioBuffers = new Map<string, AudioBuffer>();
    for (const mediaItem of media) {
        const audioBuffer = audioContext.createBuffer(mediaItem.channels, mediaItem.frameCount, mediaItem.sampleRate);
        let byteOffset = mediaItem.byteOffset;
        for (let channel = 0; channel < mediaItem.channels; channel++) {
            const channelData = audioBuffer.getChannelData(channel);
            for (let frame = 0; frame < mediaItem.frameCount; frame++) {
                channelData[frame] = samples.getFloat32(byteOffset, true);
                byteOffset += Float32Array.BYTES_PER_ELEMENT;
            }
        }
        audioBuffers.set(mediaItem.mediaId, audioBuffer);
    }
    for (const track of project.tracks) {
        if (track.mediaId) track.audioBuffer = audioBuffers.get(track.mediaId) ?? null;
    }
    return { project, audioBuffers, legacy: false };
}

/**
 * Open a versioned .needle file or legacy metadata JSON.
 */
export function openProjectFile(): void {
    const input = document.createElement('input');
    input.id = `project-import-file-${++projectPickerSequence}`;
    input.name = 'project-file';
    input.type = 'file';
    input.accept = '.needle,.json,application/json';
    input.style.display = 'none';
    const removeInput = () => input.remove();
    input.addEventListener('cancel', removeInput);

    input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) {
            removeInput();
            return;
        }

        try {
            if (file.size > MAX_PROJECT_FILE_SIZE) throw new Error('Project file exceeds the 512 MiB limit.');
            const decoded = decodeProjectFile(new Uint8Array(await file.arrayBuffer()));
            if (preventProjectReplacementDuringRecording()) return;
            if (state.isPlaying || state.isFadingOut) stop(true);
            currentProject = decoded.project;
            trackSelectionAnchorId = currentProject.tracks.find((track) => track.isSelected)?.id ?? currentProject.focusedTrackId;
            const selectedTrack = getSelectedTrack();
            state.setAudioBuffer(selectedTrack?.audioBuffer ?? null);
            state.setTrackStartOffset(selectedTrack?.audioBuffer ? selectedTrack.startOffset : 0);
            state.setChannelSplitRatio(selectedTrack?.channelSplitRatio ?? 0.5);
            syncFocusedTrackAudioControls(selectedTrack);
            state.setPauseTime(0);
            state.setPlaybackStatus('stopped');
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            state.setScrollOffset(0);
            state.setUndoHistory([]);
            state.setRedoHistory([]);
            notifyProjectChanged();
            window.dispatchEvent(new CustomEvent('project-activated', { detail: currentProject.id }));
            window.dispatchEvent(new CustomEvent('audio-loaded'));
            if (decoded.legacy || decoded.audioBuffers.size === 0) {
                window.alert('Project loaded without audio samples. Import the source audio to continue.');
            }
        } catch (err) {
            console.error('Failed to parse project file:', err);
            alert(err instanceof Error && err.message === 'Invalid legacy project metadata.' ? 'Invalid Needle DAW project file.' : 'Failed to load project file.');
        } finally {
            removeInput();
        }
    };

    document.body.appendChild(input);
    input.click();
}

/**
 * Mix down all audible project tracks into a single stereo AudioBuffer.
 * Respects track gain (dB), pan (-1..1), mute, and solo.
 */
export function mixdownProject(): AudioBuffer | null {
    const ctx = state.audioCtx;
    if (!ctx) return null;

    const tracks = currentProject.tracks;
    const audioTracks = tracks.filter((track) => track.audioBuffer);
    if (!audioTracks.length) return null;
    const hasSolo = tracks.some((t) => t.soloed);
    const sampleRate = ctx.sampleRate;
    const timelineStart = Math.min(0, ...audioTracks.map((track) => track.startOffset));
    const timelineEnd = Math.max(...audioTracks.map((track) => track.startOffset + track.audioBuffer!.duration));
    const totalDuration = timelineEnd - timelineStart;
    const totalSamples = Math.ceil(totalDuration * sampleRate);
    if (!Number.isSafeInteger(totalSamples) || totalSamples < 1 || totalSamples > 0xffffffff) {
        state.setStatusRightText('Cannot mix down: the project timeline exceeds the browser audio buffer limit.');
        return null;
    }

    let masterBuffer: AudioBuffer;
    try {
        masterBuffer = ctx.createBuffer(2, totalSamples, sampleRate);
    } catch (error) {
        state.setStatusRightText('Cannot mix down: the browser could not allocate the output audio buffer.');
        console.error('Project mixdown buffer allocation failed.', error);
        return null;
    }
    const masterL = masterBuffer.getChannelData(0);
    const masterR = masterBuffer.getChannelData(1);

    for (const track of audioTracks) {
        const isAudible = hasSolo ? track.soloed : !track.muted;
        if (!isAudible) continue;

        const linearGain = Math.pow(10, track.gainDb / 20);
        const monoPanAngle = (track.pan + 1) * (Math.PI / 4);
        const stereoPanAngle = (track.pan <= 0 ? track.pan + 1 : track.pan) * (Math.PI / 2);
        const buffer = track.audioBuffer!;
        const isMono = buffer.numberOfChannels === 1;
        const sourceL = buffer.getChannelData(0);
        const sourceR = isMono ? sourceL : buffer.getChannelData(1);
        const firstOutputFrame = Math.max(0, Math.ceil((track.startOffset - timelineStart) * sampleRate));
        const lastOutputFrame = Math.min(totalSamples, Math.ceil((track.startOffset + buffer.duration - timelineStart) * sampleRate));

        for (let frame = firstOutputFrame; frame < lastOutputFrame; frame++) {
            const sourcePosition = (frame / sampleRate + timelineStart - track.startOffset) * buffer.sampleRate;
            const boundedSourcePosition = Math.max(0, Math.min(buffer.length - 1, sourcePosition));
            const sourceIndex = Math.floor(boundedSourcePosition);
            const fraction = boundedSourcePosition - sourceIndex;
            const nextIndex = Math.min(sourceIndex + 1, buffer.length - 1);
            const left = sourceL[sourceIndex]! + fraction * (sourceL[nextIndex]! - sourceL[sourceIndex]!);
            const right = sourceR[sourceIndex]! + fraction * (sourceR[nextIndex]! - sourceR[sourceIndex]!);
            if (isMono) {
                masterL[frame] += left * Math.cos(monoPanAngle) * linearGain;
                masterR[frame] += left * Math.sin(monoPanAngle) * linearGain;
            } else if (track.pan <= 0) {
                masterL[frame] += (left + right * Math.cos(stereoPanAngle)) * linearGain;
                masterR[frame] += right * Math.sin(stereoPanAngle) * linearGain;
            } else {
                masterL[frame] += left * Math.cos(stereoPanAngle) * linearGain;
                masterR[frame] += (right + left * Math.sin(stereoPanAngle)) * linearGain;
            }
        }
    }

    return masterBuffer;
}

/**
 * Export full multi-track mixdown as 16-bit WAV
 */
export function exportMixdown(filename?: string): void {
    const mixed = mixdownProject();
    if (!mixed) {
        alert('No audio available for mixdown.');
        return;
    }

    const wavData = encodeWav(mixed);
    const blob = new Blob([wavData], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename || `${currentProject.title.replace(/\s+/g, '-').toLowerCase()}-mix.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
