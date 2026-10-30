/**
 * storage.ts
 *
 * Typed, centralised localStorage helpers for Needle DAW.
 * Every persisted key is declared here so it is easy to audit and find.
 */

// ---------------------------------------------------------------------------
// Key registry
// ---------------------------------------------------------------------------

export const STORAGE_KEYS = {
    // Volume
    INPUT_VOLUME_DB: 'needle.inputVolumeDb',
    OUTPUT_VOLUME_DB: 'needle.outputVolumeDb',

    // Meter toolbar
    METER_RECORDING_ON: 'needle.meterRecordingOn',
    METER_PLAYBACK_ON: 'needle.meterPlaybackOn',

    // Timeline toolbar
    TIMELINE_TIME_FORMAT: 'needle.timelineTimeFormat',
    SELECTION_TIME_FORMAT: 'needle.selectionTimeFormat',
    TIMELINE_LOOP_MAKES_SELECTION: 'needle.timelineLoopMakesSelection',
    TIMELINE_ENABLE_LOOPING: 'needle.timelineEnableLooping',
    TIMELINE_SCROLL_TO_PLAYHEAD: 'needle.timelineScrollToPlayhead',
    TIMELINE_CONTINUOUS_SCROLLING: 'needle.timelineContinuousScrolling',

    // Zoom / view
    ZOOM_LEVEL: 'needle.zoomLevel',
    WAVEFORM_MODE: 'needle.waveformMode',
    SHOW_CLIPPING: 'needle.showClipping',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

// ---------------------------------------------------------------------------
// Generic read/write helpers
// ---------------------------------------------------------------------------

/**
 * Read a value from localStorage and JSON-parse it.
 * Returns `defaultValue` if the key is absent or the value is unparseable.
 */
export function readStorage<T>(key: StorageKey, defaultValue: T): T {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return defaultValue;
        return JSON.parse(raw) as T;
    } catch {
        return defaultValue;
    }
}

/**
 * JSON-stringify `value` and write it to localStorage.
 * Silently ignores QuotaExceededError and similar storage errors.
 */
export function writeStorage<T>(key: StorageKey, value: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage unavailable or quota exceeded — ignore gracefully
    }
}

/**
 * Convenience: remove a key entirely.
 */
export function clearStorage(key: StorageKey): void {
    try {
        localStorage.removeItem(key);
    } catch {
        // ignore
    }
}
