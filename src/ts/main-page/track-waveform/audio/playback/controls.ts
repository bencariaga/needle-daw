import { animateFadeOut } from '@/ts/main-page/track-waveform/audio/playback/fades';
import { sampleIndexToTimelineTime, timelineSelectionToSampleRange } from '@/ts/main-page/track-waveform/audio/edit-range';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import { applyRealtimeWarpRate } from '@/ts/main-page/track-waveform/audio/warp';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';
import { getProject, getTracks } from '@/ts/project';
import { MemoryManager } from '@/ts/memory-manager';

const mm = new MemoryManager();

interface PlaybackSource {
    trackId: string;
    source: AudioBufferSourceNode;
    gain: GainNode;
    panner: StereoPannerNode;
}

const activeSources: PlaybackSource[] = [];
let playbackSessionId = 0;
let playbackEndTime = 0;

function syncSourceState(): void {
    const sources = activeSources.map(({ source }) => source);
    state.setAudioSources(sources);
    const selectedTrackId = getProject().selectedTrackId;
    state.setAudioSource(activeSources.find(({ trackId }) => trackId === selectedTrackId)?.source ?? sources[0] ?? null);
}

function disconnectSource(entry: PlaybackSource, stopSource: boolean): void {
    entry.source.onended = null;
    if (stopSource) {
        try {
            entry.source.stop();
        } catch {
            // A source may have ended before it could be stopped.
        }
    }
    for (const node of [entry.source, entry.gain, entry.panner]) {
        try {
            node.disconnect();
        } catch {
            // Nodes may already be detached from a closed context.
        }
    }
}

function clearPlaybackSources(stopSources: boolean): void {
    playbackSessionId++;
    for (const entry of activeSources.splice(0)) disconnectSource(entry, stopSources);
    state.setAudioSources([]);
    state.setAudioSource(null);
}

function audibleTracks() {
    const tracks = getTracks().filter((track) => track.audioBuffer && track.audioBuffer.length > 0);
    const hasSolo = tracks.some((track) => track.soloed);
    return tracks.filter((track) => (hasSolo ? track.soloed : !track.muted));
}

function timelinePosition(): number {
    if (!state.audioCtx) return state.pauseTime;
    const now = state.audioCtx.currentTime;
    if (state.isFadingOut) {
        const time = Math.min(now - state.fadeOutStartTime, state.fadeOutDuration);
        return state.fadeOutStartPauseTime + time - (time * time) / (2 * state.fadeOutDuration);
    }
    return state.isPlaying ? now - state.startTime : state.pauseTime;
}

function finishPlayback(sessionId: number): void {
    if (sessionId !== playbackSessionId || !state.isPlaying) return;
    cancelAnimationFrame(state.animationFrameId);
    clearPlaybackSources(true);
    state.setPauseTime(0);
    state.setFadingIn(false);
    state.setFadingOut(false);
    state.setIsPlaying(false);
    state.setPlaybackStatus('stopped');
    drawWaveform();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}

function completeOrLoop(sessionId: number): void {
    if (sessionId !== playbackSessionId || !state.isPlaying) return;
    if (state.isLooping) {
        const hasSelection = state.selectionStart !== state.selectionEnd;
        const loopTarget = hasSelection ? Math.min(state.selectionStart, state.selectionEnd) : 0;
        clearPlaybackSources(true);
        state.setPauseTime(loopTarget);
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        play();
        return;
    }
    finishPlayback(sessionId);
}

function updatePlayback(sessionId: number): void {
    if (sessionId !== playbackSessionId || !state.isPlaying || !state.audioCtx) return;

    const currentTime = state.audioCtx.currentTime - state.startTime;
    if (currentTime >= playbackEndTime) {
        completeOrLoop(sessionId);
        return;
    }

    const stateId = mm.allocate({ currentTime, pauseTime: state.pauseTime });
    mm.addRoot(stateId);
    drawWaveform();
    mm.removeRoot(stateId);
    if (mm.getObjectCount() > 50) mm.obliterateAsync();
    window.dispatchEvent(new CustomEvent('waveform-update'));

    state.setAnimationFrameId(requestAnimationFrame(() => updatePlayback(sessionId)));
}

