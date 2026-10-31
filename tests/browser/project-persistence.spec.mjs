import { expect, test } from '@playwright/test';

test('version 1 single-track audio projects remain readable', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 0.1, 4096);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Version One Compatibility'));
    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({ name: 'version-one-source.wav', mimeType: 'audio/wav', buffer: wave });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioBuffer?.length ?? 0)).toBe(sampleCount);

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const versionTwoBytes = await readDownload(await downloadPromise);
    expect(versionTwoBytes.readUInt32LE(8)).toBe(2);
    const versionOneBytes = Buffer.from(versionTwoBytes);
    versionOneBytes.writeUInt32LE(1, 8);

    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'version-one.needle', mimeType: 'application/octet-stream', buffer: versionOneBytes });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Version One Compatibility');

    const restored = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            trackCount: project.getTracks().length,
            mediaId: project.getTracks()[0].mediaId,
            channels: state.audioBuffer?.numberOfChannels,
            frames: state.audioBuffer?.length,
            sample: state.audioBuffer?.getChannelData(0)[0],
        };
    });
    expect(restored).toMatchObject({
        trackCount: 1,
        mediaId: 'media-track-1',
        channels: 1,
        frames: sampleCount,
    });
    expect(restored.sample).toBeCloseTo(0.125, 4);
});

test('track heights and stereo channel proportions survive a project round trip', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Track Layout Persistence');

        const firstBuffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        firstBuffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        firstBuffer.getChannelData(1).set([-0.5, 0.375, -0.25, 0.125]);
        const first = project.addAudioTrack(firstBuffer, 'First Stereo');

        const second = project.addTrack('Second Stereo');
        const secondBuffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        secondBuffer.getChannelData(0).set([-0.75, 0.5, -0.25, 0.125]);
        secondBuffer.getChannelData(1).set([0.25, -0.125, 0.5, -0.75]);
        project.selectTrack(second.id);
        project.addAudioTrack(secondBuffer, 'Second Stereo');
        project.setTrackHeight(first.id, 420);
        project.setTrackChannelSplitRatio(first.id, 0.68);
        project.setTrackHeight(second.id, 280);
        project.setTrackChannelSplitRatio(second.id, 0.32);
        project.updateTrackProperties(second.id, { gainDb: -7, pan: 0.25, muted: true, soloed: true });

        return {
            firstId: first.id,
            secondId: second.id,
            firstSamples: Array.from(firstBuffer.getChannelData(0)),
            secondSamples: Array.from(secondBuffer.getChannelData(0)),
        };
    });

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const projectBytes = await readDownload(await downloadPromise);
    const manifestLength = projectBytes.readUInt32LE(12);
    const manifest = JSON.parse(projectBytes.subarray(16, 16 + manifestLength).toString('utf8'));
    expect(manifest.project.tracks.map(({ id, height, channelSplitRatio }) => ({ id, height, channelSplitRatio }))).toEqual([
        { id: setup.firstId, height: 420, channelSplitRatio: 0.68 },
        { id: setup.secondId, height: 280, channelSplitRatio: 0.32 },
    ]);

    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'track-layout.needle', mimeType: 'application/octet-stream', buffer: projectBytes });

    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Track Layout Persistence');
    const restored = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => ({
            id: track.id,
            height: track.height,
            channelSplitRatio: track.channelSplitRatio,
            channels: track.audioBuffer?.numberOfChannels,
            samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
        }));
    });

    const activeControls = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            channelSplitRatio: state.channelSplitRatio,
            gainDb: state.trackGainDb,
            pan: state.trackPan,
            muted: state.isMuted,
            soloed: state.isSoloed,
        };
    });
    expect(activeControls).toEqual({ channelSplitRatio: 0.32, gainDb: -7, pan: 0.25, muted: true, soloed: true });

    expect(restored).toEqual([
        { id: setup.firstId, height: 420, channelSplitRatio: 0.68, channels: 2, samples: setup.firstSamples },
        { id: setup.secondId, height: 280, channelSplitRatio: 0.32, channels: 2, samples: setup.secondSamples },
    ]);
});

