/**
 * recording.ts — Live Audio Recording via Web Audio API & MediaStream
 *
 * Implements recording for Needle DAW (Phase 2):
 * - Requests microphone input via navigator.mediaDevices.getUserMedia
 * - Buffers incoming audio frames into an AudioBuffer
 * - Integrates into state.setAudioBuffer upon completion
 * - Generates undo snapshots so recording is reversible
 * - Dispatches waveform-update and audio-loaded events
 */

import { stop as stopPlayback } from '@/ts/main-page/track-waveform/audio/playback';
import { initAudio } from '@/ts/main-page/track-waveform/audio/setup';
import { resizeCanvas, scheduleDrawWaveform } from '@/ts/main-page/track-waveform/renderer';
import { getProject } from '@/ts/project';
import * as state from '@/ts/main-page/track-waveform/state';

let mediaStream: MediaStream | null = null;
let scriptProcessorNode: ScriptProcessorNode | null = null;
let mediaStreamSourceNode: MediaStreamAudioSourceNode | null = null;
let silentGainNode: GainNode | null = null;
let recordedLeftChunks: Float32Array[] = [];
let recordedRightChunks: Float32Array[] = [];
let recordingSampleRate = 44100;
let discardedTakeAwaitingRecoveryNotice = false;

window.addEventListener('audio-context-recovery-start', () => {
    if (!state.isRecording) return;
    discardedTakeAwaitingRecoveryNotice = true;
    state.setIsRecording(false);
    state.setPlaybackStatus('stopped');
    cleanupRecordingResources();
    recordedLeftChunks = [];
    recordedRightChunks = [];
    state.setStatusRightText('Audio closed during recording; the uncommitted take was discarded.');
    window.dispatchEvent(new CustomEvent('waveform-update'));
});

window.addEventListener('audio-context-recovered', () => {
    if (!discardedTakeAwaitingRecoveryNotice) return;
    discardedTakeAwaitingRecoveryNotice = false;
    state.setStatusRightText('Recording interrupted; the uncommitted take was discarded. Audio output restored. Press Play to continue.');
});

window.addEventListener('audio-context-recovery-failed', () => {
    if (!discardedTakeAwaitingRecoveryNotice) return;
    state.setStatusRightText('Recording interrupted; the uncommitted take was discarded. Audio output could not be restored. Retry audio recovery.');
});

export async function startRecording(): Promise<void> {
    if (state.isRecording) return;

    const projectAtStart = getProject();
    const selectedTrackIdAtStart = projectAtStart.selectedTrackId;

    try {
        // Stop any active playback first
        if (state.isPlaying || state.isFadingOut) {
            stopPlayback(true);
        }

        initAudio();
        if (!state.audioCtx) throw new Error('AudioContext not available');
        if (state.audioCtx.state === 'suspended') {
            await state.audioCtx.resume();
        }

        mediaStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: false,
                autoGainControl: false,
            },
        });

        if (getProject() !== projectAtStart || projectAtStart.selectedTrackId !== selectedTrackIdAtStart) {
            cleanupRecordingResources();
            state.setStatusRightText('Recording cancelled because the project or selected track changed.');
            return;
        }

        recordingSampleRate = state.audioCtx.sampleRate;
        recordedLeftChunks = [];
        recordedRightChunks = [];

        mediaStreamSourceNode = state.audioCtx.createMediaStreamSource(mediaStream);

        // Buffer size 4096 gives smooth processing without dropping frames
        const bufferSize = 4096;
        scriptProcessorNode = state.audioCtx.createScriptProcessor(bufferSize, 2, 2);

        scriptProcessorNode.onaudioprocess = (e: AudioProcessingEvent) => {
            if (!state.isRecording) return;
            const inputL = e.inputBuffer.getChannelData(0);
            const inputR = e.inputBuffer.numberOfChannels > 1 ? e.inputBuffer.getChannelData(1) : inputL;

            recordedLeftChunks.push(new Float32Array(inputL));
            recordedRightChunks.push(new Float32Array(inputR));
        };

        mediaStreamSourceNode.connect(scriptProcessorNode);
        // Connect to destination via 0-gain to keep script processor processing
        silentGainNode = state.audioCtx.createGain();
        silentGainNode.gain.setValueAtTime(0, state.audioCtx.currentTime);
        scriptProcessorNode.connect(silentGainNode);
        silentGainNode.connect(state.audioCtx.destination);

        state.setIsRecording(true);
        state.setPlaybackStatus('playing');
    } catch (error) {
        console.error('Failed to start audio recording:', error);
        cleanupRecordingResources();
        state.setIsRecording(false);
        state.setPlaybackStatus('stopped');
        throw error;
    }
}

export function stopRecording(): AudioBuffer | null {
    if (!state.isRecording) return null;

    state.setIsRecording(false);
    state.setPlaybackStatus('stopped');
    cleanupRecordingResources();

    if (recordedLeftChunks.length === 0 || !state.audioCtx) {
        scheduleDrawWaveform();
        return null;
    }

    // Merge recorded chunks into a unified AudioBuffer
    const totalSamples = recordedLeftChunks.reduce((acc, chunk) => acc + chunk.length, 0);
    const newBuffer = state.audioCtx.createBuffer(2, totalSamples, recordingSampleRate);
    const channelL = newBuffer.getChannelData(0);
    const channelR = newBuffer.getChannelData(1);

    let offset = 0;
    for (let i = 0; i < recordedLeftChunks.length; i++) {
        channelL.set(recordedLeftChunks[i], offset);
        channelR.set(recordedRightChunks[i], offset);
        offset += recordedLeftChunks[i].length;
    }

    // Save previous buffer to undo history if exists
    if (state.audioBuffer) {
        state.setUndoHistory([
            ...state.undoHistory,
            {
                buffer: state.audioBuffer,
                selectionStart: state.selectionStart,
                selectionEnd: state.selectionEnd,
                pauseTime: state.pauseTime,
                trackStartOffset: state.trackStartOffset,
            },
        ]);
    }

    state.setAudioBuffer(newBuffer);
    state.setPauseTime(0);
    state.setSelectionStart(0);
    state.setSelectionEnd(0);
    state.setScrollOffset(0);

    if (newBuffer.duration > 15) {
        state.setZoomLevel(newBuffer.duration / 15);
    } else {
        state.setZoomLevel(1.0);
    }

    resizeCanvas();
    window.dispatchEvent(new CustomEvent('audio-loaded'));
    window.dispatchEvent(new CustomEvent('waveform-update'));

    return newBuffer;
}

function cleanupRecordingResources() {
    if (scriptProcessorNode) {
        try {
            scriptProcessorNode.disconnect();
        } catch {
            // The owning context may already be closed.
        }
        scriptProcessorNode.onaudioprocess = null;
        scriptProcessorNode = null;
    }
    if (mediaStreamSourceNode) {
        try {
            mediaStreamSourceNode.disconnect();
        } catch {
            // The owning context may already be closed.
        }
        mediaStreamSourceNode = null;
    }
    if (silentGainNode) {
        try {
            silentGainNode.disconnect();
        } catch {
            // The owning context may already be closed.
        }
        silentGainNode = null;
    }
    if (mediaStream) {
        mediaStream.getTracks().forEach((track) => track.stop());
        mediaStream = null;
    }
}
