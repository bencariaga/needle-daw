/**
 * eq.ts — Equalizer & Frequency Manager DSP and State
 *
 * Implements:
 *  1. Frequency bands model with strict ordering invariant:
 *     frequency[i] < frequency[i+1]
 *  2. Real Web Audio BiquadFilterNode chain inserted into audio graph:
 *     preAnalyser -> BiquadFilterNodes (chained) -> postAnalyser -> gainNode
 *  3. Real-time pre & post FFT analysis
 *  4. Filter types:
 *     - peaking (Bell)
 *     - lowshelf (Low Shelf)
 *     - highshelf (High Shelf)
 *     - lowpass (Low Pass)
 *     - highpass (High Pass)
 *     - notch (Notch)
 *     - bandpass (Band Pass)
 *  5. Note calculation for frequency inspector
 */

import * as state from '@/ts/main-page/track-waveform/state';

export type EqFilterType = 'peaking' | 'lowshelf' | 'highshelf' | 'lowpass' | 'highpass' | 'notch' | 'bandpass';

export interface EqBand {
    id: string;
    frequency: number;
    gain: number; // dB (-24 to +24)
    Q: number; // 0.1 to 18
    type: EqFilterType;
    enabled: boolean;
}

// Global active bands
export let eqBands: EqBand[] = [
    { id: 'band-1', frequency: 80, gain: 0, Q: 0.7, type: 'lowshelf', enabled: true },
    { id: 'band-2', frequency: 250, gain: 0, Q: 1.0, type: 'peaking', enabled: true },
    { id: 'band-3', frequency: 1000, gain: 0, Q: 1.0, type: 'peaking', enabled: true },
    { id: 'band-4', frequency: 4000, gain: 0, Q: 1.0, type: 'peaking', enabled: true },
    { id: 'band-5', frequency: 12000, gain: 0, Q: 0.7, type: 'highshelf', enabled: true },
];

export let eqBypass = false;

// Audio DSP Nodes
export let preAnalyserNode: AnalyserNode | null = null;
export let postAnalyserNode: AnalyserNode | null = null;
export let eqInputNode: GainNode | null = null;
export let eqOutputNode: GainNode | null = null;
let filterNodes: BiquadFilterNode[] = [];

// Analyser settings
export let fftSize: 512 | 1024 | 2048 | 4096 = 2048;
export let analyzerSmoothing = 0.8;

export function setAnalyzerFftSize(size: 512 | 1024 | 2048 | 4096) {
    fftSize = size;
    if (preAnalyserNode) preAnalyserNode.fftSize = size;
    if (postAnalyserNode) postAnalyserNode.fftSize = size;
}

export function setAnalyzerSmoothing(val: number) {
    analyzerSmoothing = Math.max(0, Math.min(0.99, val));
    if (preAnalyserNode) preAnalyserNode.smoothingTimeConstant = analyzerSmoothing;
    if (postAnalyserNode) postAnalyserNode.smoothingTimeConstant = analyzerSmoothing;
}

export function setEqBypass(val: boolean) {
    eqBypass = val;
    reconnectFilterNodes();
    window.dispatchEvent(new CustomEvent('eq-update'));
}

/**
 * Initialize EQ Audio Nodes and connect to AudioContext.
 */
export function initEqNodes() {
    if (!state.audioCtx) return;

    if (!eqInputNode) {
        eqInputNode = state.audioCtx.createGain();
    }
    if (!eqOutputNode) {
        eqOutputNode = state.audioCtx.createGain();
    }

    if (!preAnalyserNode) {
        preAnalyserNode = state.audioCtx.createAnalyser();
        preAnalyserNode.fftSize = fftSize;
        preAnalyserNode.smoothingTimeConstant = analyzerSmoothing;
    }

    if (!postAnalyserNode) {
        postAnalyserNode = state.audioCtx.createAnalyser();
        postAnalyserNode.fftSize = fftSize;
        postAnalyserNode.smoothingTimeConstant = analyzerSmoothing;
    }

    reconnectFilterNodes();
}

export function resetEqNodes() {
    for (const node of [eqInputNode, eqOutputNode, preAnalyserNode, postAnalyserNode, ...filterNodes]) {
        try {
            node?.disconnect();
        } catch {
            // Nodes may belong to a closed context.
        }
    }
    filterNodes = [];
    eqInputNode = null;
    eqOutputNode = null;
    preAnalyserNode = null;
    postAnalyserNode = null;
}

/**
 * Re-chain BiquadFilterNodes according to eqBands and eqBypass.
 */