test('split stereo mono tracks preserve samples, panning, identity, and offsets in .needle files', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });

    const setup = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Stereo Split Persistence');
        const buffer = state.audioCtx.createBuffer(2, 4, state.audioCtx.sampleRate);
        buffer.getChannelData(0).set([0.125, -0.25, 0.375, -0.5]);
        buffer.getChannelData(1).set([-0.75, 0.5, -0.125, 0.25]);
        const track = project.getTracks()[0];
        project.renameTrack(track.id, 'Round Trip');
        project.updateTrackProperties(track.id, { startOffset: 0.375, gainDb: -5 });
        state.setAudioBuffer(buffer);
        project.splitStereoTrackToPannedMono(track.id);
        return {
            ids: project.getTracks().map((entry) => entry.id),
            samples: project.getTracks().map((entry) => Array.from(entry.audioBuffer.getChannelData(0))),
        };
    });

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const projectBytes = await readDownload(await downloadPromise);
    expect(projectBytes.readUInt32LE(8)).toBe(2);

    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'split-stereo.needle', mimeType: 'application/octet-stream', buffer: projectBytes });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Stereo Split Persistence');

    const restored = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getTracks().map((track) => ({
            id: track.id,
            name: track.name,
            pan: track.pan,
            gainDb: track.gainDb,
            startOffset: track.startOffset,
            channels: track.audioBuffer?.numberOfChannels,
            samples: track.audioBuffer ? Array.from(track.audioBuffer.getChannelData(0)) : [],
        }));
    });
    expect(restored).toEqual([
        {
            id: setup.ids[0],
            name: 'Round Trip Left',
            pan: -1,
            gainDb: -5,
            startOffset: 0.375,
            channels: 1,
            samples: setup.samples[0],
        },
        {
            id: setup.ids[1],
            name: 'Round Trip Right',
            pan: 1,
            gainDb: -5,
            startOffset: 0.375,
            channels: 1,
            samples: setup.samples[1],
        },
    ]);
});

test('opening a project with no tracks preserves the current project', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const originalProject = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Unsaved Work');
        project.updateTrackProperties('track-1', { startOffset: 4.25 });
        project.addTrack('Keep this track');
        return structuredClone(project.getProject());
    });

    let dialogMessage = null;
    page.on('dialog', async (dialog) => {
        dialogMessage = dialog.message();
        await dialog.accept();
    });

    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'empty-project.needle',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify({ project: { tracks: [] } })),
    });

    await expect(page.locator('input[name="project-file"]')).toHaveCount(0);
    const projectAfterOpenAttempt = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getProject();
    });

    expect(projectAfterOpenAttempt).toEqual(originalProject);
    expect(dialogMessage).toBe('Invalid Needle DAW project file.');
});

