import { expect, test } from '@playwright/test';

function makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples) {
    const frameCount = leftSamples.length;
    const wave = Buffer.alloc(44 + frameCount * 4);
    wave.write('RIFF', 0);
    wave.writeUInt32LE(wave.length - 8, 4);
    wave.write('WAVE', 8);
    wave.write('fmt ', 12);
    wave.writeUInt32LE(16, 16);
    wave.writeUInt16LE(1, 20);
    wave.writeUInt16LE(2, 22);
    wave.writeUInt32LE(sampleRate, 24);
    wave.writeUInt32LE(sampleRate * 4, 28);
    wave.writeUInt16LE(4, 32);
    wave.writeUInt16LE(16, 34);
    wave.write('data', 36);
    wave.writeUInt32LE(frameCount * 4, 40);
    for (let frame = 0; frame < frameCount; frame++) {
        wave.writeInt16LE(leftSamples[frame], 44 + frame * 4);
        wave.writeInt16LE(rightSamples[frame], 46 + frame * 4);
    }
    return wave;
}

test('two independent audio buffers render as selectable waveform lanes', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Independent Tracks');
        const first = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        first.getChannelData(0).set([0.125, 0.25, 0.375, 0.5]);
        state.setAudioBuffer(first);

        const second = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        second.getChannelData(0).set([-0.5, -0.25, 0.25, 0.5]);
        second.getChannelData(1).set([0.75, 0.5, -0.5, -0.75]);
        const addedTrack = project.addAudioTrack(second, 'Second.wav');
        project.addTrack('Empty Track');
        const mixed = project.mixdownProject();

        return {
            firstTrackId: project.getProject().tracks[0].id,
            secondTrackId: addedTrack.id,
            selectedTrackId: project.getProject().selectedTrackId,
            trackData: project.getTracks().map((track) => ({
                id: track.id,
                channelCount: track.audioBuffer?.numberOfChannels,
                samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
            })),
            mixdown: Array.from({ length: mixed.numberOfChannels }, (_, channel) => Array.from(mixed.getChannelData(channel))),
        };
    });

    await expect(page.locator('.daw-track-row[data-has-audio="true"]')).toHaveCount(2);
    await expect(page.locator('.daw-track-row[data-has-audio="true"] canvas')).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Select track Audio Track 1' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Select track Second' })).toHaveAttribute('aria-pressed', 'true');
    const waveformImages = await page.locator('.daw-track-row[data-has-audio="true"] canvas').evaluateAll((canvases) => canvases.map((canvas) => canvas.toDataURL()));
    expect(waveformImages[0]).not.toBe(waveformImages[1]);
    expect(result.selectedTrackId).toBe(result.secondTrackId);
    expect(result.trackData).toEqual([
        { id: result.firstTrackId, channelCount: 1, samples: [0.125, 0.25, 0.375, 0.5] },
        { id: result.secondTrackId, channelCount: 2, samples: [-0.5, -0.25, 0.25, 0.5] },
        { id: expect.any(String), channelCount: undefined, samples: [] },
    ]);
    expect(result.mixdown).toHaveLength(2);
    for (let frame = 0; frame < 4; frame++) {
        const monoContribution = result.trackData[0].samples[frame] / Math.sqrt(2);
        expect(result.mixdown[0][frame]).toBeCloseTo(monoContribution + result.trackData[1].samples[frame], 6);
        expect(result.mixdown[1][frame]).toBeCloseTo(monoContribution + [0.75, 0.5, -0.5, -0.75][frame], 6);
    }

    await page.getByRole('button', { name: 'Select track Audio Track 1' }).click();
    const switched = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            selectedTrackId: project.getProject().selectedTrackId,
            samples: Array.from(state.audioBuffer.getChannelData(0)),
            secondTrackSamples: Array.from(project.getTracks()[1].audioBuffer.getChannelData(0)),
        };
    });
    expect(switched).toEqual({
        selectedTrackId: result.firstTrackId,
        samples: [0.125, 0.25, 0.375, 0.5],
        secondTrackSamples: [-0.5, -0.25, 0.25, 0.5],
    });
});

test('track focus, track selection, and reordering remain independent', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Independent Track State');

        const first = project.getTracks()[0];
        const audio = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        audio.getChannelData(0).set([0.125, 0.25, 0.375, 0.5]);
        project.addAudioTrack(audio, 'First');
        const second = project.addTrack('Second');
        const third = project.addTrack('Third');
        project.selectTrack(first.id);
        project.focusTrack(second.id);
        const focusOnly = {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: project
                .getTracks()
                .filter((track) => track.isSelected)
                .map((track) => track.id),
            activeBufferIsFocusedTrack: state.audioBuffer === (second.audioBuffer ?? null),
        };

        project.toggleTrackSelection(second.id);
        const toggled = project
            .getTracks()
            .filter((track) => track.isSelected)
            .map((track) => track.id);
        project.selectTrackRange(third.id);
        const ranged = {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: project
                .getTracks()
                .filter((track) => track.isSelected)
                .map((track) => track.id),
        };

        project.updateTrackProperties(first.id, { gainDb: -6, pan: 0.25, startOffset: 0.1 });
        project.moveTrackToTop(first.id);
        const movedFirst = project.getTracks()[0];
        return {
            firstId: first.id,
            secondId: second.id,
            thirdId: third.id,
            focusOnly,
            toggled,
            ranged,
            focusedAfterMove: project.getProject().focusedTrackId,
            selectedAfterMove: project
                .getTracks()
                .filter((track) => track.isSelected)
                .map((track) => track.id),
            movedTrack: {
                id: movedFirst.id,
                name: movedFirst.name,
                gainDb: movedFirst.gainDb,
                pan: movedFirst.pan,
                startOffset: movedFirst.startOffset,
                bufferPreserved: movedFirst.audioBuffer === audio,
                samples: Array.from(movedFirst.audioBuffer.getChannelData(0)),
            },
        };
    });

    expect(result.focusOnly).toEqual({
        focusedTrackId: result.secondId,
        selectedTrackIds: [result.firstId],
        activeBufferIsFocusedTrack: true,
    });
    expect(result.toggled).toEqual([result.firstId, result.secondId]);
    expect(result.ranged).toEqual({
        focusedTrackId: result.thirdId,
        selectedTrackIds: [result.secondId, result.thirdId],
    });
    expect(result.focusedAfterMove).toBe(result.thirdId);
    expect(result.selectedAfterMove).toEqual([result.secondId, result.thirdId]);
    expect(result.movedTrack).toEqual({
        id: result.firstId,
        name: 'First',
        gainDb: -6,
        pan: 0.25,
        startOffset: 0.1,
        bufferPreserved: true,
        samples: [0.125, 0.25, 0.375, 0.5],
    });
});

