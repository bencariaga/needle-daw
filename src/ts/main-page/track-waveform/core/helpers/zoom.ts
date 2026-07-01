import { scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function getCurrentZoom(): number {
    return state.zoomLevel;
}

export function setCurrentZoom(zoom: number): void {
    state.setZoomLevel(Math.max(1.0, Math.min(zoom, state.MAX_ZOOM)));
    scheduleDrawWaveform();
}
