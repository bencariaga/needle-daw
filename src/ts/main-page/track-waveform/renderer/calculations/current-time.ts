import * as state from '@/ts/main-page/track-waveform/state';

export function getCurrentTime(): number {
    if (!state.audioCtx || !state.audioBuffer) return state.pauseTime;
    const now = state.audioCtx.currentTime;

    if (state.isFadingOut) {
        const time = Math.min(now - state.fadeOutStartTime, state.fadeOutDuration);
        return state.fadeOutStartPauseTime + time - (time * time) / (2 * state.fadeOutDuration);
    }

    if (!state.isFadingIn) {
        if (state.isPlaying) return now - state.startTime;
        return state.pauseTime;
    }

    const time = now - state.fadeInStartTime;

    if (time >= state.fadeInDuration) {
        state.setFadingIn(false);
        return now - state.startTime;
    }

    return state.fadeInStartPauseTime + (time * time) / (2 * state.fadeInDuration);
}
