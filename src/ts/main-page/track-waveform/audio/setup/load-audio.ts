import { initAudio } from '@/ts/main-page/track-waveform/audio/setup/init-audio';
import { resizeCanvas } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export async function loadAudio(onLoadingStatus?: (isLoading: boolean) => void, signal?: AbortSignal) {
    if (signal?.aborted) return;

    if (state.audioBuffer) {
        onLoadingStatus?.(false);
        resizeCanvas();
        return;
    }

    try {
        onLoadingStatus?.(true);
        const response = await fetch('/audio/demo.mp3', { signal });
        if (!response.ok) throw new Error('Network response failed');
        const arrayBuffer = await response.arrayBuffer();
        if (signal?.aborted) return;

        initAudio();

        if (!state.audioCtx) throw new Error('Audio context not initialized');
        const buffer = await state.audioCtx.decodeAudioData(arrayBuffer);
        if (signal?.aborted) return;
        state.setAudioBuffer(buffer);

        if (buffer.duration > 15) state.setZoomLevel(buffer.duration / 15);
        else state.setZoomLevel(1.0);

        state.setScrollOffset(0);
        resizeCanvas();
        window.dispatchEvent(new CustomEvent('audio-loaded'));
    } catch (error) {
        if (!signal?.aborted) console.error(error);
    } finally {
        if (!signal?.aborted) onLoadingStatus?.(false);
    }
}
