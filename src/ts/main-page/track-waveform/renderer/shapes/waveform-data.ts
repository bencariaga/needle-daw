export const WAVEFORM_FINE_BLOCK_SIZE = 512;
export const WAVEFORM_COARSE_BLOCK_SIZE = 65536;

export interface WaveformCacheLevel {
    mins: Float32Array;
    maxs: Float32Array;
    rmss: Float32Array;
    counts: Uint32Array;
    clippedMins: Float32Array;
    clippedMaxs: Float32Array;
}

export interface ChannelCache extends WaveformCacheLevel {
    coarse: WaveformCacheLevel;
}

export interface CachedWaveformChunk {
    samples: Float32Array;
    cache: ChannelCache;
}

export interface ChannelWaveformCache {
    sourceSamples: Float32Array;
    chunks: Map<number, CachedWaveformChunk>;
}

export interface WaveformSummary {
    min: number;
    max: number;
    rms: number;
    count: number;
    clippedMin: number;
    clippedMax: number;
}

export function createChannelWaveformCache(samples: Float32Array): ChannelWaveformCache {
    return { sourceSamples: samples, chunks: new Map() };
}

function createCacheLevel(blockCount: number): WaveformCacheLevel {
    return {
        mins: new Float32Array(blockCount),
        maxs: new Float32Array(blockCount),
        rmss: new Float32Array(blockCount),
        counts: new Uint32Array(blockCount),
        clippedMins: new Float32Array(blockCount),
        clippedMaxs: new Float32Array(blockCount),
    };
}

function setBlockSummary(level: WaveformCacheLevel, block: number, summary: WaveformSummary): void {
    level.mins[block] = summary.count > 0 ? summary.min : 0;
    level.maxs[block] = summary.count > 0 ? summary.max : 0;
    level.rmss[block] = summary.rms;
    level.counts[block] = summary.count;
    level.clippedMins[block] = summary.clippedMin;
    level.clippedMaxs[block] = summary.clippedMax;
}

function summarizeRawSamples(samples: Float32Array, start: number, end: number): WaveformSummary {
    let min = Infinity;
    let max = -Infinity;
    let clippedMin = Infinity;
    let clippedMax = -Infinity;
    let squareSum = 0;
    let count = 0;

    for (let index = start; index < end; index++) {
        const value = samples[index]!;
        if (!Number.isFinite(value)) continue;
        min = Math.min(min, value);
        max = Math.max(max, value);
        squareSum += value * value;
        count++;
        if (value <= -1 || value >= 1) {
            clippedMin = Math.min(clippedMin, value);
            clippedMax = Math.max(clippedMax, value);
        }
    }

    return {
        min: count > 0 ? min : 0,
        max: count > 0 ? max : 0,
        rms: count > 0 ? Math.sqrt(squareSum / count) : 0,
        count,
        clippedMin,
        clippedMax,
    };
}

export function buildChannelCache(samples: Float32Array): ChannelCache {
    const fineBlockCount = Math.ceil(samples.length / WAVEFORM_FINE_BLOCK_SIZE);
    const fine = createCacheLevel(fineBlockCount);

    for (let block = 0; block < fineBlockCount; block++) {
        const start = block * WAVEFORM_FINE_BLOCK_SIZE;
        const end = Math.min(start + WAVEFORM_FINE_BLOCK_SIZE, samples.length);
        setBlockSummary(fine, block, summarizeRawSamples(samples, start, end));
    }

    const coarseBlockCount = Math.ceil(samples.length / WAVEFORM_COARSE_BLOCK_SIZE);
    const coarse = createCacheLevel(coarseBlockCount);

    for (let block = 0; block < coarseBlockCount; block++) {
        const start = block * WAVEFORM_COARSE_BLOCK_SIZE;
        const end = Math.min(start + WAVEFORM_COARSE_BLOCK_SIZE, samples.length);
        const firstFineBlock = Math.floor(start / WAVEFORM_FINE_BLOCK_SIZE);
        const endFineBlock = Math.ceil(end / WAVEFORM_FINE_BLOCK_SIZE);
        let min = Infinity;
        let max = -Infinity;
        let clippedMin = Infinity;
        let clippedMax = -Infinity;
        let squareSum = 0;
        let count = 0;

        for (let fineBlock = firstFineBlock; fineBlock < endFineBlock; fineBlock++) {
            const blockStart = fineBlock * WAVEFORM_FINE_BLOCK_SIZE;
            const blockEnd = Math.min(blockStart + WAVEFORM_FINE_BLOCK_SIZE, samples.length);
            const validStart = Math.max(start, blockStart);
            const validEnd = Math.min(end, blockEnd);

            if (validStart !== blockStart || validEnd !== blockEnd) {
                const partial = summarizeRawSamples(samples, validStart, validEnd);
                if (partial.count > 0) {
                    min = Math.min(min, partial.min);
                    max = Math.max(max, partial.max);
                    squareSum += partial.rms ** 2 * partial.count;
                    count += partial.count;
                    clippedMin = Math.min(clippedMin, partial.clippedMin);
                    clippedMax = Math.max(clippedMax, partial.clippedMax);
                }
                continue;
            }

            const fineCount = fine.counts[fineBlock]!;
            if (fineCount === 0) continue;
            min = Math.min(min, fine.mins[fineBlock]!);
            max = Math.max(max, fine.maxs[fineBlock]!);
            squareSum += fine.rmss[fineBlock]! ** 2 * fineCount;
            count += fineCount;
            clippedMin = Math.min(clippedMin, fine.clippedMins[fineBlock]!);
            clippedMax = Math.max(clippedMax, fine.clippedMaxs[fineBlock]!);
        }

        setBlockSummary(coarse, block, {
            min,
            max,
            rms: count > 0 ? Math.sqrt(squareSum / count) : 0,
            count,
            clippedMin,
            clippedMax,
        });
    }

    return { ...fine, coarse };
}