test('track keyboard navigation and management menu perform real operations', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const trackIds = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Track Menu');
        const second = project.addTrack('Second');
        project.addTrack('Third');
        return project.getTracks().map((track) => track.id);
    });

    const firstRow = page.locator(`[data-track-id="${trackIds[0]}"]`);
    const secondRow = page.locator(`[data-track-id="${trackIds[1]}"]`);
    const thirdRow = page.locator(`[data-track-id="${trackIds[2]}"]`);
    await thirdRow.getByRole('button', { name: 'Mute' }).click();
    const controlClickState = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: project
                .getTracks()
                .filter((track) => track.isSelected)
                .map((track) => track.id),
            thirdMuted: project.getTracks()[2].muted,
        };
    });
    expect(controlClickState).toEqual({
        focusedTrackId: trackIds[0],
        selectedTrackIds: [trackIds[0]],
        thirdMuted: true,
    });

    await firstRow.focus();
    await page.keyboard.press('ArrowDown');
    await expect(secondRow).toBeFocused();

    let selectedTrackIds = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project
            .getTracks()
            .filter((track) => track.isSelected)
            .map((track) => track.id);
    });
    expect(selectedTrackIds).toEqual([trackIds[0]]);

    await page.keyboard.press('Enter');
    await page.keyboard.press('Shift+ArrowDown');
    await expect(thirdRow).toBeFocused();
    selectedTrackIds = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project
            .getTracks()
            .filter((track) => track.isSelected)
            .map((track) => track.id);
    });
    expect(selectedTrackIds).toEqual([trackIds[1], trackIds[2]]);

    await page.keyboard.press('Shift+M');
    const menu = page.getByRole('menu', { name: 'Third track actions' });
    await expect(menu).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Rename Track' })).toBeFocused();
    await page.getByRole('menuitem', { name: 'Move Track Up' }).click();
    await expect(page.locator('.daw-track-row').nth(0)).toHaveAttribute('data-track-id', trackIds[0]);
    await expect(page.locator('.daw-track-row').nth(1)).toHaveAttribute('data-track-id', trackIds[2]);

    await page.getByRole('button', { name: 'Track menu for Third' }).click();
    await page.getByRole('menuitem', { name: 'Duplicate Track' }).click();
    const duplicateRow = page.locator('.daw-track-row').filter({ has: page.getByRole('button', { name: 'Select track Third copy' }) });
    await expect(duplicateRow).toHaveCount(1);
    await expect(page.locator('.daw-track-row')).toHaveCount(4);
    await duplicateRow.getByRole('button', { name: 'Delete track Third copy' }).click();
    await expect(page.locator('.daw-track-row')).toHaveCount(3);
    await expect(page.locator(`[data-track-id="${trackIds[1]}"]`)).toBeFocused();

    await thirdRow.getByRole('button', { name: 'Collapse Track' }).click();
    await expect(thirdRow).toHaveAttribute('data-collapsed', 'true');
    await expect(thirdRow).toHaveCSS('height', '48px');
    await thirdRow.getByRole('button', { name: 'Expand Track' }).click();
    await expect(thirdRow).toHaveAttribute('data-collapsed', 'false');
    await expect(thirdRow).toHaveCSS('height', '350px');
});

test('stereo split commands produce panned or centered mono tracks with exact samples', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Stereo Split Operations');
        const source = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        source.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        source.getChannelData(1).set([-0.75, 0.5, -0.125, 0.25]);
        const track = project.getTracks()[0];
        project.renameTrack(track.id, 'Stereo Source');
        project.updateTrackProperties(track.id, { startOffset: 0.25, gainDb: -3, muted: true, soloed: true });
        state.setAudioBuffer(source);
        return {
            id: track.id,
            left: Array.from(source.getChannelData(0)),
            right: Array.from(source.getChannelData(1)),
            sampleRate: source.sampleRate,
        };
    });

    await page.getByRole('button', { name: 'Track menu for Stereo Source' }).click();
    const menu = page.getByRole('menu', { name: 'Stereo Source track actions' });
    await expect(menu.getByRole('menuitem', { name: 'Make Stereo Track' })).toBeDisabled();
    await expect(menu.getByRole('menuitem', { name: 'Split Stereo Track' })).toBeEnabled();
    await expect(menu.getByRole('menuitem', { name: 'Split Stereo to Mono' })).toBeEnabled();
    await expect(menu.getByRole('menuitem', { name: 'Swap Stereo Channels' })).toBeEnabled();
    await menu.getByRole('menuitem', { name: 'Split Stereo Track' }).click();

    const pannedSplit = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const tracks = project.getTracks();
        return {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: tracks.filter((track) => track.isSelected).map((track) => track.id),
            tracks: tracks.map((track) => ({
                id: track.id,
                name: track.name,
                pan: track.pan,
                gainDb: track.gainDb,
                muted: track.muted,
                soloed: track.soloed,
                startOffset: track.startOffset,
                channels: track.audioBuffer?.numberOfChannels,
                samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
                mediaId: track.mediaId,
            })),
        };
    });
    expect(pannedSplit.focusedTrackId).toBe(setup.id);
    expect(pannedSplit.selectedTrackIds).toEqual(pannedSplit.tracks.map((track) => track.id));
    expect(pannedSplit.tracks).toEqual([
        {
            id: setup.id,
            name: 'Stereo Source Left',
            pan: -1,
            gainDb: -3,
            muted: true,
            soloed: true,
            startOffset: 0.25,
            channels: 1,
            samples: setup.left,
            mediaId: `media-${setup.id}`,
        },
        {
            id: expect.any(String),
            name: 'Stereo Source Right',
            pan: 1,
            gainDb: -3,
            muted: true,
            soloed: true,
            startOffset: 0.25,
            channels: 1,
            samples: setup.right,
            mediaId: expect.any(String),
        },
    ]);
    const pannedMix = await page.evaluate(async (sampleRate) => {
        const project = await import('/src/ts/project.ts');
        for (const track of project.getTracks()) project.updateTrackProperties(track.id, { muted: false, soloed: false });
        const mixed = project.mixdownProject();
        const start = Math.round(0.25 * sampleRate);
        return {
            left: Array.from(mixed.getChannelData(0)).slice(start, start + 4),
            right: Array.from(mixed.getChannelData(1)).slice(start, start + 4),
        };
    }, setup.sampleRate);
    const gain = Math.pow(10, -3 / 20);
    pannedMix.left.forEach((sample, index) => {
        expect(sample).toBeCloseTo(setup.left[index] * gain, 6);
    });
    pannedMix.right.forEach((sample, index) => {
        expect(sample).toBeCloseTo(setup.right[index] * gain, 6);
    });

    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Center Split');
        const buffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.25, -0.5, 0.75, -1]);
        buffer.getChannelData(1).set([-0.125, 0.375, -0.625, 0.875]);
        project.renameTrack('track-1', 'Center Source');
        state.setAudioBuffer(buffer);
    });
    await page.getByRole('button', { name: 'Track menu for Center Source' }).click();
    await page.getByRole('menuitem', { name: 'Split Stereo to Mono' }).click();
    const centeredSplit = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => ({
            name: track.name,
            pan: track.pan,
            channels: track.audioBuffer?.numberOfChannels,
            samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
        }));
    });
    expect(centeredSplit).toEqual([
        { name: 'Center Source Left', pan: 0, channels: 1, samples: [0.25, -0.5, 0.75, -1] },
        { name: 'Center Source Right', pan: 0, channels: 1, samples: [-0.125, 0.375, -0.625, 0.875] },
    ]);
});