test('save and fresh-page reopen preserves sample-accurate stereo cut output', async ({ page, browser }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const leftSamples = [-16384, -8192, 0, 8192, 16384, 24576, -24576, 12345];
    const rightSamples = [8192, -16384, 24576, -32768, 1, -1, 4096, -12345];
    const { wave, sampleCount } = makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Edited Project Round Trip'));

    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({ name: 'cut-source.wav', mimeType: 'audio/wav', buffer: wave });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(sampleCount);

    const setupAndCut = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const clipOffset = 0.375;
        const firstCutSample = 2;
        const endCutSample = 5;

        const originalChannels = Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel)));
        state.setTrackStartOffset(clipOffset);
        project.updateTrackProperties('track-1', { startOffset: clipOffset });
        state.setSelectionStart(clipOffset + firstCutSample / state.audioBuffer.sampleRate);
        state.setSelectionEnd(clipOffset + endCutSample / state.audioBuffer.sampleRate);
        editing.cutSelection();

        return {
            sampleRate: state.audioBuffer.sampleRate,
            originalChannels,
            channelData: Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel))),
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            pauseTime: state.pauseTime,
            trackStartOffset: state.trackStartOffset,
            mediaId: project.getProject().tracks[0].mediaId,
        };
    });
    const expectedChannels = setupAndCut.originalChannels.map((samples) => [...samples.slice(0, 2), ...samples.slice(5)]);
    const cutPoint = 0.375 + 2 / sampleRate;
    expect(setupAndCut.channelData).toEqual(expectedChannels);
    expect(setupAndCut.sampleRate).toBe(sampleRate);
    expect(setupAndCut.trackStartOffset).toBe(0.375);
    expect(setupAndCut.selectionStart).toBe(cutPoint);
    expect(setupAndCut.selectionEnd).toBe(cutPoint);
    expect(setupAndCut.pauseTime).toBe(cutPoint);
    expect(setupAndCut.mediaId).toBe('media-track-1');

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const savedBytes = await readDownload(await downloadPromise);
    expect(savedBytes.subarray(0, 8)).toEqual(Buffer.from('NDWPROJ\0'));
    expect(savedBytes.readUInt32LE(8)).toBe(2);

    const reopenedPage = await browser.newPage();
    await reopenedPage.goto('/');
    await reopenedPage.getByRole('button', { name: 'Continue Session' }).click();
    await reopenedPage.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await reopenedPage.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    const openChooserPromise = reopenedPage.waitForEvent('filechooser');
    await reopenedPage.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const openChooser = await openChooserPromise;
    await openChooser.setFiles({
        name: 'edited-project.needle',
        mimeType: 'application/octet-stream',
        buffer: savedBytes,
    });

    await expect
        .poll(() =>
            reopenedPage.evaluate(async () => {
                const project = await import('/src/ts/project.ts');
                return project.getProject().title;
            }),
        )
        .toBe('Edited Project Round Trip');
    const restored = await reopenedPage.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            project: project.getProject(),
            sampleRate: state.audioBuffer?.sampleRate,
            channels: state.audioBuffer?.numberOfChannels,
            frames: state.audioBuffer?.length,
            trackStartOffset: state.trackStartOffset,
            channelData: state.audioBuffer ? Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel))) : null,
        };
    });
    expect(restored.project.tracks[0].mediaId).toBe('media-track-1');
    expect(restored.project.tracks[0].startOffset).toBe(0.375);
    expect(restored.trackStartOffset).toBe(0.375);
    expect(restored.sampleRate).toBe(sampleRate);
    expect(restored.channels).toBe(2);
    expect(restored.frames).toBe(sampleCount - 3);
    expect(restored.channelData).toEqual(expectedChannels);
    await reopenedPage.close();
});

function makePcm16Wave(sampleRate, durationSeconds, sampleValue) {
    const sampleCount = Math.round(sampleRate * durationSeconds);
    const wave = Buffer.alloc(44 + sampleCount * 2);

    wave.write('RIFF', 0);
    wave.writeUInt32LE(wave.length - 8, 4);
    wave.write('WAVE', 8);
    wave.write('fmt ', 12);
    wave.writeUInt32LE(16, 16);
    wave.writeUInt16LE(1, 20);
    wave.writeUInt16LE(1, 22);
    wave.writeUInt32LE(sampleRate, 24);
    wave.writeUInt32LE(sampleRate * 2, 28);
    wave.writeUInt16LE(2, 32);
    wave.writeUInt16LE(16, 34);
    wave.write('data', 36);
    wave.writeUInt32LE(sampleCount * 2, 40);
    for (let index = 0; index < sampleCount; index++) {
        wave.writeInt16LE(sampleValue, 44 + index * 2);
    }

    return { wave, sampleCount };
}

function makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples) {
    const sampleCount = leftSamples.length;
    if (rightSamples.length !== sampleCount) throw new Error('Channel lengths must match');
    const wave = Buffer.alloc(44 + sampleCount * 4);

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
    wave.writeUInt32LE(sampleCount * 4, 40);
    for (let index = 0; index < sampleCount; index++) {
        wave.writeInt16LE(leftSamples[index], 44 + index * 4);
        wave.writeInt16LE(rightSamples[index], 46 + index * 4);
    }

    return { wave, sampleCount };
}

async function readDownload(download) {
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) {
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
}

