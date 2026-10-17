export function getChannelBoundaries(numChannels: number, height: number, splitRatio: number): number[] {
    return Array.from({ length: numChannels + 1 }, (_, index) => {
        const ratio = numChannels === 2 && index === 1 ? splitRatio : index / numChannels;
        return index === numChannels ? height : Math.round(height * ratio);
    });
}

export function isStereoDividerHit(numChannels: number, y: number, height: number, splitRatio: number, tolerance: number): boolean {
    if (numChannels !== 2) return false;
    const dividerY = Math.round(height * splitRatio);
    return Math.abs(y - dividerY) < tolerance;
}
