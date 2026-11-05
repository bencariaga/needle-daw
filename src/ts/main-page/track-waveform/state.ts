import { readStorage, STORAGE_KEYS, writeStorage } from '@/ts/storage';
import type { ChannelWaveformCache } from '@/ts/main-page/track-waveform/renderer/shapes/waveform-data';

// Audio context / nodes
export let audioCtx: AudioContext | null = null;
export let audioRecoveryAvailable = false;
export let audioBuffer: AudioBuffer | null = null;
export let audioBufferRevision = 0;
export let audioSource: AudioBufferSourceNode | null = null;
export let audioSources: AudioBufferSourceNode[] = [];
export let gainNode: GainNode | null = null;
export let pannerNode: StereoPannerNode | null = null;

// Undo/Redo history (audio edits and project track-state changes)
export interface AudioBufferHistoryEntry {
    kind: 'audio-buffer';
    trackId: string;
    buffer: AudioBuffer | null;
    mediaId?: string;
    selectionStart: number;
    selectionEnd: number;
    pauseTime: number;
    trackStartOffset: number;
}

export interface TrackStructureHistoryEntry {
    kind: 'track-structure';
    undo: () => void;
    redo: () => void;
    mergeKey?: string;
    lastUpdatedAt: number;
    refreshAfter?: () => void;
}

export interface AudioBufferGroupHistoryEntry {
    kind: 'audio-buffer-group';
    entries: AudioBufferHistoryEntry[];
}

export type HistoryEntry = AudioBufferHistoryEntry | AudioBufferGroupHistoryEntry | TrackStructureHistoryEntry;
export let undoHistory: HistoryEntry[] = [];
export let redoHistory: HistoryEntry[] = [];

// Mute / solo state for the active track
export let isMuted = false;
export let isSoloed = false;

// Playback timing
export let startTime = 0;
export let pauseTime = 0;
export let isPlaying = false;
export let isLooping = readStorage(STORAGE_KEYS.TIMELINE_ENABLE_LOOPING, false);
export let isRecording = false;
export let animationFrameId = 0;

// Fade-in state
export let isFadingIn = false;
export let fadeInStartTime = 0; // audioCtx.currentTime when fade-in began
export let fadeInStartPauseTime = 0; // pauseTime value at the start of fade-in
export const fadeInDuration = 0.15; // seconds

// Fade-out state
export let isFadingOut = false;
export let fadeOutStartTime = 0; // audioCtx.currentTime when fade-out began
export let fadeOutStartPauseTime = 0; // audioCtx currentTime offset (currentTime - startTime) at fade-out start
export const fadeOutDuration = 0.15; // seconds

// View / zoom
export let zoomLevel = 1.0;
export let scrollOffset = 0;
export const MAX_ZOOM = 500000.0;

// Track placement & mode state
export let waveformMode: 'both' | 'peak' | 'rms' = 'both';
export let trackStartOffset = 0; // seconds
export let hoverEdge: 'left' | 'right' | null = null;
export let showClipping: boolean = readStorage(STORAGE_KEYS.SHOW_CLIPPING, true);
export let channelSplitRatio = 0.5; // relative height of top channel in stereo (0.1 to 0.9, default 0.5)

// Canvas / DOM
export let canvasInstance: HTMLCanvasElement | null = null;
export let ctx: CanvasRenderingContext2D | null = null;
export let containerElement: HTMLDivElement | null = null;

// ---------------------------------------------------------------------------
// Per-channel summaries for requested macro-view chunks; replacement buffers
// invalidate them, while zoom and scroll preserve already-built chunks.
// ---------------------------------------------------------------------------

export let waveformCache: ChannelWaveformCache[] | null = null;
export let cacheDirty = true; // true → cache must be rebuilt before next draw

// rAF throttle flag: true while a draw is already scheduled
export let rafPending = false;
export let waveformFrameId = 0;

