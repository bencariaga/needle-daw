import * as state from '@/ts/main-page/track-waveform/state';
import { getMaxScrollForTimelineEnd } from '@/ts/main-page/track-waveform/core/helpers/timeline';

export function clampScroll() {
    if (!state.canvasInstance || !state.audioBuffer) return;
    const maxScroll = getMaxScrollForTimelineEnd(
        state.canvasInstance.width,
        state.zoomLevel,
        state.audioBuffer.duration,
        state.trackStartOffset + state.audioBuffer.duration,
    );
    if (state.scrollOffset > maxScroll) state.setScrollOffset(maxScroll);
    if (state.scrollOffset < 0) state.setScrollOffset(0);
}