test('Make Stereo combines adjacent compatible mono tracks at sample-aligned offsets', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Make Stereo');
        const rate = state.audioCtx.sampleRate;
        const firstBuffer = state.audioCtx.createBuffer(1, 4, rate);
        firstBuffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        const first = project.getTracks()[0];
        project.renameTrack(first.id, 'Upper Mono');
        project.updateTrackProperties(first.id, { startOffset: 0.25, pan: -1, gainDb: -6 });
        state.setAudioBuffer(firstBuffer);

        const second = project.addTrack('Lower Mono');
        const secondBuffer = state.audioCtx.createBuffer(1, 4, rate);
        secondBuffer.getChannelData(0).set([-0.75, 0.5, -0.125, 0.25]);
        project.updateTrackProperties(second.id, { startOffset: 0.25 + 2 / rate, pan: 1, gainDb: -6 });
        project.selectTrack(second.id);
        state.setAudioBuffer(secondBuffer);
        return {
            firstId: first.id,
            firstSamples: Array.from(firstBuffer.getChannelData(0)),
            secondSamples: Array.from(secondBuffer.getChannelData(0)),
            startOffset: first.startOffset,
        };
    });

    await page.getByRole('button', { name: 'Track menu for Upper Mono' }).click();
    const menu = page.getByRole('menu', { name: 'Upper Mono track actions' });
    await expect(menu.getByRole('menuitem', { name: 'Make Stereo Track' })).toBeEnabled();
    await menu.getByRole('menuitem', { name: 'Make Stereo Track' }).click();

    const merged = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const track = project.getTracks()[0];
        return {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: project
                .getTracks()
                .filter((entry) => entry.isSelected)
                .map((entry) => entry.id),
            trackCount: project.getTracks().length,
            id: track.id,
            name: track.name,
            pan: track.pan,
            gainDb: track.gainDb,
            startOffset: track.startOffset,
            channels: track.audioBuffer.numberOfChannels,
            channelData: Array.from({ length: 2 }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))),
        };
    });
    expect(merged).toEqual({
        focusedTrackId: setup.firstId,
        selectedTrackIds: [setup.firstId],
        trackCount: 1,
        id: setup.firstId,
        name: 'Upper Mono',
        pan: 0,
        gainDb: -6,
        startOffset: setup.startOffset,
        channels: 2,
        channelData: [
            [...setup.firstSamples, 0, 0],
            [0, 0, ...setup.secondSamples],
        ],
    });
});

test('incompatible mono tracks cannot be joined and stereo channel swapping supports undo and redo', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const compatibility = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Stereo Operation Validation');
        const first = project.getTracks()[0];
        const firstBuffer = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        firstBuffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        project.renameTrack(first.id, 'First Mono');
        project.updateTrackProperties(first.id, { gainDb: -3 });
        state.setAudioBuffer(firstBuffer);
        const second = project.addTrack('Second Mono');
        const secondBuffer = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        secondBuffer.getChannelData(0).set([-0.75, 0.5, -0.125, 0.25]);
        project.selectTrack(second.id);
        state.setAudioBuffer(secondBuffer);
        const gainMismatch = project.canMakeStereoTrack(first.id);
        project.updateTrackProperties(second.id, {
            gainDb: first.gainDb,
            startOffset: first.startOffset + 0.5 / state.audioCtx.sampleRate,
        });
        return {
            gainMismatch,
            sampleMisalignment: project.canMakeStereoTrack(first.id),
        };
    });
    expect(compatibility).toEqual({ gainMismatch: false, sampleMisalignment: false });

    await page.getByRole('button', { name: 'Track menu for First Mono' }).click();
    await expect(page.getByRole('menuitem', { name: 'Make Stereo Track' })).toBeDisabled();
    await page.keyboard.press('Escape');
    await expect(page.locator('.daw-track-row')).toHaveCount(2);
    const unchanged = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => track.audioBuffer.numberOfChannels);
    });
    expect(unchanged).toEqual([1, 1]);

    const stereoId = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Swap Channels');
        const track = project.getTracks()[0];
        const buffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        buffer.getChannelData(1).set([-0.75, 0.5, -0.125, 0.25]);
        project.renameTrack(track.id, 'Swap Source');
        project.updateTrackProperties(track.id, { startOffset: 0.375, gainDb: -4, pan: 0.2 });
        state.setAudioBuffer(buffer);
        return track.id;
    });
    await page.getByRole('button', { name: 'Track menu for Swap Source' }).click();
    await page.getByRole('menuitem', { name: 'Swap Stereo Channels' }).click();

    const edit = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const track = project.getTracks()[0];
        const read = () => ({
            id: track.id,
            name: track.name,
            pan: track.pan,
            gainDb: track.gainDb,
            startOffset: track.startOffset,
            channels: Array.from({ length: 2 }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))),
        });
        const swapped = read();
        editing.undo();
        const undone = read();
        editing.redo();
        return { swapped, undone, redone: read() };
    });
    const swappedExpected = {
        id: stereoId,
        name: 'Swap Source',
        pan: 0.2,
        gainDb: -4,
        startOffset: 0.375,
        channels: [
            [-0.75, 0.5, -0.125, 0.25],
            [0.125, -0.25, 0.375, -0.5],
        ],
    };
    expect(edit.swapped).toEqual(swappedExpected);
    expect(edit.undone.channels).toEqual([
        [0.125, -0.25, 0.375, -0.5],
        [-0.75, 0.5, -0.125, 0.25],
    ]);
    expect(edit.redone).toEqual(swappedExpected);
});

test('track structure and audio edits share ordered undo and redo history', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        project.newProject('Track Operation History');
        const track = project.getTracks()[0];
        track.name = 'Undo Source';
        track.startOffset = 0.125;
        const buffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        buffer.getChannelData(1).set([-0.75, 0.5, -0.125, 0.25]);
        state.setAudioBuffer(buffer);

        project.splitStereoToMono(track.id);
        const splitIds = project.getTracks().map((entry) => entry.id);
        project.focusTrack(splitIds[1]);
        editing.undo();
        const undoneSplit = {
            tracks: project.getTracks().map((entry) => ({
                id: entry.id,
                name: entry.name,
                startOffset: entry.startOffset,
                channels: entry.audioBuffer.numberOfChannels,
                samples: Array.from(entry.audioBuffer.getChannelData(0)),
            })),
            focusedTrackId: project.getProject().focusedTrackId,
        };
        editing.redo();

        project.selectTrack(splitIds[0]);
        state.setSelectionStart(track.startOffset);
        state.setSelectionEnd(track.startOffset + 2 / state.audioBuffer.sampleRate);
        editing.silenceSelection();
        editing.undo();
        const undoneAudioEdit = project.getTracks().map((entry) => Array.from(entry.audioBuffer.getChannelData(0)));
        editing.undo();
        const restoredStereo = project.getTracks().map((entry) => ({
            id: entry.id,
            channels: entry.audioBuffer.numberOfChannels,
            samples: Array.from(entry.audioBuffer.getChannelData(0)),
        }));
        editing.redo();
        editing.redo();
        const redoneAudioEdit = project.getTracks().map((entry) => Array.from(entry.audioBuffer.getChannelData(0)));

        project.makeStereoTrack(splitIds[0]);
        const joined = project.getTracks().map((entry) => ({
            id: entry.id,
            channels: entry.audioBuffer.numberOfChannels,
            left: Array.from(entry.audioBuffer.getChannelData(0)),
            right: Array.from(entry.audioBuffer.getChannelData(1)),
        }));
        editing.undo();
        const undoneJoinAfterEdit = project.getTracks().map((entry) => entry.id);
        editing.redo();
        const redoneJoin = project.getTracks().map((entry) => ({
            id: entry.id,
            channels: entry.audioBuffer.numberOfChannels,
            left: Array.from(entry.audioBuffer.getChannelData(0)),
            right: Array.from(entry.audioBuffer.getChannelData(1)),
        }));

        return {
            originalId: track.id,
            rightId: splitIds[1],
            undoneSplit,
            undoneAudioEdit,
            restoredStereo,
            redoneAudioEdit,
            joined,
            undoneJoinAfterEdit,
            redoneJoin,
        };
    });

    expect(result.undoneSplit).toEqual({
        tracks: [
            {
                id: result.originalId,
                name: 'Undo Source',
                startOffset: 0.125,
                channels: 2,
                samples: [0.125, -0.25, 0.375, -0.5],
            },
        ],
        focusedTrackId: result.originalId,
    });
    expect(result.undoneAudioEdit).toEqual([
        [0.125, -0.25, 0.375, -0.5],
        [-0.75, 0.5, -0.125, 0.25],
    ]);
    expect(result.restoredStereo).toEqual([
        { id: result.originalId, channels: 2, samples: [0.125, -0.25, 0.375, -0.5] },
    ]);
    expect(result.redoneAudioEdit[0]).toEqual([0, 0, 0.375, -0.5]);
    expect(result.joined).toEqual([
        {
            id: result.originalId,
            channels: 2,
            left: [0, 0, 0.375, -0.5],
            right: [-0.75, 0.5, -0.125, 0.25],
        },
    ]);
    expect(result.undoneJoinAfterEdit).toEqual([result.originalId, result.rightId]);
    expect(result.redoneJoin).toEqual(result.joined);
});

