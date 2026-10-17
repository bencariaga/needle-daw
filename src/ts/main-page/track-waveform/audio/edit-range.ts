export function timelineSelectionToSampleRange(
    selectionStart: number,
    selectionEnd: number,
    clipStart: number,
    sampleRate: number,
    sampleCount: number,
): [number, number] | null {
    if (
        !Number.isFinite(selectionStart) ||
        !Number.isFinite(selectionEnd) ||
        !Number.isFinite(clipStart) ||
        !Number.isFinite(sampleRate) ||
        sampleRate <= 0 ||
        !Number.isFinite(sampleCount) ||
        sampleCount <= 0 ||
        selectionStart === selectionEnd
    ) {
        return null;
    }

    const selectionStartOnClip = Math.max(Math.min(selectionStart, selectionEnd), clipStart);
    const selectionEndOnClip = Math.min(Math.max(selectionStart, selectionEnd), clipStart + sampleCount / sampleRate);
    if (selectionEndOnClip <= selectionStartOnClip) return null;

    const start = Math.max(0, Math.min(sampleCount, Math.round((selectionStartOnClip - clipStart) * sampleRate)));
    const end = Math.max(0, Math.min(sampleCount, Math.round((selectionEndOnClip - clipStart) * sampleRate)));
    return end > start ? [start, end] : null;
}

export function timelineTimeToSampleIndex(time: number, clipStart: number, sampleRate: number, sampleCount: number): number {
    if (
        !Number.isFinite(time) ||
        !Number.isFinite(clipStart) ||
        !Number.isFinite(sampleRate) ||
        sampleRate <= 0 ||
        !Number.isFinite(sampleCount) ||
        sampleCount <= 0
    ) {
        return 0;
    }
    return Math.max(0, Math.min(sampleCount, Math.round((time - clipStart) * sampleRate)));
}

export function sampleIndexToTimelineTime(sampleIndex: number, clipStart: number, sampleRate: number): number {
    return clipStart + sampleIndex / sampleRate;
}

export function removeSampleRange(samples: Float32Array, start: number, end: number): Float32Array {
    const result = new Float32Array(samples.length - (end - start));
    result.set(samples.subarray(0, start));
    result.set(samples.subarray(end), start);
    return result;
}

export function sliceSampleRange(samples: Float32Array, start: number, end: number): Float32Array {
    return samples.slice(start, end);
}
