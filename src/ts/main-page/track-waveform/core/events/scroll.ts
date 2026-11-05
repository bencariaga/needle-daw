import { clampScroll, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleWheel(e: WheelEvent) {
    if (!state.audioBuffer || !state.canvasInstance) return;
    e.preventDefault();

    const rect = state.canvasInstance.getBoundingClientRect();
    const mouseX = rect.width > 0
        ? ((e.clientX - rect.left) / rect.width) * state.canvasInstance.width
        : 0;

    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        state.setScrollOffset(state.scrollOffset + (e.deltaY || e.deltaX));
        clampScroll();
        scheduleDrawWaveform();
        return;
    }

    const absoluteVirtualX = mouseX + state.scrollOffset;
    const previousVirtualWidth = state.canvasInstance.width * state.zoomLevel;
    const ratioX = absoluteVirtualX / previousVirtualWidth;

    const newZoom = e.deltaY < 0 ? Math.min(state.zoomLevel * 1.3, state.MAX_ZOOM) : Math.max(state.zoomLevel / 1.3, 1.0);

    state.setZoomLevel(newZoom);

    const newVirtualWidth = state.canvasInstance.width * state.zoomLevel;
    state.setScrollOffset(newVirtualWidth * ratioX - mouseX);

    clampScroll();
    scheduleDrawWaveform();
}
