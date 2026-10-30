import assert from 'node:assert/strict';
import test from 'node:test';
import { formatTimeToCells, isSelectionTimeFormat } from '../src/ts/main-page/footer/selection-time-format.ts';

test('formats seconds, milliseconds, calendar units, and sample positions', () => {
    assert.deepEqual(formatTimeToCells(5408.5, 'seconds'), [['005,408', 'seconds']]);
    assert.deepEqual(formatTimeToCells(5408.276, 'seconds + milliseconds'), [['005,408.276', 'seconds']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss'), [['01', 'h'], ['30', 'm'], ['08', 's']]);
    assert.deepEqual(formatTimeToCells(90061, 'dd:hh:mm:ss'), [['01', 'days'], ['01', 'h'], ['01', 'm'], ['01', 's']]);
    assert.deepEqual(formatTimeToCells(5408.51, 'hh:mm:ss + hundredths'), [['01', 'h'], ['30', 'm'], ['08.51', 's']]);
    assert.deepEqual(formatTimeToCells(5408.512, 'hh:mm:ss + milliseconds'), [['01', 'h'], ['30', 'm'], ['08.512', 's']]);
    assert.deepEqual(formatTimeToCells(5408.46875, 'hh:mm:ss + samples', 48_000), [['01', 'h'], ['30', 'm'], ['08', 's'], ['+ 22500', 'samples']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'samples', 44_100), [['238,514,850', 'samples']]);
});

test('formats total frame counts and per-second frame fields accurately', () => {
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss + film frames (24 fps)'), [['01', 'h'], ['30', 'm'], ['08', 's'], ['+ 12', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'film frames (24 fps)'), [['129,804', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss + NTSC drop frames'), [['01', 'h'], ['30', 'm'], ['08', 's'], ['+ 14', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss + NTSC non-drop frames'), [['01', 'h'], ['30', 'm'], ['03', 's'], ['+ 02', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'NTSC frames (29.97 fps)'), [['162,092', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'NTSC frames (30 fps)'), [['162,255', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss + PAL frames (25 fps)'), [['01', 'h'], ['30', 'm'], ['08', 's'], ['+ 12', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'PAL frames (25 fps)'), [['135,212', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'hh:mm:ss + CDDA frames (75 fps)'), [['01', 'h'], ['30', 'm'], ['08', 's'], ['+ 37', 'frames']]);
    assert.deepEqual(formatTimeToCells(5408.5, 'CDDA frames (75 fps)'), [['405,637', 'frames']]);
});

test('uses drop-frame label skips and the active project tempo and meter', () => {
    assert.deepEqual(formatTimeToCells(1800 / 29.97, 'hh:mm:ss + NTSC drop frames'), [['00', 'h'], ['01', 'm'], ['00', 's'], ['+ 02', 'frames']]);
    assert.deepEqual(formatTimeToCells(600, 'hh:mm:ss + NTSC drop frames'), [['00', 'h'], ['10', 'm'], ['00', 's'], ['+ 00', 'frames']]);
    assert.deepEqual(formatTimeToCells(1, 'bar:beat', 44_100, 120, 4, 4), [['1', 'bar'], ['03', 'beat']]);
    assert.deepEqual(formatTimeToCells(1.5, 'bar:beat', 44_100, 120, 6, 8), [['1', 'bar'], ['02', 'beat']]);
    assert.deepEqual(formatTimeToCells(-1, 'seconds'), [['000,000', 'seconds']]);
    assert.equal(isSelectionTimeFormat('NTSC frames (29.97 fps)'), true);
    assert.equal(isSelectionTimeFormat('unknown'), false);
});
