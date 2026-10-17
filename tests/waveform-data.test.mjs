import assert from 'node:assert/strict';
import test from 'node:test';
import {
    buildChannelCache,
    getPixelSampleRange,
    sampleToCanvasY,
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

test('sample-to-canvas mapping bounds over-range values to the channel', () => {
    assert.equal(sampleToCanvasY(0, 50, 40, 10, 80), 50);
    assert.equal(sampleToCanvasY(1.5, 50, 40, 10, 80), 10);
    assert.equal(sampleToCanvasY(-1.5, 50, 40, 10, 80), 90);
});
