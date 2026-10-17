import assert from 'node:assert/strict';
import test from 'node:test';
import { getChannelBoundaries, isStereoDividerHit } from '../src/ts/main-page/track-waveform/renderer/calculations/channel-layout.ts';

test('stereo channel boundaries use the adjustable split ratio', () => {
    assert.deepEqual(getChannelBoundaries(2, 316, 0.4), [0, 126, 316]);
    assert.equal(isStereoDividerHit(2, 126, 316, 0.4, 8), true);
    assert.equal(isStereoDividerHit(2, 135, 316, 0.4, 8), false);
});

test('multichannel boundaries remain evenly divided without a fake draggable stereo divider', () => {
    assert.deepEqual(getChannelBoundaries(3, 300, 0.2), [0, 100, 200, 300]);
    assert.deepEqual(getChannelBoundaries(4, 320, 0.8), [0, 80, 160, 240, 320]);
    assert.equal(isStereoDividerHit(3, 150, 300, 0.5, 8), false);
    assert.equal(isStereoDividerHit(4, 80, 320, 0.25, 8), false);
});
