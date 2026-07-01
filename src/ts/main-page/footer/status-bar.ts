import * as state from '@/ts/main-page/track-waveform/state';

export function getZoomMetrics() {
    const isReady = !!state.audioBuffer;
    const duration = state.audioBuffer?.duration || 0;
    const zoomLevel = state.zoomLevel || 1.0;

    const baseZoomPercentage = duration > 0 ? (15 / duration) * 100 : 0;

    const zoomPercentage = zoomLevel * baseZoomPercentage;
    const minZoomPercentage = 1.0 * baseZoomPercentage;
    const maxZoomPercentage = state.MAX_ZOOM * baseZoomPercentage;

    return { isReady, zoomPercentage, minZoomPercentage, maxZoomPercentage };
}
