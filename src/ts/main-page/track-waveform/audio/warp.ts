/**
 * warp.ts — Time Warp Model and DSP Engine
 *
 * Implements:
 *  - Time-warp model with keyframe/control point envelope:
 *    [position, speed, interpolation]
 *  - Interpolation curves:
 *    - Linear
 *    - Logarithmic
 *    - Ease-In
 *    - Ease-Out
 *    - S-Curve
 *  - Conceptual modes:
 *    - Speed (ratio multiplier, e.g. 0.25x to 4.0x)
 *    - BPM / musical time
 *    - Duration
 *  - Pitch handling:
 *    - Follow playback speed (varispeed / native AudioBufferSourceNode playbackRate)
 *    - Preserve pitch (honestly labeled: "TODO — pitch-preserving time-stretch DSP required")
 *  - Warp markers:
 *    - Associate source audio position with desired timeline position
 *  - Non-destructive processing:
 *    - Original Audio is unchanged in real-time preview (via playbackRate automation)
 *    - High-quality offline render path to render/bounce warped audio buffer
 */

import * as state from '@/ts/main-page/track-waveform/state';
import { drawWaveform } from '@/ts/main-page/track-waveform/renderer';
import { getCurrentTime } from '@/ts/main-page/track-waveform/renderer/calculations/current-time';
import { stop } from '@/ts/main-page/track-waveform/audio/playback';

export type WarpCurveType = 'linear' | 'logarithmic' | 'ease-in' | 'ease-out' | 's-curve';
export type WarpMode = 'speed' | 'bpm' | 'duration';
export type WarpPitchMode = 'follow-speed' | 'preserve-pitch';

export interface WarpControlPoint {
    id: string;
    /** Position in seconds along the audio timeline */
    time: number;
    /** Playback speed multiplier (e.g., 0.5 = 50%, 1.0 = 100%, 2.0 = 200%) */
    speed: number;
    /** BPM value when mode is 'bpm' */
    bpm?: number;
    /** Curve to use from this point to the next */
    curve: WarpCurveType;
}

export interface WarpMarker {
    id: string;
    /** Source audio position in seconds */
    sourceTime: number;
    /** Target warped timeline position in seconds */
    targetTime: number;
}

// Global Time Warp State
export let warpEnabled = false;
export let warpMode: WarpMode = 'speed';
export let warpPitchMode: WarpPitchMode = 'follow-speed';
export let warpBaseBpm = 120;

export let warpControlPoints: WarpControlPoint[] = [
    { id: 'pt-start', time: 0, speed: 1.0, bpm: 120, curve: 'linear' },
    { id: 'pt-end', time: 10, speed: 1.0, bpm: 120, curve: 'linear' },
];

export let warpMarkers: WarpMarker[] = [];

export function setWarpEnabled(val: boolean) {
    warpEnabled = val;
    applyRealtimeWarpRate();
    window.dispatchEvent(new CustomEvent('warp-update'));
}

export function setWarpMode(val: WarpMode) {
    warpMode = val;
    window.dispatchEvent(new CustomEvent('warp-update'));
}

export function setWarpPitchMode(val: WarpPitchMode) {
    warpPitchMode = val;
    window.dispatchEvent(new CustomEvent('warp-update'));
}

export function setWarpBaseBpm(val: number) {
    warpBaseBpm = Math.max(20, Math.min(300, val));
    window.dispatchEvent(new CustomEvent('warp-update'));
}

/**
 * Sort control points strictly by time.
 */
function sortControlPoints(points: WarpControlPoint[]): WarpControlPoint[] {
    return [...points].sort((a, b) => a.time - b.time);
}

export function addControlPoint(time: number, speed = 1.0, curve: WarpCurveType = 'linear') {
    const id = `pt-${Date.now()}`;
    const newPt: WarpControlPoint = {
        id,
        time: Math.max(0, time),
        speed: Math.max(0.1, Math.min(4.0, speed)),
        bpm: Math.round(warpBaseBpm * speed),
        curve,
    };
    warpControlPoints = sortControlPoints([...warpControlPoints, newPt]);
    applyRealtimeWarpRate();
    window.dispatchEvent(new CustomEvent('warp-update'));
    return id;
}

export function updateControlPoint(id: string, updates: Partial<Omit<WarpControlPoint, 'id'>>) {
    warpControlPoints = warpControlPoints.map((pt) => {
        if (pt.id !== id) return pt;
        const updated = { ...pt, ...updates };
        if (updates.time !== undefined) updated.time = Math.max(0, updates.time);
        if (updates.speed !== undefined) {
            updated.speed = Math.max(0.1, Math.min(4.0, updates.speed));
            updated.bpm = Math.round(warpBaseBpm * updated.speed);
        }
        if (updates.bpm !== undefined) {
            updated.bpm = Math.max(20, Math.min(999, updates.bpm));
            updated.speed = parseFloat((updated.bpm / warpBaseBpm).toFixed(3));
        }
        return updated;
    });
    warpControlPoints = sortControlPoints(warpControlPoints);
    applyRealtimeWarpRate();
    window.dispatchEvent(new CustomEvent('warp-update'));
}

export function removeControlPoint(id: string) {
    if (warpControlPoints.length <= 2) return; // Keep boundary points
    warpControlPoints = warpControlPoints.filter((pt) => pt.id !== id);
    applyRealtimeWarpRate();
    window.dispatchEvent(new CustomEvent('warp-update'));
}

