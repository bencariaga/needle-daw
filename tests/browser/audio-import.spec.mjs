import { expect, test } from '@playwright/test';

function makePcm16Wave(sampleRate, durationSeconds) {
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
        wave.writeInt16LE(8192, 44 + index * 2);
    }

    return { wave, sampleCount };
}

test('toolbar audio import exposes decoding progress until the waveform is updated', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__controlledAudioDecode = null;
        state.audioCtx.decodeAudioData = (data) =>
            new Promise((resolve, reject) => {
                window.__controlledAudioDecode = {
                    data,
                    resolve,
                    reject,
                };
            });
        return state.audioCtx.sampleRate;
    });
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 0.1);
    const chooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'pending-import.wav', mimeType: 'audio/wav', buffer: wave });
    await page.waitForFunction(() => window.__controlledAudioDecode !== null);

    const importStatus = page.getByRole('status');
    await expect(importStatus).toHaveText('Importing audio...');
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioCtx.createBuffer(1, 800, state.audioCtx.sampleRate);
        buffer.getChannelData(0).fill(0.375);
        window.__controlledAudioDecode.resolve(buffer);
    });

    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer?.length ?? 0;
            }),
        )
        .toBe(800);
    await expect(importStatus).toHaveCount(0);
    await expect(page.locator('input[name="audio-file"]')).toHaveCount(0);
    const imported = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            sampleRate: state.audioBuffer.sampleRate,
            sampleCount: state.audioBuffer.length,
            sample: state.audioBuffer.getChannelData(0)[0],
        };
    });
    expect(imported).toEqual({ sampleRate, sampleCount: 800, sample: 0.375 });
});

test('a pending import cannot add audio to a replacement project', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.audioCtx.decodeAudioData = (data) =>
            new Promise((resolve) => {
                window.__replacementProjectImportDecode = { data, resolve };
            });
    });

    const chooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'pending-replacement.wav',
        mimeType: 'audio/wav',
        buffer: Buffer.from([1, 2, 3]),
    });
    await page.waitForFunction(() => window.__replacementProjectImportDecode !== undefined);
    await expect(page.getByRole('status')).toHaveText('Importing audio...');

    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Replacement Project');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioCtx.createBuffer(1, 800, state.audioCtx.sampleRate);
        buffer.getChannelData(0).fill(0.375);
        window.__replacementProjectImportDecode.resolve(buffer);
    });
    await expect(page.locator('input[name="audio-file"]')).toHaveCount(0);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            title: project.getProject().title,
            tracks: project.getTracks().map(({ name, audioBuffer, mediaId }) => ({
                name,
                hasAudio: Boolean(audioBuffer),
                mediaId: mediaId ?? null,
            })),
            activeBuffer: state.audioBuffer,
            statusMessage: state.statusRightText,
        };
    });

    expect(result).toEqual({
        title: 'Replacement Project',
        tracks: [{ name: 'Audio Track 1', hasAudio: false, mediaId: null }],
        activeBuffer: null,
        statusMessage: 'Audio import cancelled because the project changed.',
    });
    await expect(page.getByRole('status')).toHaveCount(0);
});

test('importing audio resets the new track offset and displays the decoded samples', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setTrackStartOffset(2.75);
        return state.audioCtx.sampleRate;
    });
    const canvasBeforeImport = await page.locator('.track-waveform-element canvas').evaluate((canvas) => canvas.toDataURL());
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 0.1);
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
        name: 'import-fixture.wav',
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

    const canvasAfterImport = await page.locator('.track-waveform-element canvas').evaluate((canvas) => canvas.toDataURL());
    expect(canvasAfterImport).not.toBe(canvasBeforeImport);

    const importedAudio = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            channels: state.audioBuffer.numberOfChannels,
            sampleRate: state.audioBuffer.sampleRate,
            duration: state.audioBuffer.duration,
            sample: state.audioBuffer.getChannelData(0)[Math.floor(state.audioBuffer.length / 2)],
            offset: state.trackStartOffset,
            selection: [state.selectionStart, state.selectionEnd],
            pauseTime: state.pauseTime,
            scrollOffset: state.scrollOffset,
            undoCount: state.undoHistory.length,
            redoCount: state.redoHistory.length,
        };
    });

    expect(importedAudio).toMatchObject({
        channels: 1,
        sampleRate,
        duration: 0.1,
        offset: 0,
        selection: [0, 0],
        pauseTime: 0,
        scrollOffset: 0,
        undoCount: 0,
        redoCount: 0,
    });
    expect(importedAudio.sample).toBeCloseTo(0.25, 4);
});