test('create, duplicate, move, and delete track actions restore identity and ordering', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        project.newProject('Track Structure History');
        const first = project.getTracks()[0];
        first.name = 'First';
        const buffer = state.audioCtx.createBuffer(1, 3, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.25, -0.5, 0.75]);
        state.setAudioBuffer(buffer);
        const second = project.addTrack('Second');
        const third = project.addTrack('Third');
        project.moveTrackToBottom(first.id);
        const orderAfterMove = project.getTracks().map((track) => track.id);
        const duplicate = project.duplicateTrack(second.id);
        const duplicateState = {
            id: duplicate.id,
            name: duplicate.name,
            copiedSamples: Array.from(duplicate.audioBuffer?.getChannelData(0) ?? []),
        };
        project.removeTrack(third.id);
        const orderAfterDelete = project.getTracks().map((track) => track.id);
        editing.undo();
        const orderAfterUndoDelete = project.getTracks().map((track) => track.id);
        editing.undo();
        const orderAfterUndoDuplicate = project.getTracks().map((track) => track.id);
        editing.undo();
        const orderAfterUndoMove = project.getTracks().map((track) => track.id);
        editing.undo();
        const orderAfterUndoCreateThird = project.getTracks().map((track) => track.id);
        editing.undo();
        const orderAfterUndoCreateSecond = project.getTracks().map((track) => track.id);
        editing.redo();
        editing.redo();
        editing.redo();
        editing.redo();
        editing.redo();
        return {
            firstId: first.id,
            secondId: second.id,
            thirdId: third.id,
            duplicateState,
            orderAfterMove,
            orderAfterDelete,
            orderAfterUndoDelete,
            orderAfterUndoDuplicate,
            orderAfterUndoMove,
            orderAfterUndoCreateThird,
            orderAfterUndoCreateSecond,
            orderAfterRedoAll: project.getTracks().map((track) => track.id),
            firstSamples: Array.from(project.getTracks().find((track) => track.id === first.id).audioBuffer.getChannelData(0)),
        };
    });

    expect(result.orderAfterMove).toEqual([result.secondId, result.thirdId, result.firstId]);
    expect(result.duplicateState).toMatchObject({
        name: 'Second copy',
        copiedSamples: [],
    });
    expect(result.orderAfterDelete).toEqual([result.secondId, result.duplicateState.id, result.firstId]);
    expect(result.orderAfterUndoDelete).toEqual([result.secondId, result.duplicateState.id, result.thirdId, result.firstId]);
    expect(result.orderAfterUndoDuplicate).toEqual([result.secondId, result.thirdId, result.firstId]);
    expect(result.orderAfterUndoMove).toEqual([result.firstId, result.secondId, result.thirdId]);
    expect(result.orderAfterUndoCreateThird).toEqual([result.firstId, result.secondId]);
    expect(result.orderAfterUndoCreateSecond).toEqual([result.firstId]);
    expect(result.orderAfterRedoAll).toEqual([result.secondId, result.duplicateState.id, result.firstId]);
    expect(result.firstSamples).toEqual([0.25, -0.5, 0.75]);
});

