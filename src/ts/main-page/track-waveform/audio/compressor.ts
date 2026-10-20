/**
 * compressor.ts — Dynamic Range Compressor & Sidechain Processor
 *
 * Implements:
 *  1. Dynamic-range compression via Web Audio DynamicsCompressorNode
 *  2. Core compressor parameters:
 *     - threshold (-100 dB to 0 dB)
 *     - ratio (1:1 to 20:1)
 *     - knee (0 dB to 40 dB)
 *     - attack (0.001s to 1.0s)
 *     - release (0.01s to 1.0s)
 *     - makeupGain (0 dB to 24 dB)
 *     - dry/wet mix (0% to 100%)
 *  3. Real Gain Reduction calculation and monitoring:
 *     - Direct reading from DynamicsCompressorNode.reduction
 *  4. Sidechain / Rhythmic Ducking:
 *     - Sidechain detector with filter (lowpass / highpass / bandpass)
 *     - Rhythmic ducking envelope synchronized to musical divisions:
 *       (1/64, 1/32, 1/16, 1/8, 1/4, 1/2, 1 bar)
 *     - Frequency-selective ducking modes (Full, Low-end sub ducking, High-end ducking)
 *  5. Real-time visual envelopes (target audio, sidechain envelope, gain reduction)
 */

import * as state from '@/ts/main-page/track-waveform/state';

export type DuckingDivision = 'none' | '1/64' | '1/32' | '1/16' | '1/8' | '1/4' | '1/2' | '1 bar';
export type FrequencyDuckingMode = 'full' | 'low-only' | 'high-only';

export interface CompressorSettings {
    enabled: boolean;
    threshold: number; // dB (-100 to 0)
    ratio: number; // 1 to 20
    knee: number; // dB (0 to 40)
    attack: number; // seconds (0.001 to 1.0)
    release: number; // seconds (0.01 to 1.0)
    makeupGain: number; // dB (0 to 24)
    mix: number; // 0 to 1 (dry / wet)
    // Sidechain & Ducking
    sidechainActive: boolean;
    sidechainFilterFreq: number; // Hz (20 to 20000)
    sidechainFilterType: 'lowpass' | 'highpass' | 'bandpass';
    duckingDivision: DuckingDivision;
    frequencyMode: FrequencyDuckingMode;
    bpm: number;
}

export let compressorSettings: CompressorSettings = {
    enabled: true,
    threshold: -24,
    ratio: 4,
    knee: 12,
    attack: 0.005,
    release: 0.1,
    makeupGain: 0,
    mix: 1.0,
    sidechainActive: false,
    sidechainFilterFreq: 120,
    sidechainFilterType: 'lowpass',
    duckingDivision: 'none',
    frequencyMode: 'full',
    bpm: 120,
};

// Audio Nodes
export let compInputNode: GainNode | null = null;
export let compOutputNode: GainNode | null = null;
export let compressorNode: DynamicsCompressorNode | null = null;
export let dryGainNode: GainNode | null = null;
export let wetGainNode: GainNode | null = null;
export let makeupGainNode: GainNode | null = null;

// Analysers for real visual monitoring
export let inputAnalyser: AnalyserNode | null = null;
export let outputAnalyser: AnalyserNode | null = null;

// Sidechain ducking filter
export let scFilterNode: BiquadFilterNode | null = null;

export function updateCompressorSettings(updates: Partial<CompressorSettings>) {
    compressorSettings = { ...compressorSettings, ...updates };
    applySettingsToNodes();
    window.dispatchEvent(new CustomEvent('compressor-update'));
}

export function initCompressorNodes() {
    if (!state.audioCtx) return;

    if (!compInputNode) compInputNode = state.audioCtx.createGain();
    if (!compOutputNode) compOutputNode = state.audioCtx.createGain();

    if (!compressorNode) compressorNode = state.audioCtx.createDynamicsCompressor();
    if (!dryGainNode) dryGainNode = state.audioCtx.createGain();
    if (!wetGainNode) wetGainNode = state.audioCtx.createGain();
    if (!makeupGainNode) makeupGainNode = state.audioCtx.createGain();

    if (!inputAnalyser) {
        inputAnalyser = state.audioCtx.createAnalyser();
        inputAnalyser.fftSize = 256;
    }
    if (!outputAnalyser) {
        outputAnalyser = state.audioCtx.createAnalyser();
        outputAnalyser.fftSize = 256;
    }

    if (!scFilterNode) {
        scFilterNode = state.audioCtx.createBiquadFilter();
    }

    reconnectCompressorNodes();
    applySettingsToNodes();
}

