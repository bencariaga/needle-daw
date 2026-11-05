import { expect, test } from '@playwright/test';

const finalSamples = [0.125, -0.25, 0.375, -0.5, 0.625, -0.75, 0.875, -0.9375];

async function openWaveformWithOffsetFixture(page) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.waitForFunction(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const canvas = state.canvasInstance;
        const buffer = state.audioBuffer;
        if (!canvas || !buffer || !canvas.isConnected) return false;
        await new Promise((resolve) => requestAnimationFrame(resolve));
        return state.canvasInstance === canvas && state.audioBuffer === buffer && canvas.isConnected;
    }, null, { timeout: 30_000 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));

    return page.evaluate(async (tailSamples) => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const audioContext = new AudioContext();
        const buffer = audioContext.createBuffer(1, 6000, 3000);
        const samples = buffer.getChannelData(0);
        for (let index = 0; index < samples.length; index++) samples[index] = index / samples.length;
        samples.set(tailSamples, samples.length - tailSamples.length);

        state.setAudioBuffer(buffer);
        state.setTrackStartOffset(1.375);
        state.setZoomLevel(30);
        const canvas = state.canvasInstance;
        const clipEnd = state.trackStartOffset + buffer.duration;
        const maxScroll = ((clipEnd / buffer.duration) * state.zoomLevel - 1) * canvas.width;
        state.setScrollOffset(maxScroll);
        drawWaveform();

        canvas.style.width = `${canvas.width - 0.5}px`;
        const rect = canvas.getBoundingClientRect();
        const startTime = state.trackStartOffset + 5833 / buffer.sampleRate;
        const startCanvasX = (startTime / buffer.duration) * (canvas.width * state.zoomLevel) - state.scrollOffset;
        window.__waveformMouseLeaveCount = 0;
        state.containerElement.addEventListener('mouseleave', () => {
            window.__waveformMouseLeaveCount++;
        });

        return {
            clipEnd,
            startTime,
            startX: rect.left + (startCanvasX / canvas.width) * rect.width,
            right: rect.right,
            y: rect.top + rect.height / 2,
            rectLeft: rect.left,
            rectWidth: rect.width,
            canvasWidth: canvas.width,
            zoom: state.zoomLevel,
            scrollOffset: state.scrollOffset,
        };
    }, finalSamples);
}

test('manager drag survives container leave and continues the time selection beyond the offset clip', async ({ page }) => {
    const fixture = await openWaveformWithOffsetFixture(page);
    expect(fixture.startX).toBeGreaterThan(fixture.rectLeft);
    expect(fixture.startX).toBeLessThan(fixture.right);
    expect(fixture.rectWidth).not.toBe(fixture.canvasWidth);

    await page.mouse.move(fixture.startX, fixture.y);
    await page.mouse.down();
    await page.mouse.move(fixture.right + 24, fixture.y, { steps: 5 });
    await page.mouse.up();

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { timelineSelectionToSampleRange } = await import('/src/ts/main-page/track-waveform/audio/edit-range.ts');
        const range = timelineSelectionToSampleRange(
            state.selectionStart,
            state.selectionEnd,
            state.trackStartOffset,
            state.audioBuffer.sampleRate,
            state.audioBuffer.length,
        );
        return {
            selectionEnd: state.selectionEnd,
            clipEnd: state.trackStartOffset + state.audioBuffer.duration,
            range,
            leaveCount: window.__waveformMouseLeaveCount,
            selectedTail: range ? Array.from(state.audioBuffer.getChannelData(0).slice(range[1] - 8, range[1])) : null,
        };
    });

    expect(result.leaveCount).toBeGreaterThan(0);
    expect(result.range).toEqual([5833, 6000]);
    expect(result.selectionEnd).toBeGreaterThan(result.clipEnd);
    expect(result.selectedTail).toEqual(finalSamples);

    const selectionAfterMouseUp = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return [state.selectionStart, state.selectionEnd];
    });
    await page.mouse.move(fixture.right + 60, fixture.y);
    await expect.poll(async () => page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return [state.selectionStart, state.selectionEnd];
    })).toEqual(selectionAfterMouseUp);
});
