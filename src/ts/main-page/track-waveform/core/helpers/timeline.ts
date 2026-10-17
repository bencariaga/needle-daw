export function timeToPixel(time: number, duration: number, virtualWidth: number, scrollOffset = 0): number {
    if (duration <= 0 || virtualWidth <= 0) return 0;
    return (time / duration) * virtualWidth - scrollOffset;
}

export function pixelToTime(pixel: number, duration: number, virtualWidth: number, scrollOffset = 0): number {
    if (virtualWidth <= 0) return 0;
    return ((pixel + scrollOffset) / virtualWidth) * duration;
}