test('stereo paste inserts and replaces exact sample ranges with undo, redo, and persistence', async ({ page, browser }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const leftSamples = [-16384, -8192, 0, 8192, 16384, 24576, -24576, 12345];
    const rightSamples = [8192, -16384, 24576, -32768, 1, -1, 4096, -12345];
    const { wave, sampleCount } = makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Paste Project Round Trip'));

    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({ name: 'paste-source.wav', mimeType: 'audio/wav', buffer: wave });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(sampleCount);

    const operations = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const clipOffset = 0.375;
        const sampleTime = (index) => clipOffset + index / state.audioBuffer.sampleRate;
        const channels = () => Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel)));
        const timeline = () => ({
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            pauseTime: state.pauseTime,
            trackStartOffset: state.trackStartOffset,
        });
        const originalChannels = channels();

        state.setTrackStartOffset(clipOffset);
        project.updateTrackProperties('track-1', { startOffset: clipOffset });

        state.setSelectionStart(sampleTime(1));
        state.setSelectionEnd(sampleTime(4));
        editing.copySelection();
        state.setSelectionStart(sampleTime(6));
        state.setSelectionEnd(sampleTime(6));
        state.setPauseTime(sampleTime(6));
        editing.paste();
        const insertedChannels = channels();
        const insertedTimeline = timeline();

        editing.undo();
        const insertionUndo = { channels: channels(), ...timeline() };
        editing.redo();
        const insertionRedo = { channels: channels(), ...timeline() };

        state.setSelectionStart(sampleTime(2));
        state.setSelectionEnd(sampleTime(4));
        editing.paste();
        const replacedChannels = channels();
        const replacedTimeline = timeline();

        editing.undo();
        const replacementUndo = { channels: channels(), ...timeline() };
        editing.redo();
        const replacementRedo = { channels: channels(), ...timeline() };

        return {
            sampleRate: state.audioBuffer.sampleRate,
            originalChannels,
            insertedChannels,
            insertedTimeline,
            insertionUndo,
            insertionRedo,
            replacedChannels,
            replacedTimeline,
            replacementUndo,
            replacementRedo,
            project: project.getProject(),
        };
    });

    const insertedChannels = operations.originalChannels.map((samples) => [...samples.slice(0, 6), ...samples.slice(1, 4), ...samples.slice(6)]);
    const replacedChannels = insertedChannels.map((samples) => [...samples.slice(0, 2), ...samples.slice(1, 4), ...samples.slice(4)]);
    const insertedSelection = [0.375 + 6 / sampleRate, 0.375 + 9 / sampleRate];
    const replacementSelection = [0.375 + 2 / sampleRate, 0.375 + 5 / sampleRate];

    expect(operations.sampleRate).toBe(sampleRate);
    expect(operations.originalChannels).toHaveLength(2);
    expect(operations.originalChannels[0]).not.toEqual(operations.originalChannels[1]);
    expect(operations.insertedChannels).toEqual(insertedChannels);
    expect(operations.insertedChannels[0].length).toBe(sampleCount + 3);
    expect(operations.insertedTimeline).toEqual({
        selectionStart: insertedSelection[0],
        selectionEnd: insertedSelection[1],
        pauseTime: insertedSelection[1],
        trackStartOffset: 0.375,
    });
    expect(operations.insertionUndo).toEqual({
        channels: operations.originalChannels,
        selectionStart: insertedSelection[0],
        selectionEnd: insertedSelection[0],
        pauseTime: insertedSelection[0],
        trackStartOffset: 0.375,
    });
    expect(operations.insertionRedo).toEqual({
        channels: insertedChannels,
        ...operations.insertedTimeline,
    });
    expect(operations.replacedChannels).toEqual(replacedChannels);
    expect(operations.replacedChannels[0].length).toBe(sampleCount + 4);
    expect(operations.replacedTimeline).toEqual({
        selectionStart: replacementSelection[0],
        selectionEnd: replacementSelection[1],
        pauseTime: replacementSelection[1],
        trackStartOffset: 0.375,
    });
    expect(operations.replacementUndo).toEqual({
        channels: insertedChannels,
        selectionStart: 0.375 + 2 / sampleRate,
        selectionEnd: 0.375 + 4 / sampleRate,
        pauseTime: insertedSelection[1],
        trackStartOffset: 0.375,
    });
    expect(operations.replacementRedo).toEqual({
        channels: replacedChannels,
        ...operations.replacedTimeline,
    });
    expect(operations.project.tracks[0].mediaId).toBe('media-track-1');

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const savedBytes = await readDownload(await downloadPromise);

    const reopenedPage = await browser.newPage();
    await reopenedPage.goto('/');
    await reopenedPage.getByRole('button', { name: 'Continue Session' }).click();
    await reopenedPage.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await reopenedPage.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    const openChooserPromise = reopenedPage.waitForEvent('filechooser');
    await reopenedPage.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const openChooser = await openChooserPromise;
    await openChooser.setFiles({
        name: 'pasted-project.needle',
        mimeType: 'application/octet-stream',
        buffer: savedBytes,
    });

    await expect
        .poll(() =>
            reopenedPage.evaluate(async () => {
                const project = await import('/src/ts/project.ts');
                return project.getProject().title;
            }),
        )
        .toBe('Paste Project Round Trip');
    const persisted = await reopenedPage.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            project: project.getProject(),
            sampleRate: state.audioBuffer?.sampleRate,
            channels: state.audioBuffer ? Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel))) : null,
            trackStartOffset: state.trackStartOffset,
        };
    });
    expect(persisted.project.tracks[0].mediaId).toBe('media-track-1');
    expect(persisted.project.tracks[0].startOffset).toBe(0.375);
    expect(persisted.sampleRate).toBe(sampleRate);
    expect(persisted.channels).toEqual(replacedChannels);
    expect(persisted.trackStartOffset).toBe(0.375);
    await reopenedPage.close();
});

