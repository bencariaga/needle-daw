export const WAVEFORM_FINE_BLOCK_SIZE = 4096;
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

export interface WaveformSummary {
    min: number;
    max: number;
    rms: number;
    count: number;
    clippedMin: number;
    clippedMax: number;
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

    const addRawSample = (value: number) => {
        if (!Number.isFinite(value)) return;
        min = Math.min(min, value);
        max = Math.max(max, value);
        squareSum += value * value;
        count++;
        if (value <= -1 || value >= 1) {
            clippedMin = Math.min(clippedMin, value);
            clippedMax = Math.max(clippedMax, value);
        }
    };

    while (sampleIndex < sampleEnd) {
        const samplesLeft = sampleEnd - sampleIndex;
        const useCoarse =
            samplesPerPixel >= WAVEFORM_COARSE_BLOCK_SIZE &&
            sampleIndex % WAVEFORM_COARSE_BLOCK_SIZE === 0 &&
            samplesLeft >= WAVEFORM_COARSE_BLOCK_SIZE;
        const useFine =
            samplesPerPixel >= WAVEFORM_FINE_BLOCK_SIZE &&
            sampleIndex % WAVEFORM_FINE_BLOCK_SIZE === 0 &&
            samplesLeft >= WAVEFORM_FINE_BLOCK_SIZE;

        if (!useCoarse && !useFine) {
            addRawSample(samples[sampleIndex]!);
            sampleIndex++;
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
