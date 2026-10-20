import { resetCompressorNodes, compInputNode, compOutputNode, initCompressorNodes } from '@/ts/main-page/track-waveform/audio/compressor';
import { resetEqNodes, eqInputNode, eqOutputNode, initEqNodes } from '@/ts/main-page/track-waveform/audio/eq';
import * as state from '@/ts/main-page/track-waveform/state';

export function initAudio(): AudioContext {
    if (state.audioCtx && state.audioCtx.state !== 'closed') return state.audioCtx;

    const previousContext = state.audioCtx;
    const recovering = previousContext !== null || state.audioRecoveryAvailable;
    if (recovering) window.dispatchEvent(new CustomEvent('audio-context-recovery-start'));

    resetEqNodes();
    resetCompressorNodes();
    state.setGainNode(null);
    state.setPannerNode(null);
    state.setAudioCtx(null);

    let audioCtx: AudioContext | null = null;
    try {
        const Win = window as unknown as { AudioContext: typeof AudioContext; webkitAudioContext: typeof AudioContext };
        const AudioContextConstructor = Win.AudioContext || Win.webkitAudioContext;
        if (!AudioContextConstructor) throw new Error('Web Audio API is not available.');

        const context = new AudioContextConstructor();
        audioCtx = context;
        state.setAudioCtx(context);
        const masterGain = context.createGain();
        const masterPanner = context.createStereoPanner();
        state.setGainNode(masterGain);
        state.setPannerNode(masterPanner);

        initEqNodes();
        initCompressorNodes();

        if (!eqInputNode || !eqOutputNode || !compInputNode || !compOutputNode) {
            throw new Error('Audio processing graph could not be initialized.');
        }
        masterGain.connect(eqInputNode);
        eqOutputNode.connect(compInputNode);
        compOutputNode.connect(masterPanner);

        masterPanner.connect(context.destination);
        masterGain.gain.setValueAtTime(1, context.currentTime);
        context.addEventListener('statechange', () => {
            if (context.state !== 'closed' || state.audioCtx !== context) return;
            try {
                initAudio();
            } catch {
                // The retry button remains available after automatic recovery fails.
            }
        });

        state.setAudioRecoveryAvailable(false);
        if (recovering) state.setStatusRightText('Audio output restored. Press Play to continue.');
        window.dispatchEvent(new CustomEvent('audio-context-recovered'));
        window.dispatchEvent(new CustomEvent('waveform-update'));
        return audioCtx;
    } catch (error) {
        resetEqNodes();
        resetCompressorNodes();
        state.setGainNode(null);
        state.setPannerNode(null);
        state.setAudioCtx(null);
        state.setAudioSources([]);
        state.setAudioSource(null);
        state.setIsPlaying(false);
        state.setFadingIn(false);
        state.setFadingOut(false);
        state.setPlaybackStatus('stopped');
        state.setAudioRecoveryAvailable(true);
        state.setStatusRightText('Audio output could not be restored. Retry audio recovery.');
        if (recovering) window.dispatchEvent(new CustomEvent('audio-context-recovery-failed'));
        window.dispatchEvent(new CustomEvent('waveform-update'));
        if (audioCtx) {
            audioCtx.onstatechange = null;
            void audioCtx.close().catch((closeError: unknown) => {
                console.error('Unable to close the incomplete audio context:', closeError);
            });
        }
        console.error('Unable to initialize the audio graph:', error);
        throw error;
    }
}