test('project save and fresh-page reopen preserves exact stereo audio samples', async ({ page, browser }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const leftSamples = [-16384, -8192, 0, 8192, 16384, 24576, -24576, 12345];
    const rightSamples = [8192, -16384, 24576, -32768, 1, -1, 4096, -12345];
    const { wave, sampleCount } = makeStereoPcm16Wave(sampleRate, leftSamples, rightSamples);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Audio Round Trip'));
    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({
        name: 'project-audio.wav',
        mimeType: 'audio/wav',
        buffer: wave,
    });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(sampleCount);
    const expectedChannels = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel)));
    });
    const importedMediaId = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getProject().tracks[0].mediaId;
    });
    expect(importedMediaId).toBe('media-track-1');

    await page.evaluate(async () => (await import('/src/ts/project.ts')).updateTrackProperties('track-1', { startOffset: 2.5 }));
    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const download = await downloadPromise;
    const savedProjectBytes = await readDownload(download);
    expect(savedProjectBytes.subarray(0, 8)).toEqual(Buffer.from('NDWPROJ\0'));
    expect(savedProjectBytes.readUInt32LE(8)).toBe(2);

    const reopenedPage = await browser.newPage();
    await reopenedPage.goto('/');
    await reopenedPage.getByRole('button', { name: 'Continue Session' }).click();
    await reopenedPage.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await reopenedPage.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const openChooserPromise = reopenedPage.waitForEvent('filechooser');
    await reopenedPage.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const openChooser = await openChooserPromise;
    await openChooser.setFiles({
        name: 'audio-round-trip.needle',
        mimeType: 'application/octet-stream',
        buffer: savedProjectBytes,
    });

    await expect
        .poll(() =>
            reopenedPage.evaluate(async () => {
                const project = await import('/src/ts/project.ts');
                return project.getProject().title;
            }),
        )
        .toBe('Audio Round Trip');

    const restored = await reopenedPage.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            project: project.getProject(),
            sampleRate: state.audioBuffer?.sampleRate,
            channelData: state.audioBuffer ? Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) => Array.from(state.audioBuffer.getChannelData(channel))) : null,
        };
    });
    expect(restored.project.tracks[0].mediaId).toBe('media-track-1');
    expect(restored.project.tracks[0].startOffset).toBe(2.5);
    expect(restored.sampleRate).toBe(sampleRate);
    expect(restored.channelData).toEqual(expectedChannels);
    await reopenedPage.close();
});