test('cut, paste, undo, and redo operate on selected tracks without touching other tracks', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const original = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Selected Track Editing');
        const firstBuffer = state.audioCtx.createBuffer(1, 800, 8000);
        const firstSamples = firstBuffer.getChannelData(0);
        for (let index = 0; index < firstSamples.length; index++) firstSamples[index] = index / 1000;
        const first = project.addAudioTrack(firstBuffer, 'First Mono');

        const second = project.addTrack('Second Stereo');
        project.selectTrack(second.id);
        const secondBuffer = state.audioCtx.createBuffer(2, 1600, 16000);
        const secondLeft = secondBuffer.getChannelData(0);
        const secondRight = secondBuffer.getChannelData(1);
        for (let index = 0; index < secondLeft.length; index++) {
            secondLeft[index] = -index / 2000;
            secondRight[index] = index / 3000;
        }
        project.addAudioTrack(secondBuffer, 'Second Stereo');
        project.updateTrackProperties(second.id, { startOffset: 0.0125 });

        const untouched = project.addTrack('Unselected Stereo');
        const untouchedBuffer = state.audioCtx.createBuffer(2, 8, 8000);
        untouchedBuffer.getChannelData(0).set([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
        untouchedBuffer.getChannelData(1).set([-0.1, -0.2, -0.3, -0.4, -0.5, -0.6, -0.7, -0.8]);
        untouched.audioBuffer = untouchedBuffer;
        untouched.mediaId = `media-${untouched.id}`;

        project.selectTrack(first.id);
        project.toggleTrackSelection(second.id);
        project.focusTrack(second.id);
        state.setUndoHistory([]);
        state.setRedoHistory([]);
        state.setSelectionStart(0.025);
        state.setSelectionEnd(0.075);
        return {
            firstId: first.id,
            secondId: second.id,
            untouchedId: untouched.id,
            firstSamples: Array.from(firstBuffer.getChannelData(0)),
            secondSamples: [Array.from(secondBuffer.getChannelData(0)), Array.from(secondBuffer.getChannelData(1))],
            untouchedSamples: [Array.from(untouchedBuffer.getChannelData(0)), Array.from(untouchedBuffer.getChannelData(1))],
        };
    });

    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await expect(page.getByRole('menuitem', { name: /Paste/ })).toBeDisabled();
    await page.mouse.move(8, 8);

    await expect(page.getByRole('button', { name: 'Cut' })).toBeEnabled();
    await page.getByRole('button', { name: 'Cut' }).click();
    const cutState = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            tracks: project.getTracks().map((track) => ({
                id: track.id,
                length: track.audioBuffer?.length,
                channels: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : [],
            })),
            historyKind: state.undoHistory.at(-1)?.kind,
            undoCount: state.undoHistory.length,
        };
    });
    expect(cutState.tracks.find(({ id }) => id === original.firstId)).toMatchObject({ length: 400 });
    expect(cutState.tracks.find(({ id }) => id === original.secondId)).toMatchObject({ length: 800 });
    expect(cutState.tracks.find(({ id }) => id === original.untouchedId)).toEqual({
        id: original.untouchedId,
        length: 8,
        channels: original.untouchedSamples,
    });
    expect(cutState.historyKind).toBe('audio-buffer-group');
    expect(cutState.undoCount).toBe(1);

    await page.getByRole('button', { name: 'Undo' }).click();
    const undoLengths = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => track.audioBuffer?.length));
    expect(undoLengths).toEqual([800, 1600, 8]);

    await page.getByRole('button', { name: 'Redo' }).click();
    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.selectTrack(project.getTracks()[0].id);
    });
    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await expect(page.getByRole('menuitem', { name: /Paste/ })).toBeDisabled();
    await page.mouse.move(8, 8);
    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const [first, second] = project.getTracks();
        project.selectTrack(first.id);
        project.toggleTrackSelection(second.id);
        project.focusTrack(second.id);
    });
    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await expect(page.getByRole('menuitem', { name: /Paste/ })).toBeEnabled();
    await page.getByRole('menuitem', { name: /Paste/ }).click();
    const pasted = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => ({
            length: track.audioBuffer?.length,
            channels: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : [],
        }));
    });
    expect(pasted[0]).toEqual({ length: 800, channels: [original.firstSamples] });
    expect(pasted[1]).toEqual({ length: 1600, channels: original.secondSamples });
    expect(pasted[2]).toEqual({ length: 8, channels: original.untouchedSamples });

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setSelectionStart(0.025);
        state.setSelectionEnd(0.05);
    });
    await page.getByRole('button', { name: 'Silence Audio Selection' }).click();
    const silenced = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => ({
        id: track.id,
        channels: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : [],
    })));
    expect(silenced[0].channels[0].slice(200, 400)).toEqual(Array(200).fill(0));
    expect(silenced[1].channels[0].slice(200, 600)).toEqual(Array(400).fill(0));
    expect(silenced[1].channels[1].slice(200, 600)).toEqual(Array(400).fill(0));
    expect(silenced[2].channels).toEqual(original.untouchedSamples);
    await page.getByRole('button', { name: 'Undo' }).click();

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setSelectionStart(0.025);
        state.setSelectionEnd(0.075);
    });
    await page.getByRole('button', { name: 'Trim Audio Outside Selection' }).click();
    const trimmed = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => ({
        id: track.id,
        length: track.audioBuffer?.length,
        startOffset: track.startOffset,
        channels: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : [],
    })));
    expect(trimmed[0]).toEqual({ id: original.firstId, length: 400, startOffset: 0.025, channels: [original.firstSamples.slice(200, 600)] });
    expect(trimmed[1]).toEqual({
        id: original.secondId,
        length: 800,
        startOffset: 0.025,
        channels: original.secondSamples.map((samples) => samples.slice(200, 1000)),
    });
    expect(trimmed[2].channels).toEqual(original.untouchedSamples);
    await page.getByRole('button', { name: 'Undo' }).click();
    const restoredAfterTrim = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => ({
        length: track.audioBuffer?.length,
        startOffset: track.startOffset,
    })));
    expect(restoredAfterTrim).toEqual([
        { length: 800, startOffset: 0 },
        { length: 1600, startOffset: 0.0125 },
        { length: 8, startOffset: 0 },
    ]);

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const bytes = await readDownload(await downloadPromise);
    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'selected-track-edit.needle', mimeType: 'application/octet-stream', buffer: bytes });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Selected Track Editing');
    const reopened = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => ({
        id: track.id,
        startOffset: track.startOffset,
        sampleRate: track.audioBuffer?.sampleRate,
        channels: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : [],
    })));
    expect(reopened).toEqual([
        { id: original.firstId, startOffset: 0, sampleRate: 8000, channels: [original.firstSamples] },
        { id: original.secondId, startOffset: 0.0125, sampleRate: 16000, channels: original.secondSamples },
        { id: original.untouchedId, startOffset: 0, sampleRate: 8000, channels: original.untouchedSamples },
    ]);
});

test('track menu commands act on selected tracks and disable unsupported actions', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const ids = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Track Menu Actions');
        const first = project.addAudioTrack(state.audioCtx.createBuffer(1, 8, 8000), 'First');
        const second = project.addTrack('Second');
        project.selectTrack(second.id);
        project.addAudioTrack(state.audioCtx.createBuffer(2, 8, 8000), 'Second');
        const third = project.addTrack('Third');
        const thirdBuffer = state.audioCtx.createBuffer(1, 8, 8000);
        thirdBuffer.getChannelData(0).set([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
        third.audioBuffer = thirdBuffer;
        third.mediaId = `media-${third.id}`;
        project.selectTrack(first.id);
        project.toggleTrackSelection(second.id);
        state.setUndoHistory([]);
        state.setRedoHistory([]);
        return { firstId: first.id, secondId: second.id, thirdId: third.id };
    });

    await page.getByRole('button', { name: 'Tracks', exact: true }).hover();
    await expect(page.getByRole('menuitem', { name: 'Pan (Alt + P)' })).toBeDisabled();
    await expect(page.getByRole('menuitem', { name: 'Align (Alt + A)' })).toBeDisabled();
    await page.getByRole('menuitem', { name: /Mute\/Unmute/ }).click();
    let tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ muted, soloed, isSelected }) => ({ muted, soloed, isSelected })));
    expect(tracks).toEqual([
        { muted: true, soloed: false, isSelected: true },
        { muted: true, soloed: false, isSelected: true },
        { muted: false, soloed: false, isSelected: false },
    ]);
    await page.getByRole('button', { name: 'Undo' }).click();

    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await expect(page.getByRole('menuitem', { name: /^Delete/ })).toBeDisabled();
    await expect(page.getByRole('menuitem', { name: /^Copy/ })).toBeDisabled();
    await page.getByRole('button', { name: 'Tracks', exact: true }).hover();
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setSelectionStart(0.00025);
        state.setSelectionEnd(0.0005);
    });
    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await page.getByRole('menuitem', { name: /^Delete/ }).click();
    let lengths = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => track.audioBuffer?.length));
    expect(lengths).toEqual([6, 6, 8]);
    await page.getByRole('button', { name: 'Undo' }).click();

    await page.getByRole('button', { name: 'Tracks', exact: true }).hover();
    await page.getByRole('menuitem', { name: /^Solo/ }).click();
    tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ soloed }) => soloed));
    expect(tracks).toEqual([true, true, false]);

    await page.getByRole('button', { name: 'Edit', exact: true }).hover();
    await page.getByRole('menuitem', { name: /Duplicate/ }).click();
    tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ id, isSelected }) => ({ id, isSelected })));
    expect(tracks.map(({ id }) => id)).toEqual([ids.firstId, ids.secondId, expect.any(String), expect.any(String), ids.thirdId]);
    expect(tracks.map(({ isSelected }) => isSelected)).toEqual([false, false, true, true, false]);
    await page.keyboard.press('Control+d');
    tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ id }) => id));
    expect(tracks).toHaveLength(7);
    await page.getByRole('button', { name: 'Undo' }).click();
    await page.getByRole('button', { name: 'Undo' }).click();

    await page.getByRole('button', { name: 'Tracks', exact: true }).hover();
    await page.getByRole('menuitem', { name: /^Remove/ }).click();
    tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ id }) => id));
    expect(tracks).toEqual([ids.thirdId]);
    await page.getByRole('button', { name: 'Undo' }).click();
    tracks = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map(({ id }) => id));
    expect(tracks).toEqual([ids.firstId, ids.secondId, ids.thirdId]);
});

