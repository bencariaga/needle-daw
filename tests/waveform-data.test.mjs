import assert from 'node:assert/strict';
import test from 'node:test';
import {
    buildChannelCache,
    createChannelWaveformCache,
    ensureWaveformRangeCached,
    getPixelSampleRange,
    sampleToCanvasY,
    summarizeCachedWaveformRange,
    summarizeWaveformRange,
    WAVEFORM_COARSE_BLOCK_SIZE,
    WAVEFORM_FINE_BLOCK_SIZE,
} from '../src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts';

function summarizeRaw(samples, start, end) {
    let min = Infinity;
    let max = -Infinity;
    let clippedMin = Infinity;
    let clippedMax = -Infinity;
    let squareSum = 0;
    let count = 0;

    for (let index = start; index < end; index++) {
        const value = samples[index];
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
        min: count ? min : 0,
        max: count ? max : 0,
        rms: count ? Math.sqrt(squareSum / count) : 0,
        count,
        clippedMin,
        clippedMax,
    };
}

function assertSummaryMatches(samples, cache, start, end, samplesPerPixel) {
    const actual = summarizeWaveformRange(samples, cache, start, end, samplesPerPixel);
    const expected = summarizeRaw(samples, start, end);
    assertSummaryValuesMatch(actual, expected);
}

function assertSummaryValuesMatch(actual, expected) {
    assert.equal(actual.min, expected.min);
    assert.equal(actual.max, expected.max);
    assert.ok(Math.abs(actual.rms - expected.rms) < 1e-6);
    assert.equal(actual.count, expected.count);
    assert.equal(actual.clippedMin, expected.clippedMin);
    assert.equal(actual.clippedMax, expected.clippedMax);
}

test('silence and near-silence preserve their actual amplitude summaries', () => {
    const silence = new Float32Array(WAVEFORM_FINE_BLOCK_SIZE + 7);
    const silenceCache = buildChannelCache(silence);
    assert.deepEqual(summarizeWaveformRange(silence, silenceCache, 0, silence.length, 5000), {
        min: 0,
        max: 0,
        rms: 0,
        count: silence.length,
        clippedMin: Infinity,
        clippedMax: -Infinity,
    });

    const quiet = new Float32Array([0, 1e-7, -2e-7, 0, 0]);
    const quietCache = buildChannelCache(quiet);
    assertSummaryMatches(quiet, quietCache, 0, quiet.length, quiet.length);
    assert.equal(summarizeWaveformRange(quiet, quietCache, 0, quiet.length, quiet.length).min, quiet[2]);
    assert.equal(summarizeWaveformRange(quiet, quietCache, 0, quiet.length, quiet.length).max, quiet[1]);
});

test('cache summaries retain full-scale and over-range samples as distinct values', () => {
    const fullScale = new Float32Array([-1, 1]);
    const fullScaleSummary = summarizeWaveformRange(fullScale, buildChannelCache(fullScale), 0, fullScale.length, fullScale.length);
    assert.equal(fullScaleSummary.clippedMin, -1);
    assert.equal(fullScaleSummary.clippedMax, 1);

    const samples = new Float32Array([0, 1, -1, 0.25, 1.25, -1.5]);
    const cache = buildChannelCache(samples);
    const summary = summarizeWaveformRange(samples, cache, 0, samples.length, samples.length);

    assert.equal(summary.min, -1.5);
    assert.equal(summary.max, 1.25);
    assert.equal(summary.clippedMin, -1.5);
    assert.equal(summary.clippedMax, 1.25);
    assertSummaryMatches(samples, cache, 0, samples.length, samples.length);
});

test('pixel sample ranges preserve fractional clip and scroll offsets', () => {
    assert.deepEqual(getPixelSampleRange(0, 0, 1.5, 0.25, 10), { start: 0, end: 2 });
    assert.deepEqual(getPixelSampleRange(1, 0, 1.5, 0.25, 10), { start: 2, end: 3 });
    assert.deepEqual(getPixelSampleRange(3, 0.25, 2.5, 1.25, 20), { start: 7, end: 10 });
    assert.deepEqual(getPixelSampleRange(0, 0, 4, 9, 8), { start: 0, end: 0 });
});

