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

test('importing audio resets the replaced clip offset and displays the decoded samples', async ({ page }) => {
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
