import * as state from '@/ts/main-page/track-waveform/state';
import { clampTimelineScrollOffset } from '@/ts/main-page/track-waveform/core/helpers/timeline';

export function clampScroll() {
    if (!state.canvasInstance || !state.audioBuffer) return;
    const scrollOffset = clampTimelineScrollOffset(
        state.scrollOffset,
        state.canvasInstance.width,
        state.zoomLevel,
        state.audioBuffer.length,
    );
    if (state.scrollOffset !== scrollOffset) state.setScrollOffset(scrollOffset);
}