// Setters
export const setAudioCtx = (val: AudioContext | null) => (audioCtx = val);
export const setAudioRecoveryAvailable = (val: boolean) => (audioRecoveryAvailable = val);
export const setAudioBuffer = (val: AudioBuffer | null) => {
    audioBuffer = val;
    audioBufferRevision++;
    cacheDirty = true; // new buffer → invalidate cache
    waveformCache = null;
    window.dispatchEvent(new CustomEvent('channel-layout-update'));
    window.dispatchEvent(new CustomEvent('active-audio-buffer-change', { detail: val }));
};
export const setAudioSource = (val: AudioBufferSourceNode | null) => (audioSource = val);
export const setAudioSources = (val: AudioBufferSourceNode[]) => (audioSources = val);
export const setGainNode = (val: GainNode | null) => (gainNode = val);
export const setPannerNode = (val: StereoPannerNode | null) => (pannerNode = val);
export const setUndoHistory = (val: HistoryEntry[]) => (undoHistory = val);
export const setRedoHistory = (val: HistoryEntry[]) => (redoHistory = val);
export const setIsMuted = (val: boolean) => (isMuted = val);
export const setIsSoloed = (val: boolean) => (isSoloed = val);
export const setStartTime = (val: number) => (startTime = val);
export const setPauseTime = (val: number) => (pauseTime = val);
export const setIsPlaying = (val: boolean) => (isPlaying = val);
export const setIsLooping = (val: boolean) => {
    isLooping = val;
    writeStorage(STORAGE_KEYS.TIMELINE_ENABLE_LOOPING, val);
    window.dispatchEvent(new CustomEvent('waveform-update'));
};
export const setIsRecording = (val: boolean) => {
    isRecording = val;
    window.dispatchEvent(new CustomEvent('waveform-update'));
};
export const setAnimationFrameId = (val: number) => (animationFrameId = val);
export const setFadingIn = (val: boolean) => (isFadingIn = val);
export const setFadeInStartTime = (val: number) => (fadeInStartTime = val);
export const setFadeInStartPauseTime = (val: number) => (fadeInStartPauseTime = val);
export const setFadingOut = (val: boolean) => (isFadingOut = val);
export const setFadeOutStartTime = (val: number) => (fadeOutStartTime = val);
export const setFadeOutStartPauseTime = (val: number) => (fadeOutStartPauseTime = val);
export const setZoomLevel = (val: number) => {
    const oldVal = zoomLevel;
    zoomLevel = val;
    if (oldVal !== val) {
        window.dispatchEvent(new CustomEvent('waveform-update'));
    }
};
export const setScrollOffset = (val: number) => {
    const oldVal = scrollOffset;
    scrollOffset = val;
    if (oldVal !== val) {
        window.dispatchEvent(new CustomEvent('waveform-update'));
    }
};
export const setWaveformMode = (val: 'both' | 'peak' | 'rms') => (waveformMode = val);
export const setTrackStartOffset = (val: number, dispatch = true) => {
    trackStartOffset = val;
    if (dispatch) window.dispatchEvent(new CustomEvent('active-track-offset-change', { detail: val }));
};
export const setHoverEdge = (val: 'left' | 'right' | null) => (hoverEdge = val);
export const setShowClipping = (val: boolean) => {
    showClipping = val;
    writeStorage(STORAGE_KEYS.SHOW_CLIPPING, val);
    window.dispatchEvent(new CustomEvent('waveform-update'));
};
export const setChannelSplitRatio = (val: number) => {
    channelSplitRatio = Math.max(0.1, Math.min(0.9, val));
    window.dispatchEvent(new CustomEvent('channel-layout-update'));
    window.dispatchEvent(new CustomEvent('waveform-update'));
};
export const setCanvasInstance = (val: HTMLCanvasElement | null) => (canvasInstance = val);
export const setCtx = (val: CanvasRenderingContext2D | null) => (ctx = val);
export const setContainerElement = (val: HTMLDivElement | null) => (containerElement = val);
export const setWaveformCache = (val: ChannelWaveformCache[] | null) => (waveformCache = val);
export const setCacheDirty = (val: boolean) => (cacheDirty = val);
export const setRafPending = (val: boolean) => (rafPending = val);
export const setWaveformFrameId = (val: number) => (waveformFrameId = val);

// Volume / Gain state (persisted via localStorage)
export let inputVolumeDb = readStorage(STORAGE_KEYS.INPUT_VOLUME_DB, -6);
export let outputVolumeDb = readStorage(STORAGE_KEYS.OUTPUT_VOLUME_DB, -6);

export const setInputVolumeDb = (val: number) => {
    inputVolumeDb = val;
    writeStorage(STORAGE_KEYS.INPUT_VOLUME_DB, val);
};
export const setOutputVolumeDb = (val: number) => {
    outputVolumeDb = val;
    writeStorage(STORAGE_KEYS.OUTPUT_VOLUME_DB, val);
    applyEffectiveGain();
};

// Selection range state
export let selectionStart = 0;
export let selectionEnd = 0;

export const setSelectionStart = (val: number) => (selectionStart = val);
export const setSelectionEnd = (val: number) => (selectionEnd = val);

// Status bar right text
export let statusRightText = 'Click and drag to select audio.';
export const setStatusRightText = (val: string) => {
    if (statusRightText !== val) {
        statusRightText = val;
        window.dispatchEvent(new CustomEvent('waveform-update'));
    }
};

export type PlaybackStatus = 'stopped' | 'playing' | 'paused';
export let playbackStatus: PlaybackStatus = 'stopped';
export const setPlaybackStatus = (val: PlaybackStatus) => {
    if (playbackStatus !== val) {
        playbackStatus = val;
        window.dispatchEvent(new CustomEvent('waveform-update'));
    }
};

// Track-level gain (dB) and stereo pan (-1 to +1).
// These are separate from outputVolumeDb which is the master output level.
export let trackGainDb = 0; // 0 dB = unity gain
export let trackPan = 0; // 0 = centre, -1 = full left, +1 = full right

/** Apply the master output level to the shared output chain. */
function applyEffectiveGain() {
    if (!gainNode || !audioCtx || audioCtx.state === 'closed') return;
    const linear = Math.pow(10, outputVolumeDb / 20);
    gainNode.gain.setValueAtTime(linear, audioCtx.currentTime);
}

export const setTrackGainDb = (val: number) => {
    trackGainDb = val;
};

export const setTrackPan = (val: number) => {
    trackPan = Math.max(-1, Math.min(1, val));
};

/** Store mute state for the active track. Playback routes apply it per track. */
export const applyMute = (muted: boolean) => {
    isMuted = muted;
    window.dispatchEvent(new CustomEvent('waveform-update'));
};
