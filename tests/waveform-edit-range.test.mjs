import assert from 'node:assert/strict';
import test from 'node:test';
import {
    removeSampleRange,
    sampleIndexToTimelineTime,
    sliceSampleRange,
    timelineSelectionToSampleRange,
    timelineTimeToSampleIndex,
} from '../src/ts/main-page/track-waveform/audio/edit-range.ts';
import {
    clampClipStartOffset,
    clampTimelineScrollOffset,
    getSafeTimelinePixelLimit,
    getMaxScrollForTimelineEnd,
    pixelToClipTime,
    pixelToTime,
} from '../src/ts/main-page/track-waveform/core/helpers/timeline.ts';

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

test('the rightmost scrolled pixel reaches the final sample of an offset clip', () => {
    const sampleRate = 4;
    const samples = new Float32Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const duration = samples.length / sampleRate;
    const clipStart = 1.375;
    const clipEnd = clipStart + duration;
    const width = 800;
    const zoom = 2;
    const virtualWidth = width * zoom;
    const maxScroll = getMaxScrollForTimelineEnd(width, zoom, duration, clipEnd);
    const rightEdgeTime = pixelToClipTime(width, duration, virtualWidth, maxScroll, clipStart);
    const lastSampleRange = timelineSelectionToSampleRange(
        clipEnd - 1 / sampleRate,
        rightEdgeTime,
        clipStart,
        sampleRate,
        samples.length,
    );

    assert.equal(rightEdgeTime, clipEnd);
    assert.deepEqual(lastSampleRange, [samples.length - 1, samples.length]);
    assert.deepEqual(
        Array.from(removeSampleRange(samples, ...lastSampleRange)),
        [10, 11, 12, 13, 14, 15, 16],
    );
    assert.equal(getMaxScrollForTimelineEnd(width, zoom, duration, duration), (zoom - 1) * width);
    assert.equal(pixelToTime(width, duration, virtualWidth, maxScroll), clipEnd);
});

test('offset clip selection covers first, middle, partial, and out-of-bounds sample ranges', () => {
    const samples = new Float32Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const sampleRate = 4;
    const clipStart = 1.375;
    const clipEnd = clipStart + samples.length / sampleRate;

    assert.deepEqual(timelineSelectionToSampleRange(clipStart, clipStart + 1 / sampleRate, clipStart, sampleRate, samples.length), [0, 1]);
    assert.deepEqual(timelineSelectionToSampleRange(1.625, 2, clipStart, sampleRate, samples.length), [1, 3]);
    assert.deepEqual(timelineSelectionToSampleRange(clipEnd - 1 / sampleRate, clipEnd, clipStart, sampleRate, samples.length), [7, 8]);
    assert.deepEqual(timelineSelectionToSampleRange(clipEnd - 1 / sampleRate, clipEnd + 0.5, clipStart, sampleRate, samples.length), [7, 8]);
    assert.deepEqual(timelineSelectionToSampleRange(clipStart - 0.5, clipStart + 1 / sampleRate, clipStart, sampleRate, samples.length), [0, 1]);
    assert.equal(timelineSelectionToSampleRange(clipStart - 1, clipStart - 0.1, clipStart, sampleRate, samples.length), null);
    assert.equal(timelineSelectionToSampleRange(clipEnd + 0.1, clipEnd + 1, clipStart, sampleRate, samples.length), null);

    assert.equal(pixelToClipTime(0, samples.length / sampleRate, 100, 0, clipStart), clipStart);
    const duration = samples.length / sampleRate;
    const maxScroll = getMaxScrollForTimelineEnd(100, 1, duration, clipEnd);
    assert.equal(pixelToClipTime(100, duration, 100, maxScroll, clipStart), clipEnd);
    assert.equal(pixelToClipTime(200, duration, 100, maxScroll, clipStart), clipEnd);
});

test('timeline scrolling can reach empty space and negative time within safe sample coordinates', () => {
    const width = 800;
    const zoom = 4;
    const samples = 8000;
    const limit = getSafeTimelinePixelLimit(width, zoom, samples);
    const maxScroll = clampTimelineScrollOffset(Number.MAX_VALUE, width, zoom, samples);
    const minScroll = clampTimelineScrollOffset(-Number.MAX_VALUE, width, zoom, samples);

    assert.equal(maxScroll, limit);
    assert.equal(minScroll, -limit);
    assert.ok(maxScroll > (zoom - 1) * width);
    assert.equal(clampTimelineScrollOffset(0, width, zoom, samples), 0);
});

test('clip positions are bounded by safe render coordinates while allowing either timeline direction', () => {
    const width = 800;
    const zoom = 4;
    const duration = 1;
    const sampleCount = 8000;
    const virtualWidth = width * zoom;
    const limit = getSafeTimelinePixelLimit(width, zoom, sampleCount);
    const maxOffset = ((limit - virtualWidth) / virtualWidth) * duration;

    assert.equal(clampClipStartOffset(-Number.MAX_VALUE, duration, width, zoom, sampleCount), -maxOffset);
    assert.equal(clampClipStartOffset(Number.MAX_VALUE, duration, width, zoom, sampleCount), maxOffset);
    assert.equal(clampClipStartOffset(-2, duration, width, zoom, sampleCount), -2);
});

test('fractional clip offsets preserve exact sample endpoints at 44.1 kHz', () => {
    const sampleRate = 44100;
    const clipStart = 0.123456;
    const sampleCount = 4;
    const firstSampleTime = sampleIndexToTimelineTime(1, clipStart, sampleRate);
    const thirdSampleTime = sampleIndexToTimelineTime(3, clipStart, sampleRate);
    const clipEnd = sampleIndexToTimelineTime(sampleCount, clipStart, sampleRate);

    assert.deepEqual(
        timelineSelectionToSampleRange(firstSampleTime, thirdSampleTime, clipStart, sampleRate, sampleCount),
        [1, 3],
    );
    assert.deepEqual(
        timelineSelectionToSampleRange(thirdSampleTime, clipEnd, clipStart, sampleRate, sampleCount),
        [3, 4],
    );
});
