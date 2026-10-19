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

test('natural playback completion synchronizes transport and permits replay', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Natural Playback Completion'));

    const sampleRate = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return state.audioCtx.sampleRate;
    });
    const { wave, sampleCount } = makePcm16Wave(sampleRate, 1.2);
    const chooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'short-transport-fixture.wav',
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

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__naturalPlaybackEndCount = 0;
        const createBufferSource = state.audioCtx.createBufferSource.bind(state.audioCtx);
        state.audioCtx.createBufferSource = () => {
            const source = createBufferSource();
            source.addEventListener('ended', () => {
                window.__naturalPlaybackEndCount++;
            });
            return source;
        };
    });

    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => page.evaluate(() => window.__naturalPlaybackEndCount)).toBe(1);
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.playbackStatus;
            }),
        )
        .toBe('stopped');

    const completedState = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return { isPlaying: state.isPlaying, playbackStatus: state.playbackStatus, pauseTime: state.pauseTime };
    });
    expect(completedState).toEqual({ isPlaying: false, playbackStatus: 'stopped', pauseTime: 0 });
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Pause' })).toHaveAttribute('aria-pressed', 'false');

    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => page.evaluate(() => window.__naturalPlaybackEndCount)).toBe(2);
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.playbackStatus;
            }),
        )
        .toBe('stopped');
});

test('pausing a stopped transport does not mark it paused', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    await page.getByRole('button', { name: 'Pause' }).click();

    const stoppedState = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return { isPlaying: state.isPlaying, playbackStatus: state.playbackStatus };
    });
    expect(stoppedState).toEqual({ isPlaying: false, playbackStatus: 'stopped' });
    await expect(page.getByRole('button', { name: 'Pause' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'false');

    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Pause' }).click();
    const pausedState = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return { isPlaying: state.isPlaying, playbackStatus: state.playbackStatus };
    });
    expect(pausedState).toEqual({ isPlaying: false, playbackStatus: 'paused' });
    await expect(page.getByRole('button', { name: 'Pause' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Play' }).click();
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Stop' }).click();
    const manuallyStoppedState = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return { isPlaying: state.isPlaying, playbackStatus: state.playbackStatus, pauseTime: state.pauseTime };
    });
    expect(manuallyStoppedState).toEqual({ isPlaying: false, playbackStatus: 'stopped', pauseTime: 0 });
    await expect(page.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('button', { name: 'Pause' })).toHaveAttribute('aria-pressed', 'false');
});
