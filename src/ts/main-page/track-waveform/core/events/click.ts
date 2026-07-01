import { play, stop } from '@/ts/main-page/track-waveform/audio';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleClick(e: MouseEvent) {
    if (!state.audioBuffer || !state.canvasInstance) return;

    const rect = state.canvasInstance.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const absoluteVirtualX = clickX + state.scrollOffset;
    const totalVirtualWidth = state.canvasInstance.width * state.zoomLevel;
    const percentage = absoluteVirtualX / totalVirtualWidth;
    const newTime = Math.max(0, Math.min(percentage * state.audioBuffer.duration, state.audioBuffer.duration));

    if (e.shiftKey) {
        state.setSelectionEnd(newTime);
        drawWaveform();
        window.dispatchEvent(new CustomEvent('waveform-update'));
        return;
    } else {
        state.setSelectionStart(newTime);
        state.setSelectionEnd(newTime);
    }

    if (!state.isPlaying) {
        state.setPauseTime(newTime);
        drawWaveform();
        window.dispatchEvent(new CustomEvent('waveform-update'));
        return;
    }

    stop(true);
    state.setPauseTime(newTime);
    play();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}