test('successful import while playing stops the old source and resets transport state', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__replacementOriginalSource = state.audioSource;
        window.__replacementSourceStopCalls = 0;
        const originalStop = state.audioSource.stop.bind(state.audioSource);
        state.audioSource.stop = (...args) => {
            window.__replacementSourceStopCalls++;
            return originalStop(...args);
        };
    });

    const sampleRate = await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx.sampleRate);
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 1.5);
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
        name: 'replacement-while-playing.wav',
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

    const stateAfterImport = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            source: state.audioSource,
            buffer: state.audioBuffer,
            isPlaying: state.isPlaying,
            playbackStatus: state.playbackStatus,
            pauseTime: state.pauseTime,
            offset: state.trackStartOffset,
            sample: state.audioBuffer.getChannelData(0)[Math.floor(state.audioBuffer.length / 2)],
            oldSourceStopCalls: window.__replacementSourceStopCalls,
        };
    });
    expect(stateAfterImport).toMatchObject({
        isPlaying: false,
        playbackStatus: 'stopped',
        pauseTime: 0,
        offset: 0,
        sample: expect.closeTo(0.25, 4),
        oldSourceStopCalls: 1,
    });
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Pause', exact: true })).toHaveAttribute('aria-pressed', 'false');

    await page.getByRole('button', { name: 'Play', exact: true }).click();
    const resumedPlayback = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            isPlaying: state.isPlaying,
            playbackStatus: state.playbackStatus,
            sourceIsNew: state.audioSource !== window.__replacementOriginalSource,
            sourceUsesNewBuffer: state.audioSource.buffer === state.audioBuffer,
        };
    });
    expect(resumedPlayback).toEqual({
        isPlaying: true,
        playbackStatus: 'playing',
        sourceIsNew: true,
        sourceUsesNewBuffer: true,
    });
    await page.getByRole('button', { name: 'Pause', exact: true }).click();

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__pausedReplacementBuffer = state.audioBuffer;
    });
    const pausedImportChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const pausedImportChooser = await pausedImportChooserPromise;
    await pausedImportChooser.setFiles({
        name: 'replacement-while-paused.wav',
        mimeType: 'audio/wav',
        buffer: wave,
    });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioBuffer !== window.__pausedReplacementBuffer;
            }),
        )
        .toBe(true);

    const pausedStateAfterImport = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            isPlaying: state.isPlaying,
            playbackStatus: state.playbackStatus,
            pauseTime: state.pauseTime,
        };
    });
    expect(pausedStateAfterImport).toEqual({
        isPlaying: false,
        playbackStatus: 'stopped',
        pauseTime: 0,
    });
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Pause', exact: true })).toHaveAttribute('aria-pressed', 'false');
});

test('failed import preserves the playing audio and reports a user-facing error', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioBuffer;
        const historyEntry = {
            buffer,
            selectionStart: 0.5,
            selectionEnd: 0.75,
            pauseTime: 0.25,
            trackStartOffset: 1.25,
        };
        state.setTrackStartOffset(1.25);
        state.setPauseTime(0.375);
        state.setScrollOffset(12);
        state.setUndoHistory([historyEntry]);
        state.setRedoHistory([historyEntry]);
    });

    await page.getByRole('button', { name: 'Play', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Play', exact: true })).toHaveAttribute('aria-pressed', 'true');

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const source = state.audioSource;
        state.setSelectionStart(1.5);
        state.setSelectionEnd(2.25);
        const originalStop = source.stop.bind(source);
        window.__failedImportStopCalls = 0;
        source.stop = (...args) => {
            window.__failedImportStopCalls++;
            return originalStop(...args);
        };
        window.__failedImportBaseline = {
            buffer: state.audioBuffer,
            source,
            sample: state.audioBuffer.getChannelData(0)[1234],
            selection: [state.selectionStart, state.selectionEnd],
            pauseTime: state.pauseTime,
            scrollOffset: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            undoHistory: [...state.undoHistory],
            redoHistory: [...state.redoHistory],
        };
    });

    const dialogPromise = page.waitForEvent('dialog', { timeout: 2000 }).catch(() => null);
    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles({
        name: 'invalid-audio.wav',
        mimeType: 'audio/wav',
        buffer: Buffer.from('not an audio file'),
    });
    const dialog = await Promise.race([
        dialogPromise,
        page
            .locator('input[name="audio-file"]')
            .waitFor({ state: 'detached' })
            .then(() => null),
    ]);
    const dialogMessage = dialog?.message() ?? null;
    await dialog?.accept();

    const afterFailure = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const baseline = window.__failedImportBaseline;
        return {
            sameBuffer: state.audioBuffer === baseline.buffer,
            sameSource: state.audioSource === baseline.source,
            sample: state.audioBuffer.getChannelData(0)[1234],
            selection: [state.selectionStart, state.selectionEnd],
            pauseTime: state.pauseTime,
            scrollOffset: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            undoHistory: state.undoHistory,
            redoHistory: state.redoHistory,
            isPlaying: state.isPlaying,
            isFadingOut: state.isFadingOut,
            playbackStatus: state.playbackStatus,
            sourceStopCalls: window.__failedImportStopCalls,
        };
    });

    expect(afterFailure).toMatchObject({
        sameBuffer: true,
        sameSource: true,
        sample: await page.evaluate(() => window.__failedImportBaseline.sample),
        selection: [1.5, 2.25],
        pauseTime: 0.375,
        scrollOffset: 12,
        trackStartOffset: 1.25,
        isPlaying: true,
        isFadingOut: false,
        playbackStatus: 'playing',
        sourceStopCalls: 0,
    });
    expect(afterFailure.undoHistory).toEqual([
        {
            buffer: expect.any(Object),
            selectionStart: 0.5,
            selectionEnd: 0.75,
            pauseTime: 0.25,
            trackStartOffset: 1.25,
        },
    ]);
    expect(afterFailure.redoHistory).toEqual(afterFailure.undoHistory);
    expect(dialogMessage).toBe('Unable to import audio. Please choose a supported audio file and try again.');

    await page.getByRole('button', { name: 'Pause', exact: true }).click();
});

