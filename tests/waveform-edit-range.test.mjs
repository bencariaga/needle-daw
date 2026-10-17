import assert from 'node:assert/strict';
import test from 'node:test';
import {
    removeSampleRange,
    sampleIndexToTimelineTime,
    sliceSampleRange,
    timelineSelectionToSampleRange,
    timelineTimeToSampleIndex,
} from '../src/ts/main-page/track-waveform/audio/edit-range.ts';

test('zero-offset edit ranges preserve existing buffer-relative selection behavior', () => {
    const samples = new Float32Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const range = timelineSelectionToSampleRange(0.5, 1.25, 0, 4, samples.length);

    assert.deepEqual(range, [2, 5]);
    assert.deepEqual(Array.from(removeSampleRange(samples, ...range)), [10, 11, 15, 16, 17]);
});

test('fractional clip offsets map timeline selection to the intended buffer samples', () => {
    const samples = new Float32Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const range = timelineSelectionToSampleRange(1.625, 2, 1.375, 4, samples.length);

    assert.deepEqual(range, [1, 3]);
    assert.deepEqual(Array.from(removeSampleRange(samples, ...range)), [10, 13, 14, 15, 16, 17]);
});

test('offset selections are intersected with clip bounds, including reversed and edge ranges', () => {
    const sampleCount = 8;
    assert.deepEqual(timelineSelectionToSampleRange(2, 1.625, 1.375, 4, sampleCount), [1, 3]);
    assert.deepEqual(timelineSelectionToSampleRange(1, 1.625, 1.375, 4, sampleCount), [0, 1]);
    assert.deepEqual(timelineSelectionToSampleRange(3, 4, 1.375, 4, sampleCount), [7, 8]);
    assert.equal(timelineSelectionToSampleRange(0, 1, 1.375, 4, sampleCount), null);
    assert.equal(timelineSelectionToSampleRange(4, 5, 1.375, 4, sampleCount), null);
});

test('buffer-relative edit positions convert back to the correct timeline times', () => {
    assert.equal(timelineTimeToSampleIndex(1.625, 1.375, 4, 8), 1);
    assert.equal(timelineTimeToSampleIndex(1, 1.375, 4, 8), 0);
    assert.equal(timelineTimeToSampleIndex(4, 1.375, 4, 8), 8);
    assert.equal(sampleIndexToTimelineTime(1, 1.375, 4), 1.625);
    assert.equal(sampleIndexToTimelineTime(3, 1.375, 4), 2.125);
});

test('trim output contains exactly the selected samples', () => {
    const samples = new Float32Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const range = timelineSelectionToSampleRange(1.625, 2, 1.375, 4, samples.length);

    assert.deepEqual(Array.from(sliceSampleRange(samples, ...range)), [11, 12]);
    assert.equal(sampleIndexToTimelineTime(range[0], 1.375, 4), 1.625);
});