window.addEventListener('audio-context-recovery-start', () => {
    const position = state.isPlaying || state.isFadingOut ? timelinePosition() : state.pauseTime;
    cancelAnimationFrame(state.animationFrameId);
    clearPlaybackSources(true);
    state.setPauseTime(position);
    state.setIsPlaying(false);
    state.setFadingIn(false);
    state.setFadingOut(false);
    state.setPlaybackStatus(state.playbackStatus === 'stopped' ? 'stopped' : 'paused');
});

function resumeAudioContext(sessionId: number): void {
    const audioCtx = state.audioCtx;
    if (!audioCtx || audioCtx.state !== 'suspended') return;

    void audioCtx.resume().catch((error: unknown) => {
        if (sessionId !== playbackSessionId || !state.isPlaying) return;
        console.error('Unable to resume the audio context:', error);
        stop(true);
        state.setPlaybackStatus('stopped');
        state.setAudioRecoveryAvailable(true);
        state.setStatusRightText('Audio output could not be resumed.');
    });
}

export function play(): void {
    if (state.audioCtx?.state === 'closed') {
        try {
            initAudio();
        } catch {
            return;
        }
    }

    if (state.isPlaying) {
        resumeAudioContext(playbackSessionId);
        return;
    }

    if (state.isFadingOut) {
        const resumeAt = timelinePosition();
        cancelAnimationFrame(state.animationFrameId);
        clearPlaybackSources(true);
        state.setPauseTime(resumeAt);
        state.setFadingOut(false);
    }

    try {
        initAudio();
    } catch {
        return;
    }
    const audioCtx = state.audioCtx;
    const masterGain = state.gainNode;
    if (!audioCtx || !masterGain) return;

    const tracks = audibleTracks();
    if (!tracks.length) {
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        return;
    }

    const hasSelection = state.selectionStart !== state.selectionEnd;
    const selectionStart = Math.min(state.selectionStart, state.selectionEnd);
    const selectionEnd = Math.max(state.selectionStart, state.selectionEnd);
    const selectedSamples = hasSelection && state.audioBuffer ? timelineSelectionToSampleRange(selectionStart, selectionEnd, state.trackStartOffset, state.audioBuffer.sampleRate, state.audioBuffer.length) : null;
    if (hasSelection && state.audioBuffer && !selectedSamples) return;

    const selectedTimelineStart = selectedSamples && state.audioBuffer ? sampleIndexToTimelineTime(selectedSamples[0], state.trackStartOffset, state.audioBuffer.sampleRate) : selectionStart;
    const selectedTimelineEnd = selectedSamples && state.audioBuffer ? sampleIndexToTimelineTime(selectedSamples[1], state.trackStartOffset, state.audioBuffer.sampleRate) : selectionEnd;
    const isResuming = state.playbackStatus === 'paused';
    const position = isResuming ? state.pauseTime : hasSelection ? selectedTimelineStart : state.pauseTime;
    const projectEnd = Math.max(...tracks.map((track) => track.startOffset + track.audioBuffer!.duration));
    playbackEndTime = hasSelection ? Math.min(projectEnd, selectedTimelineEnd) : projectEnd;
    if (position >= playbackEndTime) {
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        return;
    }

    const now = audioCtx.currentTime;
    const sessionId = ++playbackSessionId;
    const targetGain = Math.pow(10, state.outputVolumeDb / 20);
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(targetGain, now + state.fadeInDuration);

    try {
        for (const track of tracks) {
            const buffer = track.audioBuffer!;
            const trackEnd = track.startOffset + buffer.duration;
            const sourceTimelineStart = Math.max(position, track.startOffset);
            const sourceTimelineEnd = Math.min(trackEnd, playbackEndTime);
            if (sourceTimelineStart >= sourceTimelineEnd) continue;

            const source = audioCtx.createBufferSource();
            const gain = audioCtx.createGain();
            const panner = audioCtx.createStereoPanner();
            source.buffer = buffer;
            gain.gain.value = Math.pow(10, track.gainDb / 20);
            panner.pan.value = track.pan;
            source.connect(gain);
            gain.connect(panner);
            panner.connect(masterGain);

            const entry: PlaybackSource = { trackId: track.id, source, gain, panner };
            activeSources.push(entry);
            source.onended = () => {
                if (sessionId !== playbackSessionId) return;
                const sourceIndex = activeSources.indexOf(entry);
                if (sourceIndex < 0) return;
                activeSources.splice(sourceIndex, 1);
                disconnectSource(entry, false);
                syncSourceState();
                if (activeSources.length === 0) completeOrLoop(sessionId);
            };

            const when = now + sourceTimelineStart - position;
            const sourceOffset = sourceTimelineStart - track.startOffset;
            source.start(when, sourceOffset);
            if (hasSelection) source.stop(now + playbackEndTime - position);
        }
    } catch (error) {
        clearPlaybackSources(true);
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.setValueAtTime(targetGain, audioCtx.currentTime);
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        throw error;
    }

    if (activeSources.length === 0) {
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(targetGain, now);
        state.setIsPlaying(false);
        state.setPlaybackStatus('stopped');
        return;
    }

    const selectedTrackId = getProject().selectedTrackId;
    state.setAudioSources(activeSources.map(({ source }) => source));
    state.setAudioSource(activeSources.find(({ trackId }) => trackId === selectedTrackId)?.source ?? activeSources[0]!.source);
    state.setStartTime(now - position);
    state.setIsPlaying(true);
    state.setPlaybackStatus('playing');
    state.setFadingIn(true);
    state.setFadeInStartTime(now);
    state.setFadeInStartPauseTime(position);

    applyRealtimeWarpRate();
    drawWaveform();
    state.setAnimationFrameId(requestAnimationFrame(() => updatePlayback(sessionId)));
    resumeAudioContext(sessionId);
}

