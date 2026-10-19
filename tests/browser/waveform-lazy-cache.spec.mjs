import { expect, test } from '@playwright/test';

test('waveform summaries are cached lazily and reused when scrolling', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.waitForFunction(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return !!state.canvasInstance?.isConnected && !!state.audioCtx;
    }, null, { timeout: 30_000 });

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const { WAVEFORM_COARSE_BLOCK_SIZE } = await import('/src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts');
        const canvas = state.canvasInstance;
        const audioContext = state.audioCtx;
        if (!canvas || !audioContext) throw new Error('The waveform canvas or AudioContext is unavailable');

        const originalState = {
            audioBuffer: state.audioBuffer,
            width: canvas.width,
            height: canvas.height,
            zoom: state.zoomLevel,
            scroll: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            isPlaying: state.isPlaying,
        };
        const sampleCount = WAVEFORM_COARSE_BLOCK_SIZE * 8;
        const buffer = audioContext.createBuffer(2, sampleCount, 3000);
        buffer.getChannelData(0)[1024] = 0.75;
        buffer.getChannelData(1)[2048] = -0.5;
        buffer.getChannelData(0)[WAVEFORM_COARSE_BLOCK_SIZE * 4 + 1024] = 0.9;
        buffer.getChannelData(1)[WAVEFORM_COARSE_BLOCK_SIZE * 4 + 2048] = -0.8;
        const channelChunks = (caches) => caches.map((channel) => [...channel.chunks.keys()]);
        const cachedSampleCount = (caches) => caches.reduce(
            (total, channel) => total + [...channel.chunks.values()]
                .reduce((channelTotal, chunk) => channelTotal + chunk.samples.length, 0),
            0,
        );
        const isWaveformBlue = (x, y) => {
            const pixel = state.ctx.getImageData(x, y, 1, 1).data;
            return pixel[2] > pixel[0] + 20 && pixel[2] > pixel[1] + 20;
        };
        let results;

        try {
            canvas.width = 128;
            canvas.height = 316;
            state.setAudioBuffer(buffer);
            state.setTrackStartOffset(0);
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            state.setZoomLevel(8);
            state.setScrollOffset(0);
            drawWaveform();

            const initialCaches = state.waveformCache;
            if (!initialCaches) throw new Error('The initial macro draw did not initialize waveform caches');
            const initialChunks = channelChunks(initialCaches);
            const initialCachedSamples = cachedSampleCount(initialCaches);
            const initialWaveformPixels = {
                channelOnePeak: isWaveformBlue(2, 20),
                channelTwoPeak: isWaveformBlue(4, 276),
            };
            const firstChunkReferences = initialCaches.map((channel) => channel.chunks.get(0));

            for (const samplesPerPixel of [1, 0.25]) {
                state.setZoomLevel(sampleCount / (canvas.width * samplesPerPixel));
                state.setScrollOffset(0);
                drawWaveform();
            }
            const chunksAfterDirectDetail = channelChunks(state.waveformCache);

            state.setZoomLevel(8);
            state.setScrollOffset(WAVEFORM_COARSE_BLOCK_SIZE / 512 * 4);
            drawWaveform();
            const chunksAfterScroll = channelChunks(state.waveformCache);
            const cachedSamplesAfterScroll = cachedSampleCount(state.waveformCache);
            const scrolledWaveformPixels = {
                channelOnePeak: isWaveformBlue(2, 8),
                channelTwoPeak: isWaveformBlue(4, 268),
            };

            state.setScrollOffset(0);
            drawWaveform();
            const reusedFirstChunks = firstChunkReferences.every(
                (chunk, channelIndex) => state.waveformCache[channelIndex].chunks.get(0) === chunk,
            );
            const chunksAfterReturn = channelChunks(state.waveformCache);

            canvas.width = 64;
            drawWaveform();
            const chunksAfterResize = channelChunks(state.waveformCache);

            canvas.width = 128;
            const replacement = audioContext.createBuffer(2, sampleCount, 3000);
            replacement.getChannelData(0)[1024] = -0.25;
            state.setAudioBuffer(replacement);
            state.setZoomLevel(8);
            state.setScrollOffset(0);
            drawWaveform();
            const replacementChunks = channelChunks(state.waveformCache);
            const replacementWaveformPixels = {
                oldPositivePeakGone: !isWaveformBlue(2, 20),
                newNegativePeakVisible: isWaveformBlue(2, 98),
            };

            results = {
                sampleRate: buffer.sampleRate,
                channels: buffer.numberOfChannels,
                durationSeconds: buffer.duration,
                initialChunks,
                initialCachedSamples,
                initialWaveformPixels,
                chunksAfterDirectDetail,
                chunksAfterScroll,
                cachedSamplesAfterScroll,
                scrolledWaveformPixels,
                reusedFirstChunks,
                chunksAfterReturn,
                chunksAfterResize,
                replacementChunks,
                replacementWaveformPixels,
            };
        } finally {
            canvas.width = originalState.width;
            canvas.height = originalState.height;
            state.setAudioBuffer(originalState.audioBuffer);
            state.setTrackStartOffset(originalState.trackStartOffset);
            state.setSelectionStart(originalState.selectionStart);
            state.setSelectionEnd(originalState.selectionEnd);
            state.setIsPlaying(originalState.isPlaying);
            state.setZoomLevel(originalState.zoom);
            state.setScrollOffset(originalState.scroll);
            drawWaveform();
        }

        return results;
    });

    expect(result.sampleRate).toBe(3000);
    expect(result.durationSeconds).toBeGreaterThan(80);
    expect(result.initialChunks).toEqual([[0], [0]]);
    expect(result.initialCachedSamples).toBe(2 * 65536);
    expect(result.initialWaveformPixels).toEqual({ channelOnePeak: true, channelTwoPeak: true });
    expect(result.chunksAfterDirectDetail).toEqual([[0], [0]]);
    expect(result.chunksAfterScroll).toEqual([[0, 4], [0, 4]]);
    expect(result.cachedSamplesAfterScroll).toBe(4 * 65536);
    expect(result.scrolledWaveformPixels).toEqual({ channelOnePeak: true, channelTwoPeak: true });
    expect(result.reusedFirstChunks).toBe(true);
    expect(result.chunksAfterReturn).toEqual([[0, 4], [0, 4]]);
    expect(result.chunksAfterResize).toEqual([[0, 4], [0, 4]]);
    expect(result.replacementChunks).toEqual([[0], [0]]);
    expect(result.replacementWaveformPixels).toEqual({ oldPositivePeakGone: true, newNegativePeakVisible: true });
});
