/**
 * macro.ts – zoomed-out waveform renderer (samplesPerPixel > 1)
 *
 * Performance strategy (Audacity WaveDataCache pattern):
 *   • Cache 4096-sample and 65536-sample min/max/RMS summaries once per buffer.
 *   • Zoomed-out frames combine cached full blocks and inspect raw samples only
 *     at block boundaries; closer views read the original samples directly.
 */

import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes/micro';
import { buildChannelCache, getPixelSampleRange, sampleToCanvasY, summarizeWaveformRange } from '@/ts/main-page/track-waveform/renderer/shapes/waveform-data';
import type { ChannelCache } from '@/ts/main-page/track-waveform/renderer/shapes/waveform-data';
import * as state from '@/ts/main-page/track-waveform/state';

function ensureCache(numChannels: number): void {
    if (state.waveformCache && !state.cacheDirty) return;

    if (!state.audioBuffer) {
        state.setWaveformCache(null);
        state.setCacheDirty(false);
        return;
    }

    const caches: ChannelCache[] = [];
    for (let c = 0; c < numChannels; c++) {
        caches.push(buildChannelCache(state.audioBuffer.getChannelData(c)));
    }

    state.setWaveformCache(caches);
    state.setCacheDirty(false);
}

export function drawMacroDetailWaveform({ width, yOffset, channelHeight, amp, samplesPerPixel, totalSamples, channelIndex }: WaveformDrawParams) {
    if (!state.audioBuffer || !state.ctx) return;

    ensureCache(state.audioBuffer.numberOfChannels);

    const channelIdx = channelIndex;
    const cache = state.waveformCache?.[channelIdx];
    if (!cache) return;

    const clipStartSamplePosition = state.trackStartOffset * state.audioBuffer.sampleRate;
    const channelData = state.audioBuffer.getChannelData(channelIdx);

    for (let i = 0; i < width; i++) {
        const { start: startSample, end: endSample } = getPixelSampleRange(
            i,
            state.scrollOffset,
            samplesPerPixel,
            clipStartSamplePosition,
            totalSamples,
        );
        if (startSample >= endSample) continue;

        const summary = summarizeWaveformRange(channelData, cache, startSample, endSample, samplesPerPixel);
        if (summary.count === 0) continue;

        const peakTop = sampleToCanvasY(summary.max, yOffset + amp, amp, yOffset, channelHeight);
        const peakBottom = sampleToCanvasY(summary.min, yOffset + amp, amp, yOffset, channelHeight);
        const peakHeight = Math.max(1, peakBottom - peakTop);
        const rms = Math.min(1, summary.rms);
        const rmsTop = yOffset + (1 - rms) * amp;
        const rmsHeight = rms * 2 * amp;

        if (state.waveformMode !== 'rms') {
            state.ctx.fillStyle = '#5059a8';
            state.ctx.fillRect(i, peakTop, 1, peakHeight);
        }
        if (state.waveformMode !== 'peak') {
            state.ctx.fillStyle = 'rgba(80, 89, 168, 0.42)';
            state.ctx.fillRect(i, rmsTop, 1, rmsHeight);
        }

        if (state.showClipping && (Number.isFinite(summary.clippedMin) || Number.isFinite(summary.clippedMax))) {
            state.ctx.strokeStyle = '#dc2626';
            state.ctx.lineWidth = 2;
            state.ctx.beginPath();
            if (Number.isFinite(summary.clippedMax)) {
                const y = sampleToCanvasY(summary.clippedMax, yOffset + amp, amp, yOffset, channelHeight);
                state.ctx.moveTo(i - 1, y);
                state.ctx.lineTo(i + 2, y);
            }
            if (Number.isFinite(summary.clippedMin) && summary.clippedMin !== summary.clippedMax) {
                const y = sampleToCanvasY(summary.clippedMin, yOffset + amp, amp, yOffset, channelHeight);
                state.ctx.moveTo(i - 1, y);
                state.ctx.lineTo(i + 2, y);
            }
            state.ctx.stroke();
        }
    }
}
