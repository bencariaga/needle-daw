/**
 * macro.ts – zoomed-out waveform renderer (samplesPerPixel > 1)
 *
 * Performance strategy (Audacity WaveDataCache pattern):
 *   • On first draw after a buffer change, build a tile cache of
 *     { min, max, rms } for every block of 256 samples. O(N) once.
 *   • Subsequent draws at any zoom level read/aggregate directly from this cache
 *     if samplesPerPixel >= 256, or read from raw samples if samplesPerPixel < 256.
 *     This makes zoom and scroll completely instant since the cache is never rebuilt on zoom.
 */

import type { WaveformDrawParams } from '@/ts/main-page/track-waveform/renderer/shapes/micro';
import type { ChannelCache } from '@/ts/main-page/track-waveform/state';
import * as state from '@/ts/main-page/track-waveform/state';

const BLOCK_SIZE = 256;

/** Ensure waveformCache is valid for the current buffer. O(N) on miss (once per buffer load). */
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

        for (let b = 0; b < numBlocks; b++) {
            const start = b * BLOCK_SIZE;
            const end = Math.min(start + BLOCK_SIZE, channelData.length);

            let min = 1.0;
            let max = -1.0;
            let rmsSum = 0;

            for (let s = start; s < end; s++) {
                const v = channelData[s]!;
                if (v < min) min = v;
                if (v > max) max = v;
                rmsSum += v * v;
            }

            mins[b] = min;
            maxs[b] = max;
            rmss[b] = Math.sqrt(rmsSum / (end - start));
        }

        caches.push({ mins, maxs, rmss });
    }

    state.setWaveformCache(caches);
    state.setCacheDirty(false);
}

export function drawMacroDetailWaveform({ width, yOffset, channelHeight, amp, samplesPerPixel, totalSamples, displayPixel, channelIndex }: WaveformDrawParams) {
    if (!state.audioBuffer || !state.ctx) return;

    const barW = 2;
    const numChannels = Math.min(2, state.audioBuffer.numberOfChannels);

    // Build cache once per buffer change (O(N) once), then reuse across all zoom/scroll frames
    ensureCache(numChannels);

    const channelIdx = channelIndex;
    const cache = state.waveformCache?.[channelIdx];
    if (!cache) return;

    const clipStartSampleIdx = Math.floor(state.trackStartOffset * state.audioBuffer.sampleRate);
    const clipStartVirtualPx = clipStartSampleIdx / samplesPerPixel;

    const channelData = state.audioBuffer.getChannelData(channelIdx);
    const clippedPixels: number[] = [];

    for (let i = 0; i < width; i++) {
        const virtualPx = i + state.scrollOffset;
        const clipPx = virtualPx - clipStartVirtualPx;

        // Guard clause: skip pixels outside the audio clip
        if (clipPx < 0 || clipPx >= totalSamples / samplesPerPixel) continue;

        const startSample = Math.floor(virtualPx * samplesPerPixel);
        const endSample = Math.min(startSample + Math.ceil(samplesPerPixel), totalSamples);

        let min = 1.0;
        let max = -1.0;
        let rmsSum = 0;
        let count = 0;

        if (samplesPerPixel >= BLOCK_SIZE) {
            // Aggregate from pre-computed 256-sample block cache
            const startBlock = Math.floor(startSample / BLOCK_SIZE);
            const endBlock = Math.min(Math.ceil(endSample / BLOCK_SIZE), cache.mins.length);

            for (let b = startBlock; b < endBlock; b++) {
                const bMin = cache.mins[b]!;
                const bMax = cache.maxs[b]!;
                const bRms = cache.rmss[b]!;

                if (bMin < min) min = bMin;
                if (bMax > max) max = bMax;
                rmsSum += bRms * bRms;
                count++;
            }
        } else {
            // Read directly from raw channelData since range is very small (< 256 samples)
            for (let s = startSample; s < endSample; s++) {
                const v = channelData[s]!;
                if (v < min) min = v;
                if (v > max) max = v;
                rmsSum += v * v;
                count++;
            }
        }

        const rms = count > 0 ? Math.sqrt(rmsSum / count) : 0;
        const isPlayed = i < displayPixel;

        const peakTop = yOffset + (1 + min) * amp;
        const peakH = Math.max(1, (max - min) * amp);
        const rmsTop = yOffset + (1 - rms) * amp;
        const rmsH = rms * 2 * amp;

        const modes = [
            { key: 'peak', color: isPlayed ? '#323269' : '#6464d2', top: peakTop, h: peakH },
            { key: 'rms', color: isPlayed ? 'rgba(80,80,150,0.5)' : 'rgba(155,168,245,0.6)', top: rmsTop, h: rmsH },
        ] as const;

        for (const mode of modes) {
            if (state.waveformMode !== 'both' && state.waveformMode !== mode.key) continue;
            state.ctx.fillStyle = mode.color;
            state.ctx.fillRect(i, mode.top, barW, mode.h);
        }

        // Audacity-style clipping detection: signal >= +1.0 or <= -1.0
        if (state.showClipping && (max >= 0.999 || min <= -0.999)) {
            clippedPixels.push(i);
        }
    }

    // Draw clipping indicators as red vertical lines across channel height
    if (clippedPixels.length > 0) {
        state.ctx.fillStyle = '#ef4444';
        for (const px of clippedPixels) {
            state.ctx.fillRect(px, yOffset, 1, channelHeight);
        }
    }
}
