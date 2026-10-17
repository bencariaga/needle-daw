/**
 * macro.ts – zoomed-out waveform renderer (samplesPerPixel > 1)
 *
 * Performance strategy (Audacity WaveDataCache pattern):
 *   • Cache 4096-sample and 65536-sample min/max/RMS summaries once per buffer.
 *   • Zoomed-out frames combine cached full blocks and inspect raw samples only
 *     at block boundaries; closer views read the original samples directly.
 */

import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes/micro';
import type { ChannelCache, WaveformCacheLevel } from '@/ts/main-page/track-waveform/state';
import * as state from '@/ts/main-page/track-waveform/state';

const BLOCK_SIZE = 4096;
const COARSE_BLOCK_SIZE = 65536;

function ensureCache(numChannels: number): void {
    if (state.waveformCache && !state.cacheDirty) return;

    if (!state.audioBuffer) {
        state.setWaveformCache(null);
        state.setCacheDirty(false);
        return;
    }

    const caches: ChannelCache[] = [];
    for (let c = 0; c < numChannels; c++) {
        const channelData = state.audioBuffer.getChannelData(c);
        const numBlocks = Math.ceil(channelData.length / BLOCK_SIZE);
        const mins = new Float32Array(numBlocks);
        const maxs = new Float32Array(numBlocks);
        const rmss = new Float32Array(numBlocks);
        const counts = new Uint32Array(numBlocks);
        const clippedMins = new Float32Array(numBlocks);
        const clippedMaxs = new Float32Array(numBlocks);

        const coarseBlockCount = Math.ceil(channelData.length / COARSE_BLOCK_SIZE);
        const coarseMins = new Float32Array(coarseBlockCount);
        const coarseMaxs = new Float32Array(coarseBlockCount);
        const coarseRmss = new Float32Array(coarseBlockCount);
        const coarseCounts = new Uint32Array(coarseBlockCount);
        const coarseClippedMins = new Float32Array(coarseBlockCount);
        const coarseClippedMaxs = new Float32Array(coarseBlockCount);

        for (let b = 0; b < numBlocks; b++) {
            const start = b * BLOCK_SIZE;
            const end = Math.min(start + BLOCK_SIZE, channelData.length);

            let min = Infinity;
            let max = -Infinity;
            let clippedMin = Infinity;
            let clippedMax = -Infinity;
            let rmsSum = 0;

            for (let s = start; s < end; s++) {
                const v = channelData[s]!;
                if (!Number.isFinite(v)) continue;
                if (v < min) min = v;
                if (v > max) max = v;
                rmsSum += v * v;
                if (v <= -1 || v >= 1) {
                    clippedMin = Math.min(clippedMin, v);
                    clippedMax = Math.max(clippedMax, v);
                }
            }

            const count = end - start;
            mins[b] = Number.isFinite(min) ? min : 0;
            maxs[b] = Number.isFinite(max) ? max : 0;
            rmss[b] = count > 0 ? Math.sqrt(rmsSum / count) : 0;
            counts[b] = count;
            clippedMins[b] = clippedMin;
            clippedMaxs[b] = clippedMax;
        }

        const coarse: WaveformCacheLevel = {
            mins: coarseMins,
            maxs: coarseMaxs,
            rmss: coarseRmss,
            counts: coarseCounts,
            clippedMins: coarseClippedMins,
            clippedMaxs: coarseClippedMaxs,
        };

        for (let coarseBlock = 0; coarseBlock < coarseBlockCount; coarseBlock++) {
            const firstFineBlock = coarseBlock * (COARSE_BLOCK_SIZE / BLOCK_SIZE);
            const lastFineBlock = Math.min(firstFineBlock + COARSE_BLOCK_SIZE / BLOCK_SIZE, numBlocks);
            let min = Infinity;
            let max = -Infinity;
            let clippedMin = Infinity;
            let clippedMax = -Infinity;
            let rmsSum = 0;
            let count = 0;

            for (let fineBlock = firstFineBlock; fineBlock < lastFineBlock; fineBlock++) {
                min = Math.min(min, mins[fineBlock]!);
                max = Math.max(max, maxs[fineBlock]!);
                rmsSum += rmss[fineBlock]! ** 2 * counts[fineBlock]!;
                count += counts[fineBlock]!;
                clippedMin = Math.min(clippedMin, clippedMins[fineBlock]!);
                clippedMax = Math.max(clippedMax, clippedMaxs[fineBlock]!);
            }

            coarseMins[coarseBlock] = Number.isFinite(min) ? min : 0;
            coarseMaxs[coarseBlock] = Number.isFinite(max) ? max : 0;
            coarseRmss[coarseBlock] = count > 0 ? Math.sqrt(rmsSum / count) : 0;
            coarseCounts[coarseBlock] = count;
            coarseClippedMins[coarseBlock] = clippedMin;
            coarseClippedMaxs[coarseBlock] = clippedMax;
        }

        caches.push({ mins, maxs, rmss, counts, clippedMins, clippedMaxs, coarse });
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
        const startSample = Math.max(0, Math.ceil((i + state.scrollOffset) * samplesPerPixel - clipStartSamplePosition));
        const endSample = Math.min(totalSamples, Math.ceil((i + 1 + state.scrollOffset) * samplesPerPixel - clipStartSamplePosition));
        if (startSample >= endSample) continue;

        let min = Infinity;
        let max = -Infinity;
        let clippedMin = Infinity;
        let clippedMax = -Infinity;
        let rmsSum = 0;
        let count = 0;
        let sampleIdx = startSample;

        const addSample = (value: number) => {
            if (!Number.isFinite(value)) return;
            min = Math.min(min, value);
            max = Math.max(max, value);
            rmsSum += value * value;
            count++;
            if (value <= -1 || value >= 1) {
                clippedMin = Math.min(clippedMin, value);
                clippedMax = Math.max(clippedMax, value);
            }
        };

        while (sampleIdx < endSample) {
            const samplesLeft = endSample - sampleIdx;
            const useCoarse = samplesPerPixel >= COARSE_BLOCK_SIZE && sampleIdx % COARSE_BLOCK_SIZE === 0 && samplesLeft >= COARSE_BLOCK_SIZE;
            const useFine = samplesPerPixel >= BLOCK_SIZE && sampleIdx % BLOCK_SIZE === 0 && samplesLeft >= BLOCK_SIZE;

            if (useCoarse || useFine) {
                const blockSize = useCoarse ? COARSE_BLOCK_SIZE : BLOCK_SIZE;
                const level = useCoarse ? cache.coarse : cache;
                const block = Math.floor(sampleIdx / blockSize);
                min = Math.min(min, level.mins[block]!);
                max = Math.max(max, level.maxs[block]!);
                rmsSum += level.rmss[block]! ** 2 * level.counts[block]!;
                count += level.counts[block]!;
                clippedMin = Math.min(clippedMin, level.clippedMins[block]!);
                clippedMax = Math.max(clippedMax, level.clippedMaxs[block]!);
                sampleIdx += blockSize;
            } else {
                addSample(channelData[sampleIdx]!);
                sampleIdx++;
            }
        }

        if (count === 0) continue;

        const rms = Math.sqrt(rmsSum / count);
        const peakTop = yOffset + (1 - max) * amp;
        const peakHeight = Math.max(1, (max - min) * amp);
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

        if (state.showClipping && (Number.isFinite(clippedMin) || Number.isFinite(clippedMax))) {
            state.ctx.strokeStyle = '#dc2626';
            state.ctx.lineWidth = 2;
            state.ctx.beginPath();
            if (Number.isFinite(clippedMax)) {
                const y = Math.max(yOffset + 1, Math.min(yOffset + channelHeight - 1, yOffset + (1 - clippedMax) * amp));
                state.ctx.moveTo(i - 1, y);
                state.ctx.lineTo(i + 2, y);
            }
            if (Number.isFinite(clippedMin) && clippedMin !== clippedMax) {
                const y = Math.max(yOffset + 1, Math.min(yOffset + channelHeight - 1, yOffset + (1 - clippedMin) * amp));
                state.ctx.moveTo(i - 1, y);
                state.ctx.lineTo(i + 2, y);
            }
            state.ctx.stroke();
        }
    }
}
