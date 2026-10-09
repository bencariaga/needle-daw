import { eqInputNode, eqOutputNode, initEqNodes } from '@/ts/main-page/track-waveform/audio/eq';
import * as state from '@/ts/main-page/track-waveform/state';

export function initAudio() {
    if (state.audioCtx) return;
    const Win = window as unknown as { AudioContext: typeof AudioContext; webkitAudioContext: typeof AudioContext };

    state.setAudioCtx(new (Win.AudioContext || Win.webkitAudioContext)());
    state.setGainNode(state.audioCtx!.createGain());
    state.setPannerNode(state.audioCtx!.createStereoPanner());

    initEqNodes();

    // Chain: gainNode → eqInputNode -> [eq filters / analyzer] -> eqOutputNode → pannerNode → destination
    if (eqInputNode && eqOutputNode) {
        state.gainNode!.connect(eqInputNode);
        eqOutputNode.connect(state.pannerNode!);
    } else {
        state.gainNode!.connect(state.pannerNode!);
    }

    state.pannerNode!.connect(state.audioCtx!.destination);
    state.gainNode!.gain.setValueAtTime(1.0, state.audioCtx!.currentTime);
}