test('fine, coarse, partial, and final cache blocks match raw-sample aggregation', () => {
    const length = WAVEFORM_COARSE_BLOCK_SIZE * 2 + WAVEFORM_FINE_BLOCK_SIZE + 23;
    const samples = new Float32Array(length);
    for (let index = 0; index < samples.length; index++) {
        samples[index] = ((index % 31) - 15) / 15;
    }
    samples[WAVEFORM_FINE_BLOCK_SIZE - 1] = -1.5;
    samples[WAVEFORM_FINE_BLOCK_SIZE] = 1.25;
    samples[WAVEFORM_COARSE_BLOCK_SIZE - 1] = -1;
    samples[WAVEFORM_COARSE_BLOCK_SIZE] = 1;
    samples[samples.length - 1] = -1.25;

    const cache = buildChannelCache(samples);
    const ranges = [
        [0, WAVEFORM_FINE_BLOCK_SIZE, WAVEFORM_FINE_BLOCK_SIZE],
        [WAVEFORM_FINE_BLOCK_SIZE - 3, WAVEFORM_FINE_BLOCK_SIZE + 9, 5000],
        [WAVEFORM_COARSE_BLOCK_SIZE, WAVEFORM_COARSE_BLOCK_SIZE * 2, WAVEFORM_COARSE_BLOCK_SIZE],
        [WAVEFORM_COARSE_BLOCK_SIZE - 7, WAVEFORM_COARSE_BLOCK_SIZE + 11, WAVEFORM_COARSE_BLOCK_SIZE],
        [WAVEFORM_COARSE_BLOCK_SIZE * 2, samples.length, WAVEFORM_COARSE_BLOCK_SIZE],
        [17, samples.length - 5, WAVEFORM_COARSE_BLOCK_SIZE * 2],
    ];

    for (const [start, end, samplesPerPixel] of ranges) {
        assertSummaryMatches(samples, cache, start, end, samplesPerPixel);
    }
});

test('partial raw edges skip non-finite samples around cached fine blocks', () => {
    const samples = new Float32Array(WAVEFORM_FINE_BLOCK_SIZE * 2 + 2);
    for (let index = 0; index < samples.length; index++) {
        samples[index] = ((index % 17) - 8) / 8;
    }
    samples[1] = Number.NaN;
    samples[2] = Number.POSITIVE_INFINITY;
    samples[3] = Number.NEGATIVE_INFINITY;
    samples[510] = 1.25;
    samples[511] = -1.5;
    samples[1024] = Number.NaN;
    samples[1025] = -1;

    const cache = buildChannelCache(samples);
    assertSummaryMatches(samples, cache, 0, WAVEFORM_FINE_BLOCK_SIZE, WAVEFORM_FINE_BLOCK_SIZE);
    assertSummaryMatches(samples, cache, WAVEFORM_FINE_BLOCK_SIZE, WAVEFORM_FINE_BLOCK_SIZE * 2, WAVEFORM_FINE_BLOCK_SIZE);
    assertSummaryMatches(samples, cache, 1, samples.length, WAVEFORM_FINE_BLOCK_SIZE);
});