export function ensureWaveformRangeCached(
    samples: Float32Array,
    cache: ChannelWaveformCache,
    start: number,
    end: number,
): number {
    if (cache.sourceSamples !== samples) {
        cache.sourceSamples = samples;
        cache.chunks.clear();
    }

    if (!Number.isFinite(start) || !Number.isFinite(end) || samples.length === 0) return 0;

    const sampleStart = Math.max(0, Math.min(samples.length, Math.ceil(start)));
    const sampleEnd = Math.max(sampleStart, Math.min(samples.length, Math.ceil(end)));
    let sampleIndex = sampleStart;
    let newlyCachedSamples = 0;

    while (sampleIndex < sampleEnd) {
        const chunkIndex = Math.floor(sampleIndex / WAVEFORM_COARSE_BLOCK_SIZE);
        const chunkStart = chunkIndex * WAVEFORM_COARSE_BLOCK_SIZE;
        const chunkEnd = Math.min(chunkStart + WAVEFORM_COARSE_BLOCK_SIZE, samples.length);

        if (!cache.chunks.has(chunkIndex)) {
            const chunkSamples = samples.subarray(chunkStart, chunkEnd);
            cache.chunks.set(chunkIndex, {
                samples: chunkSamples,
                cache: buildChannelCache(chunkSamples),
            });
            newlyCachedSamples += chunkSamples.length;
        }

        sampleIndex = Math.min(sampleEnd, chunkEnd);
    }

    return newlyCachedSamples;
}

export function summarizeCachedWaveformRange(
    samples: Float32Array,
    cache: ChannelWaveformCache,
    start: number,
    end: number,
    samplesPerPixel: number,
): WaveformSummary {
    const sampleStart = Math.max(0, Math.min(samples.length, Math.ceil(start)));
    const sampleEnd = Math.max(sampleStart, Math.min(samples.length, Math.ceil(end)));
    if (samplesPerPixel < WAVEFORM_FINE_BLOCK_SIZE) {
        return summarizeRawSamples(samples, sampleStart, sampleEnd);
    }

    ensureWaveformRangeCached(samples, cache, sampleStart, sampleEnd);

    let min = Infinity;
    let max = -Infinity;
    let clippedMin = Infinity;
    let clippedMax = -Infinity;
    let squareSum = 0;
    let count = 0;
    let sampleIndex = sampleStart;

    while (sampleIndex < sampleEnd) {
        const chunkIndex = Math.floor(sampleIndex / WAVEFORM_COARSE_BLOCK_SIZE);
        const chunkStart = chunkIndex * WAVEFORM_COARSE_BLOCK_SIZE;
        const chunk = cache.chunks.get(chunkIndex);
        if (!chunk) throw new Error(`Waveform cache chunk ${chunkIndex} was not initialized`);

        const chunkEnd = Math.min(sampleEnd, chunkStart + chunk.samples.length);
        const summary = summarizeWaveformRange(
            chunk.samples,
            chunk.cache,
            sampleIndex - chunkStart,
            chunkEnd - chunkStart,
            samplesPerPixel,
        );

        if (summary.count > 0) {
            min = Math.min(min, summary.min);
            max = Math.max(max, summary.max);
            squareSum += summary.rms ** 2 * summary.count;
            count += summary.count;
            clippedMin = Math.min(clippedMin, summary.clippedMin);
            clippedMax = Math.max(clippedMax, summary.clippedMax);
        }

        sampleIndex = chunkEnd;
    }

    return {
        min: count > 0 ? min : 0,
        max: count > 0 ? max : 0,
        rms: count > 0 ? Math.sqrt(squareSum / count) : 0,
        count,
        clippedMin,
        clippedMax,
    };
}

