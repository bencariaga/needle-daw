import { expect, test } from '@playwright/test';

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

async function readDownload(download) {
    const stream = await download.createReadStream();
    let contents = '';
    for await (const chunk of stream) {
        contents += chunk.toString();
    }
    return contents;
}

test('metadata-only project save and reopen warn about unavailable audio', async ({ page }) => {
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

    const alertMessages = [];
    page.on('dialog', async (dialog) => {
        alertMessages.push(dialog.message());
        await dialog.accept();
    });

    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Round Trip Project');
        project.updateTrackProperties('track-1', { startOffset: 2.5 });
    });
    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const download = await downloadPromise;
    const savedProjectText = await readDownload(download);
    const savedProject = JSON.parse(savedProjectText);
    expect(savedProject.project.title).toBe('Round Trip Project');
    expect(savedProject.project.tracks[0].startOffset).toBe(2.5);
    expect(savedProject.project.tracks[0]).not.toHaveProperty('audioBuffer');

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const unrelatedBuffer = state.audioCtx.createBuffer(1, state.audioCtx.sampleRate * 2, state.audioCtx.sampleRate);
        unrelatedBuffer.getChannelData(0).fill(0.75);
        state.setAudioBuffer(unrelatedBuffer);
        state.setTrackStartOffset(9);
        state.setUndoHistory([]);
        state.setRedoHistory([]);
    });
    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true');
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const source = state.audioSource;
        const originalStop = source.stop.bind(source);
        window.__projectLoadSourceStopCalls = 0;
        source.stop = (...args) => {
            window.__projectLoadSourceStopCalls++;
            return originalStop(...args);
        };
    });
    const openChooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const openChooser = await openChooserPromise;
    await openChooser.setFiles({
        name: 'round-trip-project.needle',
        mimeType: 'application/json',
        buffer: Buffer.from(savedProjectText),
    });

    await expect
        .poll(() =>
            page.evaluate(async () => {
                const project = await import('/src/ts/project.ts');
                return project.getProject().title;
            }),
        )
        .toBe('Round Trip Project');
    await expect(page.locator('input[name="project-file"]')).toHaveCount(0);

    const stateAfterOpen = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const project = await import('/src/ts/project.ts');
        return {
            audioBuffer: state.audioBuffer,
            isPlaying: state.isPlaying,
            playbackStatus: state.playbackStatus,
            trackStartOffset: state.trackStartOffset,
            pauseTime: state.pauseTime,
            undoCount: state.undoHistory.length,
            redoCount: state.redoHistory.length,
            sourceStopCalls: window.__projectLoadSourceStopCalls,
            project: project.getProject(),
        };
    });
    expect(stateAfterOpen.audioBuffer).toBeNull();
    expect(stateAfterOpen.isPlaying).toBe(false);
    expect(stateAfterOpen.playbackStatus).toBe('stopped');
    expect(stateAfterOpen.sourceStopCalls).toBe(1);
    expect(stateAfterOpen.trackStartOffset).toBe(0);
    expect(stateAfterOpen.pauseTime).toBe(0);
    expect(stateAfterOpen.undoCount).toBe(0);
    expect(stateAfterOpen.redoCount).toBe(0);
    expect(stateAfterOpen.project.tracks[0]).toMatchObject({ id: 'track-1', startOffset: 2.5 });
    expect(alertMessages).toEqual(['Project export contains metadata only; audio samples are not included. Import the source audio after opening this project.', 'Project metadata loaded, but audio samples are not included. Import the source audio to continue.']);
});