test('the newest selected import wins when decoding completes out of order', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__importDecodeRequests = [];
        state.audioCtx.decodeAudioData = (data) =>
            new Promise((resolve, reject) => {
                window.__importDecodeRequests.push({
                    marker: new Uint8Array(data)[0],
                    resolve,
                    reject,
                });
            });
    });

    const selectFile = async (marker) => {
        const fileChooserPromise = page.waitForEvent('filechooser');
        await page.getByRole('button', { name: 'Import Audio' }).click();
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles({
            name: `controlled-${marker}.wav`,
            mimeType: 'audio/wav',
            buffer: Buffer.from([marker]),
        });
        await page.waitForFunction((expectedCount) => window.__importDecodeRequests.length === expectedCount, marker === 1 ? 1 : 2);
    };

    await selectFile(1);
    await selectFile(2);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioCtx.createBuffer(1, 800, state.audioCtx.sampleRate);
        buffer.getChannelData(0).fill(0.75);
        window.__importDecodeRequests[1].resolve(buffer);
    });
    await page.waitForFunction(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioBuffer?.length === 800);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioCtx.createBuffer(1, 400, state.audioCtx.sampleRate);
        buffer.getChannelData(0).fill(0.25);
        window.__importDecodeRequests[0].resolve(buffer);
    });
    await page.waitForFunction(() => document.querySelectorAll('input[name="audio-file"]').length === 0);

    const finalBuffer = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            length: state.audioBuffer.length,
            sample: state.audioBuffer.getChannelData(0)[0],
        };
    });
    expect(finalBuffer).toEqual({ length: 800, sample: 0.75 });
});

test('cancelling audio import preserves the current state without reporting an error', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const historyEntry = {
            buffer: state.audioBuffer,
            selectionStart: 0.5,
            selectionEnd: 0.75,
            pauseTime: 0.25,
            trackStartOffset: 1.25,
        };
        state.setTrackStartOffset(1.25);
        state.setSelectionStart(0.5);
        state.setSelectionEnd(0.75);
        state.setPauseTime(0.25);
        state.setScrollOffset(12);
        state.setUndoHistory([historyEntry]);
        state.setRedoHistory([historyEntry]);
        window.__cancelImportBaseline = {
            buffer: state.audioBuffer,
            selection: [state.selectionStart, state.selectionEnd],
            pauseTime: state.pauseTime,
            scrollOffset: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            undoHistory: [...state.undoHistory],
            redoHistory: [...state.redoHistory],
        };
        window.__cancelImportAlertCount = 0;
        window.__cancelImportErrorCount = 0;
        window.__cancelImportOriginalClick = HTMLInputElement.prototype.click;
        window.__cancelImportOriginalAlert = window.alert;
        window.__cancelImportOriginalConsoleError = console.error;
        HTMLInputElement.prototype.click = function () {
            this.dispatchEvent(new Event('cancel'));
        };
        window.alert = () => {
            window.__cancelImportAlertCount++;
        };
        console.error = () => {
            window.__cancelImportErrorCount++;
        };
    });

    await page.getByRole('button', { name: 'Import Audio' }).click();
    const cancellationResult = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const baseline = window.__cancelImportBaseline;
        HTMLInputElement.prototype.click = window.__cancelImportOriginalClick;
        window.alert = window.__cancelImportOriginalAlert;
        console.error = window.__cancelImportOriginalConsoleError;
        return {
            sameBuffer: state.audioBuffer === baseline.buffer,
            selection: [state.selectionStart, state.selectionEnd],
            pauseTime: state.pauseTime,
            scrollOffset: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            undoHistory: state.undoHistory,
            redoHistory: state.redoHistory,
            alertCount: window.__cancelImportAlertCount,
            errorCount: window.__cancelImportErrorCount,
            remainingPickers: document.querySelectorAll('input[name="audio-file"]').length,
        };
    });

    expect(cancellationResult).toMatchObject({
        sameBuffer: true,
        selection: [0.5, 0.75],
        pauseTime: 0.25,
        scrollOffset: 12,
        trackStartOffset: 1.25,
        alertCount: 0,
        errorCount: 0,
        remainingPickers: 0,
    });
    expect(cancellationResult.undoHistory).toEqual(cancellationResult.redoHistory);
});