export function stop(immediate = false): void {
    if (!state.audioCtx || !state.gainNode) return;

    const now = state.audioCtx.currentTime;
    if (state.isFadingOut && !state.isPlaying) {
        const currentTime = timelinePosition();
        cancelAnimationFrame(state.animationFrameId);
        clearPlaybackSources(true);
        state.setPauseTime(currentTime);
        state.setFadingOut(false);
        drawWaveform();
        return;
    }

    if (!state.isPlaying || activeSources.length === 0) return;

    const currentTime = now - state.startTime;
    state.setFadingIn(false);
    if (immediate) {
        cancelAnimationFrame(state.animationFrameId);
        clearPlaybackSources(true);
        state.setPauseTime(currentTime);
        state.setFadingOut(false);
        state.setIsPlaying(false);
        state.setPlaybackStatus('paused');
        drawWaveform();
        return;
    }

    state.gainNode.gain.cancelScheduledValues(now);
    state.gainNode.gain.setValueAtTime(state.gainNode.gain.value, now);
    state.gainNode.gain.linearRampToValueAtTime(0, now + state.fadeOutDuration);
    for (const { source } of activeSources) {
        try {
            source.stop(now + state.fadeOutDuration);
        } catch {
            // A source may have ended before the fade was scheduled.
        }
    }

    cancelAnimationFrame(state.animationFrameId);
    state.setFadingOut(true);
    state.setFadeOutStartTime(now);
    state.setFadeOutStartPauseTime(currentTime);
    state.setPauseTime(currentTime);
    state.setIsPlaying(false);
    state.setPlaybackStatus('paused');
    animateFadeOut();
}

export { updatePlayback };