test('lazy waveform chunks build only requested ranges and reuse overlapping chunks', () => {
    const length = WAVEFORM_COARSE_BLOCK_SIZE * 2 + 23;
    const samples = new Float32Array(length);
    for (let index = 0; index < samples.length; index++) {
        samples[index] = ((index % 19) - 9) / 9;
    }
    samples[WAVEFORM_COARSE_BLOCK_SIZE - 2] = -1.5;
    samples[WAVEFORM_COARSE_BLOCK_SIZE + 2] = 1.25;
    samples[samples.length - 1] = -1.75;

    const cache = createChannelWaveformCache(samples);
    assert.equal(cache.chunks.size, 0);
    assert.equal(ensureWaveformRangeCached(samples, cache, 10, 20), WAVEFORM_COARSE_BLOCK_SIZE);
    assert.deepEqual([...cache.chunks.keys()], [0]);
    assert.equal(ensureWaveformRangeCached(samples, cache, 20, 30), 0);

    const crossingSummary = summarizeCachedWaveformRange(
        samples,
        cache,
        WAVEFORM_COARSE_BLOCK_SIZE - WAVEFORM_FINE_BLOCK_SIZE,
        WAVEFORM_COARSE_BLOCK_SIZE + WAVEFORM_FINE_BLOCK_SIZE,
        WAVEFORM_COARSE_BLOCK_SIZE,
    );
    const crossingExpected = summarizeRaw(
        samples,
        WAVEFORM_COARSE_BLOCK_SIZE - WAVEFORM_FINE_BLOCK_SIZE,
        WAVEFORM_COARSE_BLOCK_SIZE + WAVEFORM_FINE_BLOCK_SIZE,
    );
    assertSummaryValuesMatch(crossingSummary, crossingExpected);
    assert.deepEqual([...cache.chunks.keys()], [0, 1]);

    const finalSummary = summarizeCachedWaveformRange(
        samples,
        cache,
        WAVEFORM_COARSE_BLOCK_SIZE * 2,
        samples.length,
        WAVEFORM_COARSE_BLOCK_SIZE,
    );
    assertSummaryValuesMatch(finalSummary, summarizeRaw(samples, WAVEFORM_COARSE_BLOCK_SIZE * 2, samples.length));
    assert.equal(cache.chunks.get(2).samples.length, 23);
    assert.deepEqual([...cache.chunks.keys()], [0, 1, 2]);
});

test('lazy waveform summaries match raw data for clipped, empty, and sub-summary ranges', () => {
    const samples = new Float32Array([0.25, -0.5, 1.25, -1.5, 0]);
    const cache = createChannelWaveformCache(samples);

    assert.deepEqual(
        summarizeCachedWaveformRange(samples, cache, -3, 5, 1),
        summarizeRaw(samples, 0, samples.length),
    );
    assert.equal(cache.chunks.size, 0);
    assert.deepEqual(
        summarizeCachedWaveformRange(samples, cache, 2, 4, WAVEFORM_FINE_BLOCK_SIZE),
        summarizeRaw(samples, 2, 4),
    );
    assert.equal(cache.chunks.size, 1);
    assert.deepEqual(
        summarizeCachedWaveformRange(samples, cache, 3, 3, WAVEFORM_FINE_BLOCK_SIZE),
        { min: 0, max: 0, rms: 0, count: 0, clippedMin: Infinity, clippedMax: -Infinity },
    );
    assert.equal(ensureWaveformRangeCached(samples, cache, 100, 200), 0);
});

test('lazy waveform cache drops summaries when its channel sample source changes', () => {
    const firstSamples = new Float32Array(WAVEFORM_COARSE_BLOCK_SIZE + 5).fill(0.25);
    const secondSamples = new Float32Array(firstSamples.length).fill(-0.75);
    const cache = createChannelWaveformCache(firstSamples);
    summarizeCachedWaveformRange(firstSamples, cache, 0, WAVEFORM_FINE_BLOCK_SIZE, WAVEFORM_FINE_BLOCK_SIZE);
    assert.deepEqual([...cache.chunks.keys()], [0]);

    const summary = summarizeCachedWaveformRange(
        secondSamples,
        cache,
        0,
        WAVEFORM_FINE_BLOCK_SIZE,
        WAVEFORM_FINE_BLOCK_SIZE,
    );
    assert.equal(summary.min, -0.75);
    assert.equal(summary.max, -0.75);
    assert.equal(summary.rms, 0.75);
    assert.equal(cache.sourceSamples, secondSamples);
    assert.deepEqual([...cache.chunks.keys()], [0]);
});

test('sample-to-canvas mapping bounds over-range values to the channel', () => {
    assert.equal(sampleToCanvasY(0, 50, 40, 10, 80), 50);
    assert.equal(sampleToCanvasY(1.5, 50, 40, 10, 80), 10);
    assert.equal(sampleToCanvasY(-1.5, 50, 40, 10, 80), 90);
});
