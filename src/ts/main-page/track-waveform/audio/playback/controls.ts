import { animateFadeOut } from '@/ts/main-page/track-waveform/audio/playback/fades';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import { applyRealtimeWarpRate } from '@/ts/main-page/track-waveform/audio/warp';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { MemoryManager } from '@/ts/memory-manager';

const mm = new MemoryManager();

export function play() {
    if (state.isPlaying || !state.audioBuffer) return;

    if (state.isFadingOut) {
        state.setFadingOut(false);
        cancelAnimationFrame(state.animationFrameId);
    }

    initAudio();

    if (!state.audioCtx || !state.gainNode) return;

    const hasSelection = state.selectionStart !== state.selectionEnd;
    const selStart = Math.min(state.selectionStart, state.selectionEnd);
    const selEnd = Math.max(state.selectionStart, state.selectionEnd);

    const now = state.audioCtx.currentTime;
    const offset = hasSelection ? selStart : state.pauseTime;

    const targetGain = Math.pow(10, state.outputVolumeDb / 20);
    state.gainNode.gain.cancelScheduledValues(now);
    state.gainNode.gain.setValueAtTime(0, now);
    state.gainNode.gain.linearRampToValueAtTime(targetGain, now + state.fadeInDuration);

    state.setAudioSource(state.audioCtx.createBufferSource());
    state.audioSource!.buffer = state.audioBuffer;
    state.audioSource!.connect(state.gainNode);

    const { sourceOffset, delay } = (() => {
        if (offset < state.trackStartOffset) return { sourceOffset: 0, delay: state.trackStartOffset - offset };
        if (offset >= state.trackStartOffset + state.audioBuffer.duration) return { sourceOffset: 0, delay: Infinity };
        return { sourceOffset: offset - state.trackStartOffset, delay: 0 };
    })();

    if (delay !== Infinity) {
        if (hasSelection) {
            const playDuration = Math.max(0, selEnd - selStart);
            state.audioSource!.start(now + delay, sourceOffset, playDuration);
        } else {
            state.audioSource!.start(now + delay, sourceOffset);
        }
    }

    state.setStartTime(now - offset);
    state.setIsPlaying(true);
    state.setPlaybackStatus('playing');

    // Apply real-time Time Warp automation if enabled
    applyRealtimeWarpRate();

    state.setFadingIn(true);
    state.setFadeInStartTime(now);
    state.setFadeInStartPauseTime(offset);

    updatePlayback();
}

export function stop(immediate = false) {
    if (!state.audioCtx || !state.gainNode) return;

    const now = state.audioCtx.currentTime;

    if (state.isFadingOut && !state.isPlaying) {
        const t = Math.min(now - state.fadeOutStartTime, state.fadeOutDuration);
        const visualPos = state.fadeOutStartPauseTime + t - (t * t) / (2 * state.fadeOutDuration);
        cancelAnimationFrame(state.animationFrameId);
        state.setPauseTime(visualPos);
        state.setFadingOut(false);
        drawWaveform();
        return;
    }

    if (!state.isPlaying || !state.audioSource) return;

    state.setFadingIn(false);

    if (immediate) {
        try {
            state.audioSource.stop();
        } catch (error) {
            console.warn('Audio source could not be stopped:', error instanceof Error ? error.message : error);
        }

        cancelAnimationFrame(state.animationFrameId);
        state.setPauseTime(now - state.startTime);
        state.setFadingOut(false);
        state.setIsPlaying(false);
        drawWaveform();
        return;
    }

    const currentAudioTime = now - state.startTime;

    state.gainNode.gain.cancelScheduledValues(now);
    state.gainNode.gain.setValueAtTime(state.gainNode.gain.value, now);
    state.gainNode.gain.linearRampToValueAtTime(0, now + state.fadeOutDuration);

    try {
        state.audioSource.stop(now + state.fadeOutDuration);
    } catch (error) {
        console.warn('Audio source could not be stopped:', error instanceof Error ? error.message : error);
    }

    cancelAnimationFrame(state.animationFrameId);

    state.setFadingOut(true);
    state.setFadeOutStartTime(now);
    state.setFadeOutStartPauseTime(currentAudioTime);
    state.setIsPlaying(false);

    animateFadeOut();
}

export function updatePlayback() {
    if (!state.isPlaying || !state.audioCtx || !state.audioBuffer) return;

    const currentTime = state.audioCtx.currentTime - state.startTime;

    const hasSelection = state.selectionStart !== state.selectionEnd;
    const selEnd = Math.max(state.selectionStart, state.selectionEnd);

    if (currentTime >= state.audioBuffer.duration || (hasSelection && currentTime >= selEnd)) {
        if (state.isLooping) {
            // Loop back to selection start or beginning
            const loopTarget = hasSelection ? Math.min(state.selectionStart, state.selectionEnd) : 0;
            try {
                state.audioSource?.stop();
            } catch {
                // ignore if already stopped
            }
            state.setPauseTime(loopTarget);
            state.setIsPlaying(false);
            play();
            return;
        }

        state.setPauseTime(hasSelection ? Math.min(state.selectionStart, state.selectionEnd) : 0);
        state.setFadingIn(false);
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        drawWaveform();
        window.dispatchEvent(new CustomEvent('waveform-update'));
        return;
    }

    // Allocate current state in MemoryManager to avoid main thread garbage collection overhead
    const stateId = mm.allocate({ currentTime, pauseTime: state.pauseTime });
    mm.addRoot(stateId);

    drawWaveform();

    // Release root and trigger sweep if queue grows
    mm.removeRoot(stateId);
    if (mm.getObjectCount() > 50) {
        mm.obliterateAsync();
    }

    state.setAnimationFrameId(requestAnimationFrame(updatePlayback));
}