test('non-focused track controls do not overwrite focused state and property changes undo', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        project.newProject('Focused Control State');
        const first = project.getTracks()[0];
        const second = project.addTrack('Second');
        project.setTrackGain(second.id, -6);
        project.setTrackGain(second.id, -8);
        project.setTrackPan(second.id, 0.25);
        project.setTrackPan(second.id, 0.5);
        project.toggleTrackMute(second.id);
        const firstStillFocused = {
            trackGainDb: state.trackGainDb,
            trackPan: state.trackPan,
            isMuted: state.isMuted,
        };
        project.focusTrack(second.id);
        const focusedSecond = {
            trackGainDb: state.trackGainDb,
            trackPan: state.trackPan,
            isMuted: state.isMuted,
        };
        project.setTrackGain(first.id, -12);
        const focusedStateAfterFirstTrackChange = state.trackGainDb;
        editing.undo();
        const afterUndoNonFocusedGain = first.gainDb;
        editing.undo();
        const afterUndoMute = second.muted;
        editing.undo();
        const afterUndoPan = second.pan;
        editing.undo();
        const afterUndoGain = second.gainDb;
        return {
            firstStillFocused,
            focusedSecond,
            focusedStateAfterFirstTrackChange,
            afterUndoNonFocusedGain,
            afterUndoMute,
            afterUndoPan,
            afterUndoGain,
        };
    });

    expect(result.firstStillFocused).toEqual({ trackGainDb: 0, trackPan: 0, isMuted: false });
    expect(result.focusedSecond).toEqual({ trackGainDb: -8, trackPan: 0.5, isMuted: true });
    expect(result.focusedStateAfterFirstTrackChange).toBe(-8);
    expect(result.afterUndoNonFocusedGain).toBe(0);
    expect(result.afterUndoMute).toBe(false);
    expect(result.afterUndoPan).toBe(0);
    expect(result.afterUndoGain).toBe(0);
});

test('project mixdown matches stereo track playback panning', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Stereo Pan Mixdown');
        const track = project.getTracks()[0];
        const buffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.25, -0.5, 0.75, -1]);
        buffer.getChannelData(1).set([-0.125, 0.375, -0.625, 0.875]);
        state.setAudioBuffer(buffer);

        const results = [];
        for (const pan of [-1, -0.5, 0, 0.5, 1]) {
            project.setTrackPan(track.id, pan);
            const mixed = project.mixdownProject();
            const offline = new OfflineAudioContext(2, buffer.length, buffer.sampleRate);
            const source = offline.createBufferSource();
            const panner = offline.createStereoPanner();
            source.buffer = buffer;
            panner.pan.value = pan;
            source.connect(panner);
            panner.connect(offline.destination);
            source.start();
            const rendered = await offline.startRendering();
            results.push({
                pan,
                mixed: [Array.from(mixed.getChannelData(0)), Array.from(mixed.getChannelData(1))],
                rendered: [Array.from(rendered.getChannelData(0)), Array.from(rendered.getChannelData(1))],
            });
        }
        return results;
    });

    for (const { pan, mixed, rendered } of result) {
        for (let channel = 0; channel < 2; channel++) {
            mixed[channel].forEach((sample, index) => {
                expect(sample, `pan ${pan}, channel ${channel}, sample ${index}`).toBeCloseTo(rendered[channel][index], 6);
            });
        }
    }
});

test('switching track focus preserves the shared timeline selection and viewport', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const firstBuffer = state.audioCtx.createBuffer(1, 16, state.audioCtx.sampleRate);
        firstBuffer.getChannelData(0).set(Array.from({ length: 16 }, (_, index) => index / 16));
        state.setAudioBuffer(firstBuffer);

        const secondBuffer = state.audioCtx.createBuffer(2, 32, state.audioCtx.sampleRate);
        secondBuffer.getChannelData(0).fill(-0.25);
        secondBuffer.getChannelData(1).fill(0.5);
        const secondTrack = project.addAudioTrack(secondBuffer, 'Second');

        state.setSelectionStart(0.125);
        state.setSelectionEnd(0.375);
        state.setPauseTime(0.25);
        state.setZoomLevel(4);
        state.setScrollOffset(12);
        const firstTrackSamples = Array.from(project.getTracks()[0].audioBuffer.getChannelData(0));
        const secondTrackSamples = Array.from(secondTrack.audioBuffer.getChannelData(0));

        project.selectTrack(project.getTracks()[0].id);
        project.selectTrack(secondTrack.id);

        return {
            selectedTrackId: project.getProject().selectedTrackId,
            expectedFocusedTrackId: secondTrack.id,
            activeBufferIsFocusedTrack: state.audioBuffer === secondTrack.audioBuffer,
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            pauseTime: state.pauseTime,
            zoomLevel: state.zoomLevel,
            scrollOffset: state.scrollOffset,
            firstTrackSamples: Array.from(project.getTracks()[0].audioBuffer.getChannelData(0)),
            secondTrackSamples: Array.from(secondTrack.audioBuffer.getChannelData(0)),
            expectedFirstTrackSamples: firstTrackSamples,
            expectedSecondTrackSamples: secondTrackSamples,
        };
    });

    expect(result).toMatchObject({
        selectedTrackId: result.expectedFocusedTrackId,
        activeBufferIsFocusedTrack: true,
        selectionStart: 0.125,
        selectionEnd: 0.375,
        pauseTime: 0.25,
        zoomLevel: 4,
        scrollOffset: 12,
    });
    expect(result.firstTrackSamples).toEqual(result.expectedFirstTrackSamples);
    expect(result.secondTrackSamples).toEqual(result.expectedSecondTrackSamples);
});

