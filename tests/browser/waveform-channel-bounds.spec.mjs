import { expect, test } from '@playwright/test';

test('waveform detail renderers keep over-range samples inside their channel', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.waitForFunction(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return !!state.canvasInstance?.isConnected && !!state.audioCtx;
    }, null, { timeout: 30_000 });

    const spillPixels = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const canvas = state.canvasInstance;
        const audioContext = state.audioCtx;
        if (!canvas || !audioContext) throw new Error('The waveform canvas or AudioContext is unavailable');

        const buffer = audioContext.createBuffer(2, canvas.width * 4, 3000);
        const lowerChannel = buffer.getChannelData(1);
        const spikeIndex = Math.floor(buffer.length / 2);
        lowerChannel[spikeIndex] = 1.5;
        lowerChannel[spikeIndex + 1] = 1.5;

        state.setAudioBuffer(buffer);
        state.setTrackStartOffset(0);
        state.setSelectionStart(0);
        state.setSelectionEnd(0);
        const channelBoundary = canvas.height / 2;
        const results = {};

        for (const { detail, zoom, samplesPerPixel } of [
            { detail: 'macro', zoom: 1, samplesPerPixel: 4 },
            { detail: 'medium', zoom: 4, samplesPerPixel: 1 },
            { detail: 'micro', zoom: 16, samplesPerPixel: 0.25 },
        ]) {
            state.setZoomLevel(zoom);
            state.setScrollOffset(spikeIndex / samplesPerPixel - canvas.width / 2);
            drawWaveform();

            const pixels = state.ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let count = 0;
            const firstRow = Math.max(0, Math.floor(channelBoundary) - 40);
            const lastRow = Math.floor(channelBoundary);
            for (let y = firstRow; y < lastRow; y++) {
                for (let x = 0; x < canvas.width; x++) {
                    const pixel = (y * canvas.width + x) * 4;
                    const red = pixels[pixel];
                    const green = pixels[pixel + 1];
                    const blue = pixels[pixel + 2];
                    if (blue > red + 20 && blue > green + 20) count++;
                }
            }
            results[detail] = count;
        }

        return results;
    });

    expect(spillPixels).toEqual({ macro: 0, medium: 0, micro: 0 });
});
