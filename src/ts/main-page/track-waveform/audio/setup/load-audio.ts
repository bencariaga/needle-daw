import { initAudio } from '@/ts/main-page/track-waveform/audio/setup/init-audio';
import { resizeCanvas } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export async function loadAudio(onLoadingStatus?: (isLoading: boolean) => void) {
    if (state.audioBuffer) {
        onLoadingStatus?.(false);
        resizeCanvas();
        return;
    }

    try {
        onLoadingStatus?.(true);
        const response = await fetch('/audio/demo.mp3');
        if (!response.ok) throw new Error('Network response failed');
        const arrayBuffer = await response.arrayBuffer();

        initAudio();

        if (!state.audioCtx) throw new Error('Audio context not initialized');
        const buffer = await state.audioCtx.decodeAudioData(arrayBuffer);
        state.setAudioBuffer(buffer);

        if (buffer.duration > 15) state.setZoomLevel(buffer.duration / 15);
        else state.setZoomLevel(1.0);

        state.setScrollOffset(0);
        resizeCanvas();
        window.dispatchEvent(new CustomEvent('audio-loaded'));
    } catch (error) {
        console.error(error);
    } finally {
        onLoadingStatus?.(false);
    }
}
