import assert from 'node:assert/strict';
import test from 'node:test';
import {
    removeSampleRange,
    sampleIndexToTimelineTime,
    timelineSelectionToSampleRange,
} from '../src/ts/main-page/track-waveform/audio/edit-range.ts';
import { bindSelectionDragEvents } from '../src/ts/main-page/track-waveform/core/events/selection-drag.ts';
import { clientXToClipTime, getMaxScrollForTimelineEnd } from '../src/ts/main-page/track-waveform/core/helpers/timeline.ts';

const finalSamples = [0.125, -0.25, 0.375, -0.5, 0.625, -0.75, 0.875, -0.9375];

function makeMouseEvent(type, clientX) {
    const event = new Event(type);
    Object.defineProperty(event, 'clientX', { value: clientX });
    return event;
}

function createDragFixture() {
    const sampleRate = 3000;
    const sampleCount = 6000;
    const duration = sampleCount / sampleRate;
    const clipStart = 1.375;
    const clipEnd = clipStart + duration;
    const backingWidth = 800;
    const cssWidth = 799.5;
    const rectLeft = 123.25;
    const zoom = 2;
    const virtualWidth = backingWidth * zoom;
    const scrollOffset = getMaxScrollForTimelineEnd(
        backingWidth,
        zoom,
        duration,
        clipEnd,
    );
    const container = new EventTarget();
    const windowTarget = new EventTarget();
    const samples = new Float32Array(sampleCount);
    for (let index = 0; index < sampleCount; index++) samples[index] = index / sampleCount;
    samples.set(finalSamples, sampleCount - finalSamples.length);

    let selectionStart = null;
    let selectionEnd = null;
    let finishCount = 0;
    let leaveCount = 0;

    const eventTime = (event) => clientXToClipTime(
        event.clientX,
        rectLeft,
        cssWidth,
        backingWidth,
        duration,
        virtualWidth,
        scrollOffset,
        clipStart,
    );

    const binding = bindSelectionDragEvents(container, windowTarget, {
        onStart: (event) => {
            if (event.clientX < rectLeft || event.clientX > rectLeft + cssWidth) return false;
            selectionStart = eventTime(event);
            selectionEnd = selectionStart;
            return true;
        },
        onMove: (event) => {
            selectionEnd = eventTime(event);
        },
        onFinish: () => {
            finishCount++;
        },
        onLeave: () => {
            leaveCount++;
        },
    });

    const clientXForTime = (time) => {
        const backingX = (time / duration) * virtualWidth - scrollOffset;
        return rectLeft + (backingX / backingWidth) * cssWidth;
    };

    return {
        binding,
        clientXForTime,
        clipEnd,
        container,
        finalSamples,
        leaveCount: () => leaveCount,
        rectLeft,
        samples,
        selection: () => [selectionStart, selectionEnd],
        selectionRange: () => selectionStart === null
            ? null
            : timelineSelectionToSampleRange(selectionStart, selectionEnd, clipStart, sampleRate, sampleCount),
        finishCount: () => finishCount,
        windowTarget,
        cssWidth,
    };
}

test('container leave, window drag, and outside mouse-up select through the offset clip endpoint', () => {
    const fixture = createDragFixture();
    const startTime = sampleIndexToTimelineTime(5833, 1.375, 3000);
    const startX = fixture.clientXForTime(startTime);
    assert.ok(startX >= fixture.rectLeft && startX <= fixture.rectLeft + fixture.cssWidth);

    fixture.container.dispatchEvent(makeMouseEvent('mousedown', startX));
    assert.equal(fixture.binding.isSelecting, true);
    fixture.container.dispatchEvent(makeMouseEvent('mouseleave', fixture.rectLeft + fixture.cssWidth));
    assert.equal(fixture.leaveCount(), 1);

    fixture.windowTarget.dispatchEvent(makeMouseEvent(
        'mousemove',
        fixture.rectLeft + fixture.cssWidth + 24,
    ));
    assert.equal(fixture.selection()[1], fixture.clipEnd);
    assert.deepEqual(fixture.selectionRange(), [5833, 6000]);

    fixture.windowTarget.dispatchEvent(makeMouseEvent(
        'mouseup',
        fixture.rectLeft + fixture.cssWidth + 24,
    ));
    assert.equal(fixture.binding.isSelecting, false);
    assert.equal(fixture.finishCount(), 1);

    fixture.windowTarget.dispatchEvent(makeMouseEvent(
        'mousemove',
        fixture.rectLeft + fixture.cssWidth,
    ));
    assert.equal(fixture.selection()[1], fixture.clipEnd);
    assert.equal(fixture.finishCount(), 1);

    const range = fixture.selectionRange();
    assert.deepEqual(Array.from(fixture.samples.slice(range[0] + 159, range[1])), fixture.finalSamples);
    const retained = removeSampleRange(fixture.samples, ...range);
    assert.equal(retained.length, 5833);
    assert.deepEqual(retained, fixture.samples.slice(0, range[0]));

    fixture.binding.dispose();
});

test('the event binding preserves reversed selection and ignores movement without an active drag', () => {
    const fixture = createDragFixture();
    fixture.windowTarget.dispatchEvent(makeMouseEvent('mousemove', fixture.clientXForTime(2)));
    assert.deepEqual(fixture.selection(), [null, null]);
    assert.equal(fixture.finishCount(), 0);

    fixture.container.dispatchEvent(makeMouseEvent('mousedown', fixture.clientXForTime(3)));
    fixture.windowTarget.dispatchEvent(makeMouseEvent('mousemove', fixture.clientXForTime(2.8)));
    assert.deepEqual(fixture.selectionRange(), [4275, 4875]);

    fixture.windowTarget.dispatchEvent(makeMouseEvent('mouseup', fixture.clientXForTime(2.8)));
    assert.equal(fixture.binding.isSelecting, false);
    const completedSelection = fixture.selection();
    fixture.windowTarget.dispatchEvent(makeMouseEvent('mousemove', fixture.clientXForTime(3.1)));
    assert.deepEqual(fixture.selection(), completedSelection);
    assert.equal(fixture.finishCount(), 1);
    fixture.binding.dispose();
});
