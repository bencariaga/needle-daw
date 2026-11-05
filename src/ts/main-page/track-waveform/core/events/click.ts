import { play, stop } from '@/ts/main-page/track-waveform/audio';
import { clientXToTimelineTime } from '@/ts/main-page/track-waveform/core/helpers/timeline';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function handleClick(e: MouseEvent) {
    if (!state.audioBuffer || !state.canvasInstance) return;

    const rect = state.canvasInstance.getBoundingClientRect();
    const totalVirtualWidth = state.canvasInstance.width * state.zoomLevel;
    const newTime = clientXToTimelineTime(
        e.clientX,
        rect.left,
        rect.width,
        state.canvasInstance.width,
        state.audioBuffer.duration,
        totalVirtualWidth,
        state.scrollOffset,
    );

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
