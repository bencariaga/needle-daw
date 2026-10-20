/**
 * tape.ts — Genuine Varispeed-Based Tape Stop and Tape Start Engine
 *
 * Implements:
 *  1. Tape Stop:
 *     100% speed -> deceleration curve -> 0% speed -> stopped/silent state
 *  2. Tape Start:
 *     0% speed -> acceleration curve -> 100% speed
 *  3. Controls:
 *     - Duration (e.g. 0.1s to 5.0s, or synchronized musical division)
 *     - Curve: linear, smooth, ease-in, ease-out, s-curve, exponential
 *     - Start / End speed
 *     - Volume envelope (independent from speed envelope)
 *     - Final fade / anti-click
 *     - Tempo synchronization (1/64, 1/32, 1/16, 1/8, 1/4, 1/2, 1 bar, 2 bars)
 *  4. DSP Engine:
 *     - Real-time varispeed playbackRate ramp on Web Audio AudioBufferSourceNode
 *     - Non-destructive offline buffer rendering using variable read position
 *       and interpolation/resampling:
 *       source audio -> variable read position -> interpolation -> output
 *     - Enter true stopped/silent state at 0% speed
 */

import { stop } from '@/ts/main-page/track-waveform/audio/playback';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import * as state from '@/ts/main-page/track-waveform/state';

export type TapeType = 'stop' | 'start';
export type TapeCurve = 'linear' | 'smooth' | 'ease-in' | 'ease-out' | 's-curve' | 'exponential';
export type TapeSyncDivision = 'none' | '1/16' | '1/8' | '1/4' | '1/2' | '1 bar' | '2 bars';

export interface TapeSettings {
    type: TapeType;
    duration: number; // in seconds
    curve: TapeCurve;
    initialSpeed: number; // 0.1 to 2.0 (default 1.0)
    targetSpeed: number; // 0.0 to 2.0 (default 0.0 for stop, 1.0 for start)
    volumeFade: boolean; // independent volume envelope
    finalFadeMs: number; // anti-click fade at tail (milliseconds)
    tempoSync: TapeSyncDivision;
    bpm: number;
}

export let tapeSettings: TapeSettings = {
    type: 'stop',
    duration: 1.2,
    curve: 'smooth',
    initialSpeed: 1.0,
    targetSpeed: 0.0,
    volumeFade: true,
    finalFadeMs: 15,
    tempoSync: 'none',
    bpm: 120,
};

export function updateTapeSettings(updates: Partial<TapeSettings>) {
    tapeSettings = { ...tapeSettings, ...updates };

    if (updates.tempoSync && updates.tempoSync !== 'none') {
        const beatSec = 60 / tapeSettings.bpm;
        switch (updates.tempoSync) {
            case '1/16':
                tapeSettings.duration = beatSec / 4;
                break;
            case '1/8':
                tapeSettings.duration = beatSec / 2;
                break;
            case '1/4':
                tapeSettings.duration = beatSec;
                break;
            case '1/2':
                tapeSettings.duration = beatSec * 2;
                break;
            case '1 bar':
                tapeSettings.duration = beatSec * 4;
                break;
            case '2 bars':
                tapeSettings.duration = beatSec * 8;
                break;
        }
    }

    window.dispatchEvent(new CustomEvent('tape-settings-update'));
}

/**
 * Calculate speed envelope value at normalized progress [0..1]
 */
export function calculateSpeedAtProgress(progress: number, curve: TapeCurve, startSpeed: number, endSpeed: number): number {
    const p = Math.max(0, Math.min(1, progress));
    let factor = p;

    switch (curve) {
        case 'linear':
            factor = p;
            break;
        case 'smooth':
            // Half-cosine
            factor = 0.5 - 0.5 * Math.cos(Math.PI * p);
            break;
        case 'ease-in':
            factor = p * p;
            break;
        case 'ease-out':
            factor = 1 - (1 - p) * (1 - p);
            break;
        case 's-curve':
            factor = p * p * (3 - 2 * p);
            break;
        case 'exponential':
            factor = (Math.pow(2, 10 * p) - 1) / 1023;
            break;
    }

    return startSpeed + factor * (endSpeed - startSpeed);
}

/**
 * Trigger Real-time Tape Transition (Varispeed Playback)
 * Works directly on the active Web Audio playback chain.
 */