test('track rows reorder and resize without changing track audio or selection', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Track Layout Interaction');

        const first = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        first.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        const firstTrack = project.addAudioTrack(first, 'First');
        const secondTrack = project.addTrack('Second');
        const second = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        second.getChannelData(0).set([-0.5, 0.25, -0.125, 0.75]);
        second.getChannelData(1).set([0.25, -0.75, 0.5, -0.25]);
        project.selectTrack(secondTrack.id);
        project.addAudioTrack(second, 'Second');
        project.setTrackHeight(firstTrack.id, 260);
        project.setTrackHeight(secondTrack.id, 260);
        project.selectTrack(firstTrack.id);

        return {
            firstId: firstTrack.id,
            secondId: secondTrack.id,
            firstSamples: Array.from(first.getChannelData(0)),
            secondSamples: Array.from(second.getChannelData(0)),
        };
    });

    const firstRow = page.locator(`[data-track-id="${setup.firstId}"]`);
    const secondRow = page.locator(`[data-track-id="${setup.secondId}"]`);
    await firstRow.focus();
    await expect(firstRow).toHaveCSS('height', '260px');
    await expect(secondRow).toHaveCSS('height', '260px');
    await expect(firstRow).toBeFocused();

    const dragHandle = page.getByRole('button', { name: 'Drag to reorder track First' });
    const handleBounds = await dragHandle.boundingBox();
    const secondBounds = await secondRow.boundingBox();
    if (!handleBounds || !secondBounds) throw new Error('Track drag targets are not visible.');
    await page.mouse.move(handleBounds.x + handleBounds.width / 2, handleBounds.y + handleBounds.height / 2);
    await page.mouse.down();
    await page.mouse.move(secondBounds.x + secondBounds.width / 2, secondBounds.y + secondBounds.height * 0.75, { steps: 8 });
    await expect(secondRow).toHaveClass(/daw-track-row-drop-after/);
    await page.mouse.up();

    await expect(page.locator('.daw-track-row').nth(0)).toHaveAttribute('data-track-id', setup.secondId);
    await expect(page.locator('.daw-track-row').nth(1)).toHaveAttribute('data-track-id', setup.firstId);
    await expect(firstRow).toBeFocused();

    const resizeHandle = firstRow.getByRole('separator', { name: 'Resize track First height' });
    await resizeHandle.scrollIntoViewIfNeeded();
    const resizeBounds = await resizeHandle.boundingBox();
    if (!resizeBounds) throw new Error('Track resize handle is not visible.');
    const rowBounds = await firstRow.boundingBox();
    const resizeTarget = await page.evaluate(
        ({ x, y }) => {
            const element = document.elementFromPoint(x, y);
            return { tag: element?.tagName ?? 'none', className: element?.className?.toString() ?? 'no target' };
        },
        { x: resizeBounds.x + resizeBounds.width / 2, y: resizeBounds.y + resizeBounds.height / 2 },
    );
    expect(resizeTarget.className, JSON.stringify({ resizeBounds, rowBounds, resizeTarget })).toContain('track-height-resize-handle');
    await page.mouse.move(resizeBounds.x + resizeBounds.width / 2, resizeBounds.y + resizeBounds.height / 2);
    await page.mouse.down();
    await page.mouse.move(resizeBounds.x + resizeBounds.width / 2, resizeBounds.y + resizeBounds.height / 2 + 60, { steps: 6 });
    await expect(firstRow).toHaveCSS('height', '320px');
    await page.keyboard.press('Escape');
    await page.mouse.up();
    await expect(firstRow).toHaveCSS('height', '260px');

    await resizeHandle.focus();
    await page.keyboard.press('ArrowUp');
    await expect(firstRow).toHaveCSS('height', '270px');

    const after = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const tracks = project.getTracks();
        return {
            focusedTrackId: project.getProject().focusedTrackId,
            selectedTrackIds: tracks.filter((track) => track.isSelected).map((track) => track.id),
            tracks: tracks.map((track) => ({
                id: track.id,
                height: track.height,
                samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
            })),
        };
    });
    expect(after.focusedTrackId).toBe(setup.firstId);
    expect(after.selectedTrackIds).toEqual([setup.firstId]);
    expect(after.tracks).toEqual([
        { id: setup.secondId, height: 260, samples: setup.secondSamples },
        { id: setup.firstId, height: 270, samples: setup.firstSamples },
    ]);

    const heightBounds = await page.evaluate(async (trackId) => {
        const project = await import('/src/ts/project.ts');
        project.setTrackHeight(trackId, project.MIN_TRACK_HEIGHT - 1);
        const minimum = project.getTracks().find((track) => track.id === trackId)?.height;
        project.setTrackHeight(trackId, project.MAX_TRACK_HEIGHT + 1);
        const maximum = project.getTracks().find((track) => track.id === trackId)?.height;
        return { minimum, maximum };
    }, setup.firstId);
    expect(heightBounds).toEqual({ minimum: 220, maximum: 800 });
    await expect(firstRow).toHaveCSS('height', '800px');
});

test('stereo channel height ratios remain independent per track', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Independent Channel Heights');
        const firstBuffer = state.audioCtx.createBuffer(2, 8, state.audioCtx.sampleRate);
        firstBuffer.getChannelData(0).fill(0.25);
        firstBuffer.getChannelData(1).fill(-0.25);
        const first = project.addAudioTrack(firstBuffer, 'First Stereo');

        const second = project.addTrack('Second Stereo');
        const secondBuffer = state.audioCtx.createBuffer(2, 8, state.audioCtx.sampleRate);
        secondBuffer.getChannelData(0).fill(-0.5);
        secondBuffer.getChannelData(1).fill(0.5);
        project.selectTrack(second.id);
        project.addAudioTrack(secondBuffer, 'Second Stereo');
        project.setTrackHeight(first.id, 260);
        project.setTrackHeight(second.id, 260);
        project.selectTrack(first.id);

        return {
            firstId: first.id,
            secondId: second.id,
            firstSamples: Array.from(firstBuffer.getChannelData(0)),
            secondSamples: Array.from(secondBuffer.getChannelData(0)),
        };
    });

    const dragDividerTo = async (trackId, ratioChange) => {
        const row = page.locator(`[data-track-id="${trackId}"]`);
        const canvas = row.locator('canvas');
        await expect(canvas).toBeVisible();
        const bounds = await canvas.boundingBox();
        if (!bounds) throw new Error('Stereo waveform is not visible.');
        const x = bounds.x + bounds.width / 2;
        const y = bounds.y + bounds.height / 2;
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x, y + bounds.height * ratioChange, { steps: 6 });
        await page.mouse.up();
    };

    await dragDividerTo(setup.firstId, 0.12);
    await expect.poll(() => page.evaluate(async (id) => (await import('/src/ts/project.ts')).getTracks().find((track) => track.id === id)?.channelSplitRatio, setup.firstId)).toBeGreaterThan(0.6);

    await page.getByRole('button', { name: 'Select Second Stereo from track controls' }).click();
    await dragDividerTo(setup.secondId, -0.12);
    await expect.poll(() => page.evaluate(async (id) => (await import('/src/ts/project.ts')).getTracks().find((track) => track.id === id)?.channelSplitRatio, setup.secondId)).toBeLessThan(0.4);

    await page.getByRole('button', { name: 'Select First Stereo from track controls' }).click();
    const ratios = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => ({
            id: track.id,
            ratio: track.channelSplitRatio,
            samples: Array.from(track.audioBuffer.getChannelData(0)),
        }));
    });

    expect(ratios).toEqual([
        { id: setup.firstId, ratio: expect.any(Number), samples: setup.firstSamples },
        { id: setup.secondId, ratio: expect.any(Number), samples: setup.secondSamples },
    ]);
    expect(ratios[0].ratio).toBeGreaterThan(0.6);
    expect(ratios[1].ratio).toBeLessThan(0.4);
});

