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
    return Math.max(0, Math.min(pixelToTime(pixel, duration, virtualWidth, scrollOffset), clipStart + duration));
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