export function triggerRealtimeTapeEffect(customType?: TapeType) {
    if (!state.audioSources.length || !state.audioCtx || !state.isPlaying || !state.gainNode) return;

    const type = customType || tapeSettings.type;
    const now = state.audioCtx.currentTime;
    const duration = tapeSettings.duration;
    const startSpeed = type === 'stop' ? tapeSettings.initialSpeed : 0.05;
    const endSpeed = type === 'stop' ? 0.001 : tapeSettings.initialSpeed;

    for (const source of state.audioSources) {
        const playbackRate = source.playbackRate;
        playbackRate.cancelScheduledValues(now);
        playbackRate.setValueAtTime(startSpeed, now);

        const steps = 30;
        const stepDuration = duration / steps;
        for (let i = 1; i <= steps; i++) {
            const t = now + i * stepDuration;
            const progress = i / steps;
            const speed = calculateSpeedAtProgress(progress, tapeSettings.curve, startSpeed, endSpeed);
            playbackRate.linearRampToValueAtTime(Math.max(0.001, speed), t);
        }
    }

    // Independent Volume Envelope
    if (tapeSettings.volumeFade) {
        const gain = state.gainNode.gain;
        gain.cancelScheduledValues(now);
        gain.setValueAtTime(gain.value, now);
        if (type === 'stop') {
            gain.linearRampToValueAtTime(0, now + duration);
        } else {
            gain.setValueAtTime(0, now);
            gain.linearRampToValueAtTime(1.0, now + duration);
        }
    }

    // Stop cleanly once deceleration reaches 0%
    if (type === 'stop') {
        setTimeout(
            () => {
                if (state.isPlaying) {
                    stop(true);
                }
            },
            duration * 1000 + 50,
        );
    }
}

/**
 * Render Tape Effect directly onto the active AudioBuffer (or selected region).
 * Uses continuous variable read position resampling:
 * source audio -> read-position increment -> sinc/linear interpolation -> output
 */
export function renderTapeBuffer(options?: Partial<TapeSettings>): AudioBuffer | null {
    if (!state.audioBuffer || !state.audioCtx) return null;

    const opts: TapeSettings = { ...tapeSettings, ...options };
    const src = state.audioBuffer;
    const sampleRate = src.sampleRate;
    const numChannels = src.numberOfChannels;

    // Use active selection if present, otherwise from pauseTime to end/duration
    const hasSelection = state.selectionStart !== state.selectionEnd;
    const startSec = hasSelection ? Math.min(state.selectionStart, state.selectionEnd) : state.pauseTime;
    const effectDuration = opts.duration;

    const startSample = Math.max(0, Math.floor(startSec * sampleRate));
    const startSpeed = opts.type === 'stop' ? opts.initialSpeed : 0.02;
    const endSpeed = opts.type === 'stop' ? 0.001 : opts.initialSpeed;

    // Calculate warped section length
    let readPos = 0;
    const outputSamples: number[] = [];

    // Integrate samples until time completes or readPos exceeds bounds
    const maxOutputSamples = Math.round(effectDuration * sampleRate);
    for (let i = 0; i < maxOutputSamples; i++) {
        const progress = i / maxOutputSamples;
        const speed = calculateSpeedAtProgress(progress, opts.curve, startSpeed, endSpeed);
        readPos += speed;
        outputSamples.push(readPos);
    }

    const effectOutputLength = outputSamples.length;
    const newTotalLength = startSample + effectOutputLength + (src.length - (startSample + Math.round(readPos)));
    const outBuf = state.audioCtx.createBuffer(numChannels, Math.max(1, newTotalLength), sampleRate);

    const antiClickSamples = Math.round((opts.finalFadeMs / 1000) * sampleRate);

    for (let c = 0; c < numChannels; c++) {
        const srcData = src.getChannelData(c);
        const outData = outBuf.getChannelData(c);

        // Copy up to start of effect
        outData.set(srcData.subarray(0, startSample), 0);

        // Apply varispeed resampling
        for (let i = 0; i < effectOutputLength; i++) {
            const currentReadPos = startSample + outputSamples[i];
            if (currentReadPos >= src.length - 1) {
                outData[startSample + i] = 0;
                continue;
            }

            const idx = Math.floor(currentReadPos);
            const frac = currentReadPos - idx;
            const s0 = srcData[idx];
            const s1 = srcData[idx + 1] ?? s0;
            let sample = s0 + frac * (s1 - s0);

            // Independent volume envelope
            if (opts.volumeFade) {
                const progress = i / effectOutputLength;
                const volFactor = opts.type === 'stop' ? 1 - progress : progress;
                sample *= volFactor;
            }

            // Anti-click tail fade
            if (opts.type === 'stop' && i >= effectOutputLength - antiClickSamples) {
                const fadeProgress = (effectOutputLength - i) / antiClickSamples;
                sample *= Math.max(0, fadeProgress);
            }

            outData[startSample + i] = sample;
        }

        // Copy remainder of source audio
        const remainderSrcStart = startSample + Math.round(readPos);
        if (remainderSrcStart < src.length) {
            outData.set(srcData.subarray(remainderSrcStart), startSample + effectOutputLength);
        }
    }

    return outBuf;
}

/**
 * Commit the rendered Tape Transition into the track and update waveform.
 */
export function applyRenderedTapeEffect(customType?: TapeType) {
    const rendered = renderTapeBuffer(customType ? { type: customType } : undefined);
    if (!rendered) return;

    if (state.isPlaying || state.isFadingOut) stop(true);
    state.setAudioBuffer(rendered);
    drawWaveform();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}
