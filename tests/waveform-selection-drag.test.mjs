import assert from 'node:assert/strict';
import test from 'node:test';
import { removeSampleRange, timelineSelectionToSampleRange } from '../src/ts/main-page/track-waveform/audio/edit-range.ts';
import { SelectionDragLifecycle } from '../src/ts/main-page/track-waveform/core/events/selection-drag.ts';

test('selection drag continues outside the container through mouse-up and includes the clip endpoint', () => {
    const sampleRate = 3000;
    const sampleCount = 6000;
    const clipStart = 1.375;
    const clipEnd = clipStart + sampleCount / sampleRate;
    const samples = new Float32Array(sampleCount);
    for (let index = 0; index < sampleCount; index++) samples[index] = index / sampleCount;
    samples.set([0.125, -0.25, 0.375, -0.5, 0.625, -0.75, 0.875, -0.9375], sampleCount - 8);
    const drag = new SelectionDragLifecycle();
    const selectionStart = clipEnd - 167 / sampleRate;
    let selectionEnd = selectionStart;

    drag.start();
    assert.equal(drag.isSelecting, true);

    drag.pointerLeave();
    assert.equal(drag.move(() => {
        selectionEnd = clipEnd;
    }), true);

    assert.equal(selectionEnd, clipEnd);
    const range = timelineSelectionToSampleRange(selectionStart, selectionEnd, clipStart, sampleRate, sampleCount);
    assert.deepEqual(range, [5833, 6000]);
    assert.deepEqual(Array.from(samples.slice(range[0] + 159, range[1])), [
        0.125, -0.25, 0.375, -0.5, 0.625, -0.75, 0.875, -0.9375,
    ]);
    const retained = removeSampleRange(samples, ...range);
    assert.equal(retained.length, 5833);
    assert.deepEqual(retained, samples.slice(0, range[0]));

    assert.equal(drag.finish(), true);
    assert.equal(drag.isSelecting, false);
    drag.pointerLeave();
    assert.equal(drag.move(() => {
        selectionEnd = clipEnd - 1;
    }), false);
    assert.equal(selectionEnd, clipEnd);
    assert.equal(drag.finish(), false);
});

test('selection drag can finish after an ordinary or reversed in-container selection', () => {
    const drag = new SelectionDragLifecycle();
    drag.start();
    let endTime = 2;
    assert.equal(drag.move(() => {
        endTime = 2.5;
    }), true);
    assert.deepEqual(timelineSelectionToSampleRange(2, endTime, 1.375, 3000, 6000), [1875, 3375]);
    assert.equal(drag.finish(), true);

    drag.start();
    endTime = 1.5;
    assert.equal(drag.move(() => {
        endTime = 1.5;
    }), true);
    assert.deepEqual(timelineSelectionToSampleRange(2, endTime, 1.375, 3000, 6000), [375, 1875]);
    assert.equal(drag.finish(), true);
    assert.equal(drag.isSelecting, false);
});
