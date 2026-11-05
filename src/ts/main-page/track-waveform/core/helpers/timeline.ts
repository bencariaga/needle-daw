export function timeToPixel(time: number, duration: number, virtualWidth: number, scrollOffset = 0): number {
    if (duration <= 0 || virtualWidth <= 0) return 0;
    return (time / duration) * virtualWidth - scrollOffset;
}

export function pixelToTime(pixel: number, duration: number, virtualWidth: number, scrollOffset = 0): number {
    if (virtualWidth <= 0) return 0;
    return ((pixel + scrollOffset) / virtualWidth) * duration;
}

export function pixelToClipTime(
    pixel: number,
    duration: number,
    virtualWidth: number,
    scrollOffset: number,
    clipStart: number,
): number {
    return Math.max(clipStart, Math.min(pixelToTime(pixel, duration, virtualWidth, scrollOffset), clipStart + duration));
}

export function clientXToClipTime(
    clientX: number,
    rectLeft: number,
    cssWidth: number,
    canvasWidth: number,
    duration: number,
    virtualWidth: number,
    scrollOffset: number,
    clipStart: number,
): number {
    if (cssWidth <= 0) return pixelToClipTime(0, duration, virtualWidth, scrollOffset, clipStart);
    const canvasX = ((clientX - rectLeft) / cssWidth) * canvasWidth;
    return pixelToClipTime(canvasX, duration, virtualWidth, scrollOffset, clipStart);
}

export function clientXToTimelineTime(
    clientX: number,
    rectLeft: number,
    cssWidth: number,
    canvasWidth: number,
    duration: number,
    virtualWidth: number,
    scrollOffset: number,
): number {
    if (cssWidth <= 0) return pixelToTime(0, duration, virtualWidth, scrollOffset);
    const canvasX = ((clientX - rectLeft) / cssWidth) * canvasWidth;
    return pixelToTime(canvasX, duration, virtualWidth, scrollOffset);
}

export function getSafeTimelinePixelLimit(width: number, zoom: number, sampleCount: number): number {
    if (width <= 0 || zoom <= 0 || sampleCount <= 0) return 0;
    const virtualWidth = width * zoom;
    if (!Number.isFinite(virtualWidth) || virtualWidth <= 0 || virtualWidth >= Number.MAX_SAFE_INTEGER) return 0;
    const samplesPerPixel = sampleCount / virtualWidth;
    const safeCanvasCoordinate = Number.MAX_SAFE_INTEGER - virtualWidth;
    const safeSampleCoordinate = Number.MAX_SAFE_INTEGER / (2 * Math.max(1, samplesPerPixel));
    return Math.max(0, Math.min(safeCanvasCoordinate, safeSampleCoordinate));
}

export function clampTimelineScrollOffset(
    scrollOffset: number,
    width: number,
    zoom: number,
    sampleCount: number,
): number {
    const limit = getSafeTimelinePixelLimit(width, zoom, sampleCount);
    if (!Number.isFinite(scrollOffset)) return 0;
    return Math.max(-limit, Math.min(limit, scrollOffset));
}

export function clampClipStartOffset(
    startOffset: number,
    duration: number,
    width: number,
    zoom: number,
    sampleCount: number,
): number {
    if (!Number.isFinite(startOffset) || duration <= 0) return 0;
    const virtualWidth = width * zoom;
    if (width <= 0 || zoom <= 0 || virtualWidth <= 0 || !Number.isFinite(virtualWidth)) return startOffset;
    const limit = Math.max(0, getSafeTimelinePixelLimit(width, zoom, sampleCount) - virtualWidth) / virtualWidth * duration;
    return Math.max(-limit, Math.min(limit, startOffset));
}

export function getMaxScrollForTimelineEnd(
    width: number,
    zoom: number,
    duration: number,
    timelineEnd: number,
): number {
    if (width <= 0 || zoom <= 0 || duration <= 0) return 0;
    const visibleTimelineEnd = Math.max(duration, timelineEnd);
    return Math.max(0, ((visibleTimelineEnd / duration) * zoom - 1) * width);
}