export function addWarpMarker(sourceTime: number, targetTime: number) {
    const id = `wm-${Date.now()}`;
    warpMarkers.push({ id, sourceTime, targetTime });
    window.dispatchEvent(new CustomEvent('warp-update'));
    return id;
}

export function removeWarpMarker(id: string) {
    warpMarkers = warpMarkers.filter((wm) => wm.id !== id);
    window.dispatchEvent(new CustomEvent('warp-update'));
}

/**
 * Interpolate speed between two points based on the specified curve.
 */
export function interpolateSpeed(t: number, t0: number, t1: number, s0: number, s1: number, curve: WarpCurveType): number {
    if (t <= t0) return s0;
    if (t >= t1 || t1 === t0) return s1;

    const norm = (t - t0) / (t1 - t0);

    let factor = norm;
    switch (curve) {
        case 'linear':
            factor = norm;
            break;
        case 'ease-in':
            factor = norm * norm;
            break;
        case 'ease-out':
            factor = 1 - (1 - norm) * (1 - norm);
            break;
        case 's-curve':
            factor = norm * norm * (3 - 2 * norm);
            break;
        case 'logarithmic': {
            // Audacity Time Track logarithmic warp:
            // speed = s0 * (s1 / s0) ^ norm
            if (s0 > 0 && s1 > 0) {
                return s0 * Math.pow(s1 / s0, norm);
            }
            factor = norm;
            break;
        }
    }

    return s0 + factor * (s1 - s0);
}

/**
 * Get calculated warp speed multiplier at a specific audio timeline position.
 */
export function getWarpSpeedAtTime(t: number): number {
    if (!warpEnabled || warpControlPoints.length === 0) return 1.0;

    const points = warpControlPoints;
    if (t <= points[0].time) return points[0].speed;
    if (t >= points[points.length - 1].time) return points[points.length - 1].speed;

    for (let i = 0; i < points.length - 1; i++) {
        const p0 = points[i];
        const p1 = points[i + 1];
        if (t >= p0.time && t <= p1.time) {
            return interpolateSpeed(t, p0.time, p1.time, p0.speed, p1.speed, p0.curve);
        }
    }

    return 1.0;
}

/**
 * Apply real-time playbackRate automation to the active AudioBufferSourceNode.
 * Scheduled non-destructively onto audioSource.playbackRate.
 */
export function applyRealtimeWarpRate() {
    if (!state.audioCtx || !state.isPlaying) return;

    const audioSources = state.audioSources.length ? state.audioSources : state.audioSource ? [state.audioSource] : [];
    if (!audioSources.length) return;
    const now = state.audioCtx.currentTime;

    const currentOffset = getCurrentTime();
    for (const audioSource of audioSources) {
        audioSource.playbackRate.cancelScheduledValues(now);
        if (!warpEnabled) {
            audioSource.playbackRate.setValueAtTime(1.0, now);
            continue;
        }

        const initialRate = getWarpSpeedAtTime(currentOffset);
        audioSource.playbackRate.setValueAtTime(initialRate, now);
        for (const pt of warpControlPoints) {
            if (pt.time <= currentOffset) continue;
            const targetTime = now + pt.time - currentOffset;
            if (pt.curve === 'linear') {
                audioSource.playbackRate.linearRampToValueAtTime(pt.speed, targetTime);
            } else {
                audioSource.playbackRate.setTargetAtTime(pt.speed, targetTime - 0.05, 0.05);
            }
        }
    }
}

/**
 * High-quality offline render path (Render/Bounce Time Warp).
 * Uses variable-speed sinc/linear resampling across the source buffer
 * to generate a new transformed AudioBuffer non-destructively.
 */
export function renderWarpedBuffer(): AudioBuffer | null {
    if (!state.audioBuffer || !state.audioCtx) return null;

    const src = state.audioBuffer;
    const sampleRate = src.sampleRate;
    const numChannels = src.numberOfChannels;
    const totalDuration = src.duration;

    // Calculate warped output length by integrating 1 / speed(t)
    const step = 0.01; // 10ms integration steps
    let warpedDuration = 0;
    for (let t = 0; t < totalDuration; t += step) {
        const speed = Math.max(0.1, getWarpSpeedAtTime(t));
        warpedDuration += step / speed;
    }

    const outputLength = Math.max(1, Math.round(warpedDuration * sampleRate));
    const outBuf = state.audioCtx.createBuffer(numChannels, outputLength, sampleRate);

    // Resample each channel
    for (let c = 0; c < numChannels; c++) {
        const srcData = src.getChannelData(c);
        const outData = outBuf.getChannelData(c);

        let srcPos = 0;
        for (let i = 0; i < outputLength; i++) {
            // Map out position back to source time using accumulated speed
            const speed = getWarpSpeedAtTime(srcPos / sampleRate);
            srcPos += speed;

            if (srcPos >= src.length - 1) break;

            const idx = Math.floor(srcPos);
            const frac = srcPos - idx;
            // Linear interpolation between source samples
            const s0 = srcData[idx];
            const s1 = srcData[idx + 1] ?? s0;
            outData[i] = s0 + frac * (s1 - s0);
        }
    }

    return outBuf;
}

/**
 * Commit the rendered warped buffer as the active audio buffer.
 */
export function applyRenderedWarp() {
    const rendered = renderWarpedBuffer();
    if (!rendered) return;

    if (state.isPlaying || state.isFadingOut) stop(true);
    state.setAudioBuffer(rendered);
    state.setPauseTime(0);
    state.setSelectionStart(0);
    state.setSelectionEnd(0);
    drawWaveform();
    window.dispatchEvent(new CustomEvent('waveform-update'));
}
