import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export function animateFadeOut() {
    if (!state.isFadingOut || !state.audioCtx) return;

    const t = state.audioCtx.currentTime - state.fadeOutStartTime;

    if (t >= state.fadeOutDuration) {
        const finalPos = state.fadeOutStartPauseTime + state.fadeOutDuration / 2;
        state.setPauseTime(finalPos);
        state.setFadingOut(false);
        drawWaveform();
        return;
    }

    drawWaveform();
    state.setAnimationFrameId(requestAnimationFrame(animateFadeOut));
}
