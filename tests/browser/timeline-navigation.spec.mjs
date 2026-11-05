import { expect, test } from '@playwright/test';

test('clips move into negative time, retain samples, undo, and save through empty timeline space', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').first().waitFor({ state: 'visible' });

    const fixture = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        project.newProject('Timeline Navigation');
        const firstBuffer = state.audioCtx.createBuffer(1, 8000, 8000);
        const firstSamples = firstBuffer.getChannelData(0);
        for (let index = 0; index < firstSamples.length; index++) firstSamples[index] = (index % 127) / 127;
        const first = project.addAudioTrack(firstBuffer, 'First Clip');

        const second = project.addTrack('Second Clip');
        project.selectTrack(second.id);
        const secondBuffer = state.audioCtx.createBuffer(2, 8000, 8000);
        secondBuffer.getChannelData(0).set(firstSamples);
        secondBuffer.getChannelData(1).set(firstSamples.map((sample) => -sample));
        project.addAudioTrack(secondBuffer, 'Second Clip');
        project.updateTrackProperties(second.id, { startOffset: 0.2 });

        const untouched = project.addTrack('Untouched Clip');
        project.selectTrack(untouched.id);
        const untouchedBuffer = state.audioCtx.createBuffer(1, 8000, 8000);
        untouchedBuffer.getChannelData(0).set(firstSamples);
        project.addAudioTrack(untouchedBuffer, 'Untouched Clip');
        project.updateTrackProperties(untouched.id, { startOffset: 0.4 });

        project.selectTrack(first.id);
        project.toggleTrackSelection(second.id);
        project.updateTrackProperties(first.id, { startOffset: 0.05 });
        state.setUndoHistory([]);
        state.setRedoHistory([]);
        state.setZoomLevel(1);
        state.setScrollOffset(-100);
        drawWaveform();

        const canvas = state.canvasInstance;
        const rect = canvas.getBoundingClientRect();
        const edgeBackingX = (first.startOffset / first.audioBuffer.duration) * canvas.width - state.scrollOffset;
        return {
            firstId: first.id,
            secondId: second.id,
            untouchedId: untouched.id,
            edgeX: rect.left + (edgeBackingX / canvas.width) * rect.width,
            left: rect.left,
            centerX: rect.left + rect.width / 2,
            centerY: rect.top + rect.height / 2,
            firstSamples: Array.from(firstSamples),
            secondSamples: Array.from(secondBuffer.getChannelData(1)),
            untouchedSamples: Array.from(untouchedBuffer.getChannelData(0)),
        };
    });

    await page.mouse.move(fixture.edgeX, fixture.centerY);
    await page.mouse.down();
    await page.mouse.move(fixture.left, fixture.centerY, { steps: 4 });
    await page.mouse.up();

    const moved = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const tracks = project.getTracks();
        return {
            tracks: tracks.map((track) => ({
                id: track.id,
                startOffset: track.startOffset,
                channels: track.audioBuffer
                    ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel)))
                    : [],
            })),
            undoCount: state.undoHistory.length,
        };
    });

    const firstMovedOffset = moved.tracks[0].startOffset;
    const secondMovedOffset = moved.tracks[1].startOffset;
    expect(firstMovedOffset).toBeLessThan(0);
    expect(secondMovedOffset - firstMovedOffset).toBeCloseTo(0.15, 8);
    expect(moved.tracks[2].startOffset).toBe(0.4);
    expect(moved.tracks[0].channels).toEqual([fixture.firstSamples]);
    expect(moved.tracks[1].channels[1]).toEqual(fixture.secondSamples);
    expect(moved.tracks[2].channels).toEqual([fixture.untouchedSamples]);
    expect(moved.undoCount).toBe(1);

    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio')).undo());
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().map((track) => track.startOffset))).toEqual([0.05, 0.2, 0.4]);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio')).redo());
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset)).toBe(firstMovedOffset);

    const rightwardDrag = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const canvas = state.canvasInstance;
        const rect = canvas.getBoundingClientRect();
        const backingX = (state.trackStartOffset / state.audioBuffer.duration) * canvas.width * state.zoomLevel - state.scrollOffset;
        return {
            startX: rect.left + (backingX / canvas.width) * rect.width,
            endX: rect.right,
            y: rect.top + rect.height / 2,
        };
    });
    await page.mouse.move(rightwardDrag.startX, rightwardDrag.y);
    await page.mouse.down();
    await page.mouse.move(rightwardDrag.endX, rightwardDrag.y, { steps: 4 });
    await page.mouse.up();
    const rightwardOffset = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset);
    expect(rightwardOffset).toBeGreaterThan(0.5);
    expect(rightwardOffset + 1).toBeGreaterThan(1.4);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio')).undo());
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset)).toBe(firstMovedOffset);

    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const positionChange = project.beginSelectedTrackPositionChange();
        positionChange.moveBy(1000);
        positionChange.commit();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset)).toBeGreaterThan(999);
    const farOffsets = await page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks().slice(0, 2).map((track) => track.startOffset));
    expect(farOffsets[0]).toBeGreaterThan(999);
    expect(farOffsets[1] - farOffsets[0]).toBeCloseTo(0.15, 8);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio')).undo());
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset)).toBe(firstMovedOffset);

    const viewport = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const canvas = state.canvasInstance;
        const rect = canvas.getBoundingClientRect();
        canvas.parentElement.dispatchEvent(new WheelEvent('wheel', {
            bubbles: true,
            cancelable: true,
            deltaY: 100_000,
            shiftKey: true,
            clientX: rect.left + rect.width / 2,
            clientY: rect.top + rect.height / 2,
        }));
        return {
            scrollOffset: state.scrollOffset,
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
        };
    });
    expect(viewport.scrollOffset).toBeGreaterThan(10_000);
    await page.mouse.click(viewport.x, viewport.y);
    const emptySpaceTime = await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).pauseTime);
    expect(emptySpaceTime).toBeGreaterThan(10);

    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const download = await downloadPromise;
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const file = Buffer.concat(chunks);
    const openPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    await (await openPromise).setFiles({ name: 'negative-clip-offset.needle', mimeType: 'application/octet-stream', buffer: file });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].startOffset)).toBe(firstMovedOffset);

    const reopened = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const mixed = project.mixdownProject();
        return {
            tracks: project.getTracks().map((track) => ({
                id: track.id,
                offset: track.startOffset,
                channels: track.audioBuffer
                    ? Array.from({ length: track.audioBuffer.numberOfChannels }, (_, channel) => Array.from(track.audioBuffer.getChannelData(channel)))
                    : [],
            })),
            mixdownLength: mixed?.length,
        };
    });
    expect(reopened.tracks.map(({ id, offset }) => ({ id, offset }))).toEqual([
        { id: fixture.firstId, offset: firstMovedOffset },
        { id: fixture.secondId, offset: secondMovedOffset },
        { id: fixture.untouchedId, offset: 0.4 },
    ]);
    expect(reopened.tracks.map(({ channels }) => channels)).toEqual([
        [fixture.firstSamples],
        [fixture.firstSamples, fixture.secondSamples],
        [fixture.untouchedSamples],
    ]);
    expect(reopened.mixdownLength).toBeGreaterThan(8000);

    const playback = await page.evaluate(async (startOffset) => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const transport = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        await state.audioCtx.resume();
        state.setPauseTime(startOffset - 0.1);
        transport.play();
        const result = {
            isPlaying: state.isPlaying,
            sourceCount: state.audioSources.length,
            sourceStartsAfterNow: state.audioSources.map((source) => source.buffer !== null),
        };
        transport.stop(true);
        return result;
    }, firstMovedOffset);
    expect(playback.isPlaying).toBe(true);
    expect(playback.sourceCount).toBe(3);
    expect(playback.sourceStartsAfterNow.every(Boolean)).toBe(true);
});