export function getPixelSampleRange(
    pixel: number,
    scrollOffset: number,
    samplesPerPixel: number,
    clipStartSamplePosition: number,
    totalSamples: number,
): { start: number; end: number } {
    if (
        !Number.isFinite(pixel) ||
        !Number.isFinite(scrollOffset) ||
        !Number.isFinite(samplesPerPixel) ||
        !Number.isFinite(clipStartSamplePosition) ||
        samplesPerPixel <= 0 ||
        totalSamples <= 0
    ) {
        return { start: 0, end: 0 };
    }

    const start = Math.max(0, Math.ceil((pixel + scrollOffset) * samplesPerPixel - clipStartSamplePosition));
    const end = Math.min(totalSamples, Math.ceil((pixel + 1 + scrollOffset) * samplesPerPixel - clipStartSamplePosition));
    return { start: Math.min(start, totalSamples), end: Math.max(Math.min(end, totalSamples), Math.min(start, totalSamples)) };
}

export function summarizeWaveformRange(samples: Float32Array, cache: ChannelCache, start: number, end: number, samplesPerPixel: number): WaveformSummary {
    const sampleStart = Math.max(0, Math.min(samples.length, Math.ceil(start)));
    const sampleEnd = Math.max(sampleStart, Math.min(samples.length, Math.ceil(end)));
    let min = Infinity;
    let max = -Infinity;
    let clippedMin = Infinity;
    let clippedMax = -Infinity;
    let squareSum = 0;
    let count = 0;
    let sampleIndex = sampleStart;
    const useFineBlocks = samplesPerPixel >= WAVEFORM_FINE_BLOCK_SIZE;
    const useCoarseBlocks = samplesPerPixel >= WAVEFORM_COARSE_BLOCK_SIZE;

    while (sampleIndex < sampleEnd) {
        const samplesLeft = sampleEnd - sampleIndex;
        const useCoarse =
            useCoarseBlocks &&
            sampleIndex % WAVEFORM_COARSE_BLOCK_SIZE === 0 &&
            samplesLeft >= WAVEFORM_COARSE_BLOCK_SIZE;
        const useFine =
            useFineBlocks &&
            sampleIndex % WAVEFORM_FINE_BLOCK_SIZE === 0 &&
            samplesLeft >= WAVEFORM_FINE_BLOCK_SIZE;

        if (!useCoarse && !useFine) {
            const rawEnd = useFineBlocks
                ? Math.min(sampleEnd, sampleIndex + WAVEFORM_FINE_BLOCK_SIZE - (sampleIndex % WAVEFORM_FINE_BLOCK_SIZE))
                : sampleEnd;
            for (; sampleIndex < rawEnd; sampleIndex++) {
                const value = samples[sampleIndex]!;
                if (Number.isFinite(value)) {
                    min = Math.min(min, value);
                    max = Math.max(max, value);
                    squareSum += value * value;
                    count++;
                    if (value <= -1 || value >= 1) {
                        clippedMin = Math.min(clippedMin, value);
                        clippedMax = Math.max(clippedMax, value);
                    }
                }
            }
            continue;
        }

        const blockSize = useCoarse ? WAVEFORM_COARSE_BLOCK_SIZE : WAVEFORM_FINE_BLOCK_SIZE;
        const level = useCoarse ? cache.coarse : cache;
        const block = Math.floor(sampleIndex / blockSize);
        const blockCount = level.counts[block]!;
        if (blockCount > 0) {
            min = Math.min(min, level.mins[block]!);
            max = Math.max(max, level.maxs[block]!);
            squareSum += level.rmss[block]! ** 2 * blockCount;
            count += blockCount;
            clippedMin = Math.min(clippedMin, level.clippedMins[block]!);
            clippedMax = Math.max(clippedMax, level.clippedMaxs[block]!);
        }
        sampleIndex += blockSize;
    }

    return {
        min: count > 0 ? min : 0,
        max: count > 0 ? max : 0,
        rms: count > 0 ? Math.sqrt(squareSum / count) : 0,
        count,
        clippedMin,
        clippedMax,
    };
}

export function sampleToCanvasY(value: number, baselineY: number, amplitude: number, yOffset: number, channelHeight: number): number {
    const top = yOffset;
    const bottom = yOffset + channelHeight;
    return Math.max(top, Math.min(bottom, baselineY - value * amplitude));
}