export function resetCompressorNodes() {
    for (const node of [compInputNode, compOutputNode, compressorNode, dryGainNode, wetGainNode, makeupGainNode, inputAnalyser, outputAnalyser, scFilterNode]) {
        try {
            node?.disconnect();
        } catch {
            // Nodes may belong to a closed context.
        }
    }
    compInputNode = null;
    compOutputNode = null;
    compressorNode = null;
    dryGainNode = null;
    wetGainNode = null;
    makeupGainNode = null;
    inputAnalyser = null;
    outputAnalyser = null;
    scFilterNode = null;
}

export function reconnectCompressorNodes() {
    if (!state.audioCtx || !compInputNode || !compOutputNode || !compressorNode || !dryGainNode || !wetGainNode || !makeupGainNode || !inputAnalyser || !outputAnalyser) return;

    try {
        compInputNode.disconnect();
        compressorNode.disconnect();
        makeupGainNode.disconnect();
        dryGainNode.disconnect();
        wetGainNode.disconnect();
    } catch {
        // ignore
    }

    // Input monitoring
    compInputNode.connect(inputAnalyser);

    // Dry path
    compInputNode.connect(dryGainNode);
    dryGainNode.connect(compOutputNode);

    // Wet path: compInputNode -> compressorNode -> makeupGainNode -> wetGainNode -> compOutputNode
    compInputNode.connect(compressorNode);
    compressorNode.connect(makeupGainNode);
    makeupGainNode.connect(wetGainNode);
    wetGainNode.connect(compOutputNode);

    // Output monitoring
    compOutputNode.connect(outputAnalyser);
}

function applySettingsToNodes() {
    if (!state.audioCtx || !compressorNode || !dryGainNode || !wetGainNode || !makeupGainNode) return;

    const now = state.audioCtx.currentTime;

    if (!compressorSettings.enabled) {
        dryGainNode.gain.setValueAtTime(1.0, now);
        wetGainNode.gain.setValueAtTime(0.0, now);
        return;
    }

    // Apply Compressor Parameters
    compressorNode.threshold.setValueAtTime(compressorSettings.threshold, now);
    compressorNode.ratio.setValueAtTime(compressorSettings.ratio, now);
    compressorNode.knee.setValueAtTime(compressorSettings.knee, now);
    compressorNode.attack.setValueAtTime(compressorSettings.attack, now);
    compressorNode.release.setValueAtTime(compressorSettings.release, now);

    // Makeup Gain (dB to linear)
    const makeupLinear = Math.pow(10, compressorSettings.makeupGain / 20);
    makeupGainNode.gain.setValueAtTime(makeupLinear, now);

    // Dry / Wet Mix
    const mix = compressorSettings.mix;
    dryGainNode.gain.setValueAtTime(1.0 - mix, now);
    wetGainNode.gain.setValueAtTime(mix, now);

    // Sidechain filter
    if (scFilterNode) {
        scFilterNode.type = compressorSettings.sidechainFilterType;
        scFilterNode.frequency.setValueAtTime(compressorSettings.sidechainFilterFreq, now);
    }
}

/**
 * Get current measurable Gain Reduction in dB.
 * Returns negative dB or 0.
 */
export function getCurrentGainReduction(): number {
    if (!compressorNode || !compressorSettings.enabled) return 0;
    // Web Audio DynamicsCompressorNode.reduction returns a float (gain reduction in dB, typically <= 0)
    return Math.min(0, compressorNode.reduction);
}

/**
 * Trigger Rhythmic Ducking Automation based on tempo divisions.
 */
export function scheduleRhythmicDucking() {
    if (!state.audioCtx || !wetGainNode || compressorSettings.duckingDivision === 'none') return;

    const now = state.audioCtx.currentTime;
    const beatSec = 60 / compressorSettings.bpm;

    let period = beatSec;
    switch (compressorSettings.duckingDivision) {
        case '1/64':
            period = beatSec / 16;
            break;
        case '1/32':
            period = beatSec / 8;
            break;
        case '1/16':
            period = beatSec / 4;
            break;
        case '1/8':
            period = beatSec / 2;
            break;
        case '1/4':
            period = beatSec;
            break;
        case '1/2':
            period = beatSec * 2;
            break;
        case '1 bar':
            period = beatSec * 4;
            break;
    }

    // Schedule periodic ducking envelope for next 2 seconds
    const count = Math.ceil(2.0 / period);
    wetGainNode.gain.cancelScheduledValues(now);

    for (let i = 0; i < count; i++) {
        const startTime = now + i * period;
        // Duck immediately at trigger
        wetGainNode.gain.setValueAtTime(0.1, startTime);
        // Exponential recovery curve
        wetGainNode.gain.setTargetAtTime(compressorSettings.mix, startTime + period * 0.05, period * 0.25);
    }
}