test('additional import preserves track audio with chronological cross-track undo', async ({ page, browser }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Multitrack Round Trip');
        const first = state.audioCtx.createBuffer(1, 4, state.audioCtx.sampleRate);
        first.getChannelData(0).set([0.125, -0.25, 0.5, -0.75]);
        state.setAudioBuffer(first);
        project.updateTrackProperties('track-1', { name: 'First Mono' });
        return state.audioCtx.sampleRate;
    });

    const leftSamples = [-16384, 8192, 24576, -8192];
    const rightSamples = [8192, -24576, 4096, 16384];
    const chooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'Second Stereo.wav',
        mimeType: 'audio/wav',
        buffer: makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples),
    });

    await expect(page.locator('.daw-track-row[data-has-audio="true"]')).toHaveCount(2);
    await expect(page.getByRole('button', { name: 'Select track Second Stereo' })).toHaveAttribute('aria-pressed', 'true');
    const imported = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            tracks: project.getTracks().map((track) => ({
                id: track.id,
                name: track.name,
                sampleRate: track.audioBuffer?.sampleRate,
                channels: track.audioBuffer?.numberOfChannels,
                samples: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : null,
            })),
            selectedTrackId: project.getProject().selectedTrackId,
            activeSamples: Array.from(state.audioBuffer.getChannelData(0)),
        };
    });
    expect(imported.tracks.map(({ name, channels }) => ({ name, channels }))).toEqual([
        { name: 'First Mono', channels: 1 },
        { name: 'Second Stereo', channels: 2 },
    ]);
    expect(imported.tracks[0].samples).toEqual([[0.125, -0.25, 0.5, -0.75]]);
    expect(imported.tracks[1].samples).toHaveLength(2);
    for (let frame = 0; frame < leftSamples.length; frame++) {
        expect(imported.tracks[1].samples[0][frame]).toBeCloseTo(leftSamples[frame] / 32768, 3);
        expect(imported.tracks[1].samples[1][frame]).toBeCloseTo(rightSamples[frame] / 32768, 3);
    }
    expect(imported.tracks.map((track) => track.sampleRate)).toEqual([sampleRate, sampleRate]);
    expect(imported.selectedTrackId).toBe(imported.tracks[1].id);
    expect(imported.activeSamples).toEqual(imported.tracks[1].samples[0]);

    const editResult = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const firstId = project.getTracks()[0].id;
        const secondId = project.getTracks()[1].id;
        const firstBefore = Array.from(project.getTracks()[0].audioBuffer.getChannelData(0));

        state.setSelectionStart(1 / state.audioBuffer.sampleRate);
        state.setSelectionEnd(3 / state.audioBuffer.sampleRate);
        editing.cutSelection();
        const secondAfterCut = Array.from(state.audioBuffer.getChannelData(0));
        const firstAfterSecondEdit = Array.from(project.getTracks()[0].audioBuffer.getChannelData(0));

        project.selectTrack(firstId);
        state.setSelectionStart(0);
        state.setSelectionEnd(1 / state.audioBuffer.sampleRate);
        editing.cutSelection();
        const firstAfterCut = Array.from(state.audioBuffer.getChannelData(0));
        project.selectTrack(secondId);
        const undoCount = state.undoHistory.length;
        editing.undo();
        const firstAfterUndo = Array.from(project.getTracks()[0].audioBuffer.getChannelData(0));
        const secondAfterUndoingFirst = Array.from(project.getTracks()[1].audioBuffer.getChannelData(0));
        editing.redo();
        const firstAfterRedo = Array.from(project.getTracks()[0].audioBuffer.getChannelData(0));
        const secondAfterRedo = Array.from(state.audioBuffer.getChannelData(0));
        editing.undo();
        editing.undo();

        return {
            firstBefore,
            firstAfterSecondEdit,
            firstAfterCut,
            firstAfterUndo,
            secondAfterUndoingFirst,
            firstAfterRedo,
            secondAfterCut,
            secondAfterRedo,
            secondAfterUndo: Array.from(state.audioBuffer.getChannelData(0)),
            undoCount,
        };
    });
    expect(editResult.firstAfterSecondEdit).toEqual(editResult.firstBefore);
    expect(editResult.firstAfterCut).toEqual(editResult.firstBefore.slice(1));
    expect(editResult.secondAfterCut).toEqual(imported.tracks[1].samples[0].filter((_, index) => index !== 1 && index !== 2));
    expect(editResult.undoCount).toBe(2);
    expect(editResult.firstAfterUndo).toEqual(editResult.firstBefore);
    expect(editResult.secondAfterUndoingFirst).toEqual(editResult.secondAfterCut);
    expect(editResult.firstAfterRedo).toEqual(editResult.firstAfterCut);
    expect(editResult.secondAfterRedo).toEqual(editResult.secondAfterCut);
    expect(editResult.secondAfterUndo).toEqual(imported.tracks[1].samples[0]);

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const bytes = await readDownload(await downloadPromise);
    expect(bytes.readUInt32LE(8)).toBe(2);

    const malformedBytes = malformedMediaOffset(bytes);
    let invalidProjectDialog = '';
    page.once('dialog', async (dialog) => {
        invalidProjectDialog = dialog.message();
        await dialog.accept();
    });
    const invalidOpenChooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const invalidOpenChooser = await invalidOpenChooserPromise;
    await invalidOpenChooser.setFiles({ name: 'invalid-multitrack.needle', mimeType: 'application/octet-stream', buffer: malformedBytes });
    await expect(page.locator('input[name="project-file"]')).toHaveCount(0);
    expect(invalidProjectDialog).toBe('Failed to load project file.');
    const stateAfterInvalidOpen = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            title: project.getProject().title,
            tracks: project.getTracks().map((track) => ({
                id: track.id,
                samples: Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))),
            })),
            activeSamples: Array.from(state.audioBuffer.getChannelData(0)),
        };
    });
    expect(stateAfterInvalidOpen.title).toBe('Multitrack Round Trip');
    expect(stateAfterInvalidOpen.tracks.map((track) => track.samples)).toEqual([imported.tracks[0].samples, imported.tracks[1].samples]);
    expect(stateAfterInvalidOpen.activeSamples).toEqual(imported.tracks[1].samples[0]);

    const reopenedPage = await browser.newPage();
    await reopenedPage.goto('/');
    await reopenedPage.getByRole('button', { name: 'Continue Session' }).click();
    await reopenedPage.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    const openChooserPromise = reopenedPage.waitForEvent('filechooser');
    await reopenedPage.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const openChooser = await openChooserPromise;
    await openChooser.setFiles({ name: 'multitrack.needle', mimeType: 'application/octet-stream', buffer: bytes });
    await expect.poll(() => reopenedPage.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Multitrack Round Trip');

    const restored = await reopenedPage.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            tracks: project.getTracks().map((track) => ({
                id: track.id,
                name: track.name,
                sampleRate: track.audioBuffer?.sampleRate,
                channels: track.audioBuffer?.numberOfChannels,
                samples: track.audioBuffer ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel))) : null,
            })),
            selectedTrackId: project.getProject().selectedTrackId,
            activeSamples: state.audioBuffer ? Array.from(state.audioBuffer.getChannelData(0)) : null,
        };
    });
    expect(restored.tracks.map(({ id, name, sampleRate: rate, channels, samples }) => ({ id, name, sampleRate: rate, channels, samples }))).toEqual([
        { id: imported.tracks[0].id, name: 'First Mono', sampleRate, channels: 1, samples: [editResult.firstBefore] },
        { id: imported.tracks[1].id, name: 'Second Stereo', sampleRate, channels: 2, samples: [imported.tracks[1].samples[0], imported.tracks[1].samples[1]] },
    ]);
    expect(restored.selectedTrackId).toBe(imported.tracks[1].id);
    expect(restored.activeSamples).toEqual(imported.tracks[1].samples[0]);
    await reopenedPage.close();
});

async function readDownload(download) {
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    return Buffer.concat(chunks);
}

function malformedMediaOffset(bytes) {
    const manifestLength = bytes.readUInt32LE(12);
    const manifest = JSON.parse(bytes.subarray(16, 16 + manifestLength).toString('utf8'));
    manifest.media[1].byteOffset = 0;
    const manifestBytes = Buffer.from(JSON.stringify(manifest));
    const header = Buffer.alloc(16);
    Buffer.from('NDWPROJ\0').copy(header);
    header.writeUInt32LE(2, 8);
    header.writeUInt32LE(manifestBytes.length, 12);
    return Buffer.concat([header, manifestBytes, bytes.subarray(16 + manifestLength)]);
}
