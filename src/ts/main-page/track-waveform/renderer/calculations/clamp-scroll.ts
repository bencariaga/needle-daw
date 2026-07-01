import * as state from '@/ts/main-page/track-waveform/state';

export function clampScroll() {
    if (!state.canvasInstance) return;
    const maxScroll = Math.max(0, state.zoomLevel - 1) * state.canvasInstance.width;
    if (state.scrollOffset > maxScroll) state.setScrollOffset(maxScroll);
    if (state.scrollOffset < 0) state.setScrollOffset(0);
}