test('legacy metadata projects still load and clear stale audio', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 0.1, 8192);
    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({ name: 'legacy-source.wav', mimeType: 'audio/wav', buffer: wave });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(sampleCount);

    const legacyProject = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Legacy Metadata Project');
        project.updateTrackProperties('track-1', { startOffset: 2.5 });
        return structuredClone(project.getProject());
    });
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setTrackStartOffset(9);
        state.setUndoHistory([]);
        state.setRedoHistory([]);
    });

    const messages = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.accept();
    });
    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'legacy-project.needle',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify({ needleDawVersion: '1.0.0', project: legacyProject })),
    });

    await expect
        .poll(() =>
            page.evaluate(async () => {
                const project = await import('/src/ts/project.ts');
                return project.getProject().title;
            }),
        )
        .toBe('Legacy Metadata Project');
    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            project: project.getProject(),
            audioBuffer: state.audioBuffer,
            trackStartOffset: state.trackStartOffset,
            undoCount: state.undoHistory.length,
            redoCount: state.redoHistory.length,
        };
    });
    expect(result.project.tracks[0].startOffset).toBe(2.5);
    expect(result.audioBuffer).toBeNull();
    expect(result.trackStartOffset).toBe(0);
    expect(result.undoCount).toBe(0);
    expect(result.redoCount).toBe(0);
    expect(messages).toEqual(['Project loaded without audio samples. Import the source audio to continue.']);
});

test('truncated and unsupported project files preserve the active project and audio', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 0.1, 8192);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Keep Active Project'));
    const importChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const importChooser = await importChooserPromise;
    await importChooser.setFiles({ name: 'active-source.wav', mimeType: 'audio/wav', buffer: wave });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(sampleCount);
    const original = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.updateTrackProperties('track-1', { startOffset: 3.25 });
        project.associatePrimaryTrackWithAudio();
        return {
            project: {
                ...project.getProject(),
                tracks: project.getTracks().map(({ audioBuffer: _audioBuffer, ...track }) => track),
            },
            samples: Array.from(state.audioBuffer.getChannelData(0)),
        };
    });

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const validProjectFile = await readDownload(await downloadPromise);
    const truncatedPayload = Buffer.from(validProjectFile.subarray(0, validProjectFile.length - 1));
    const unsupportedVersion = Buffer.from(validProjectFile);
    unsupportedVersion.writeUInt32LE(3, 8);
    const mismatchedMediaReference = Buffer.from(validProjectFile);
    const mediaIdMarker = Buffer.from('"mediaId":"media-track-1"');
    const mediaIdOffset = mismatchedMediaReference.indexOf(mediaIdMarker, 16);
    expect(mediaIdOffset).toBeGreaterThan(16);
    mismatchedMediaReference[mediaIdOffset + mediaIdMarker.length - 2] = '2'.charCodeAt(0);
    const invalidFiles = [
        { name: 'truncated.needle', buffer: Buffer.from('NDWPROJ\0') },
        { name: 'truncated-payload.needle', buffer: truncatedPayload },
        { name: 'missing-media-reference.needle', buffer: mismatchedMediaReference },
        { name: 'unsupported-version.needle', buffer: unsupportedVersion },
    ];
    const messages = [];
    page.on('dialog', async (dialog) => {
        messages.push(dialog.message());
        await dialog.accept();
    });

    for (const invalidFile of invalidFiles) {
        const chooserPromise = page.waitForEvent('filechooser');
        await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
        const chooser = await chooserPromise;
        await chooser.setFiles({
            name: invalidFile.name,
            mimeType: 'application/octet-stream',
            buffer: invalidFile.buffer,
        });
        await expect(page.locator('input[name="project-file"]')).toHaveCount(0);

        const current = await page.evaluate(async () => {
            const project = await import('/src/ts/project.ts');
            const state = await import('/src/ts/main-page/track-waveform/state.ts');
            return {
                project: {
                    ...project.getProject(),
                    tracks: project.getTracks().map(({ audioBuffer: _audioBuffer, ...track }) => track),
                },
                samples: Array.from(state.audioBuffer.getChannelData(0)),
            };
        });
        expect(current.project).toEqual(original.project);
        expect(current.samples).toEqual(original.samples);
    }
    expect(messages).toEqual(Array(4).fill('Failed to load project file.'));
});