export function reconnectFilterNodes() {
    if (!state.audioCtx || !eqInputNode || !eqOutputNode || !preAnalyserNode || !postAnalyserNode) return;

    // Disconnect old filter nodes
    for (const f of filterNodes) {
        try {
            f.disconnect();
        } catch {
            // ignore
        }
    }
    filterNodes = [];

    try {
        eqInputNode.disconnect();
    } catch {
        // ignore
    }
    try {
        preAnalyserNode.disconnect();
    } catch {
        // ignore
    }

    // Connect eqInputNode -> preAnalyserNode
    eqInputNode.connect(preAnalyserNode);

    if (eqBypass) {
        // In bypass mode, straight through to postAnalyser -> eqOutputNode
        preAnalyserNode.connect(postAnalyserNode);
        postAnalyserNode.connect(eqOutputNode);
        return;
    }

    // Create a BiquadFilterNode for each enabled band
    const activeBands = eqBands.filter((b) => b.enabled);

    if (activeBands.length === 0) {
        preAnalyserNode.connect(postAnalyserNode);
        postAnalyserNode.connect(eqOutputNode);
        return;
    }

    let prevNode: AudioNode = preAnalyserNode;

    for (const band of activeBands) {
        const filter = state.audioCtx.createBiquadFilter();
        filter.type = band.type;
        filter.frequency.setValueAtTime(band.frequency, state.audioCtx.currentTime);
        filter.Q.setValueAtTime(band.Q, state.audioCtx.currentTime);
        filter.gain.setValueAtTime(band.gain, state.audioCtx.currentTime);

        prevNode.connect(filter);
        prevNode = filter;
        filterNodes.push(filter);
    }

    prevNode.connect(postAnalyserNode);
    postAnalyserNode.connect(eqOutputNode);
}

/**
 * Sort bands by frequency to maintain the invariant:
 * frequency[i] < frequency[i + 1]
 */
function sortAndDeduplicateBands(bands: EqBand[]): EqBand[] {
    const sorted = [...bands].sort((a, b) => a.frequency - b.frequency);
    // Ensure strict inequality frequency[i] < frequency[i+1]
    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i].frequency <= sorted[i - 1].frequency) {
            sorted[i] = {
                ...sorted[i],
                frequency: Math.min(20000, sorted[i - 1].frequency + 1),
            };
        }
    }
    return sorted;
}

export function updateBand(id: string, updates: Partial<Omit<EqBand, 'id'>>) {
    const bandIdx = eqBands.findIndex((b) => b.id === id);
    if (bandIdx === -1) return;

    const current = eqBands[bandIdx];
    const updated: EqBand = { ...current, ...updates };

    if (updates.frequency !== undefined) {
        updated.frequency = Math.max(20, Math.min(20000, updates.frequency));
    }
    if (updates.gain !== undefined) {
        updated.gain = Math.max(-24, Math.min(24, updates.gain));
    }
    if (updates.Q !== undefined) {
        updated.Q = Math.max(0.1, Math.min(18, updates.Q));
    }

    const nextBands = [...eqBands];
    nextBands[bandIdx] = updated;
    eqBands = sortAndDeduplicateBands(nextBands);

    reconnectFilterNodes();
    window.dispatchEvent(new CustomEvent('eq-update'));
}

export function addBand(freq = 1000, type: EqFilterType = 'peaking') {
    const id = `band-${Date.now()}`;
    const newBand: EqBand = {
        id,
        frequency: Math.max(20, Math.min(20000, freq)),
        gain: 0,
        Q: 1.0,
        type,
        enabled: true,
    };
    eqBands = sortAndDeduplicateBands([...eqBands, newBand]);
    reconnectFilterNodes();
    window.dispatchEvent(new CustomEvent('eq-update'));
    return id;
}

export function removeBand(id: string) {
    if (eqBands.length <= 1) return; // keep at least 1 band
    eqBands = eqBands.filter((b) => b.id !== id);
    reconnectFilterNodes();
    window.dispatchEvent(new CustomEvent('eq-update'));
}

/**
 * Calculate frequency response curve for current filter settings across an array of frequencies.
 */
export function getOverallFrequencyResponse(freqs: Float32Array): Float32Array {
    const totalMag = new Float32Array(freqs.length).fill(1.0);
    if (!state.audioCtx || eqBypass) return totalMag;

    const activeBands = eqBands.filter((b) => b.enabled);
    if (activeBands.length === 0) return totalMag;

    for (const band of activeBands) {
        const filter = state.audioCtx.createBiquadFilter();
        filter.type = band.type;
        filter.frequency.value = band.frequency;
        filter.Q.value = band.Q;
        filter.gain.value = band.gain;

        const magResponse = new Float32Array(freqs.length);
        const phaseResponse = new Float32Array(freqs.length);
        filter.getFrequencyResponse(freqs as unknown as Float32Array<ArrayBuffer>, magResponse as unknown as Float32Array<ArrayBuffer>, phaseResponse as unknown as Float32Array<ArrayBuffer>);

        for (let i = 0; i < freqs.length; i++) {
            totalMag[i] *= magResponse[i];
        }
    }

    return totalMag;
}

/**
 * Frequency to Musical Note information.
 */
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export function frequencyToMusicalInfo(freq: number): { note: string; octave: number; cents: number } {
    if (freq <= 0) return { note: 'A', octave: 0, cents: 0 };
    // A4 = 440 Hz = MIDI note 69
    const midi = 69 + 12 * Math.log2(freq / 440);
    const roundedMidi = Math.round(midi);
    const noteIndex = ((roundedMidi % 12) + 12) % 12;
    const octave = Math.floor(roundedMidi / 12) - 1;
    const cents = Math.round((midi - roundedMidi) * 100);

    return {
        note: NOTE_NAMES[noteIndex],
        octave,
        cents,
    };
}
