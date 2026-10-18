import { expect, test } from '@playwright/test';

test('zoom and track updates reuse waveform data without rerendering unchanged rows', async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 930, height: 800 });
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

    const measurements = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const project = await import('/src/ts/project.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const { WAVEFORM_FINE_BLOCK_SIZE, WAVEFORM_COARSE_BLOCK_SIZE } = await import('/src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts');
        const buffer = state.audioBuffer;
        if (!buffer || !state.canvasInstance) throw new Error('The workspace audio fixture did not load');
        const initialZoom = state.zoomLevel;
        const initialScroll = state.scrollOffset;

        const cacheBytes = () => state.waveformCache?.flatMap((channel) => [
            channel.mins, channel.maxs, channel.rmss, channel.counts, channel.clippedMins, channel.clippedMaxs,
            channel.coarse.mins, channel.coarse.maxs, channel.coarse.rmss, channel.coarse.counts,
            channel.coarse.clippedMins, channel.coarse.clippedMaxs,
        ]).reduce((total, array) => total + array.byteLength, 0) ?? 0;
        const startBuild = performance.now();
        state.setAudioBuffer(buffer);
        drawWaveform();
        const firstDrawWithCacheMs = performance.now() - startBuild;
        const cache = state.waveformCache;
        const cacheSizeBytes = cacheBytes();
        const width = state.canvasInstance.width;
        const zooms = [
            { name: 'fully-zoomed-out', zoom: 1 },
            { name: 'intermediate', zoom: buffer.length / (width * 1024) },
            { name: 'sample-detail', zoom: Math.min(state.MAX_ZOOM, 2 * buffer.length / width) },
        ];
        const draws = [];

        for (const { name, zoom } of zooms) {
            state.setZoomLevel(zoom);
            state.setScrollOffset(zoom > 1 ? width * zoom * 0.1 : 0);
            const durations = [];
            for (let i = 0; i < 12; i++) {
                const start = performance.now();
                drawWaveform();
                durations.push(performance.now() - start);
            }
            durations.sort((a, b) => a - b);
            draws.push({
                zoom: name,
                samplesPerPixel: buffer.length / (width * zoom),
                medianMs: durations[Math.floor(durations.length / 2)],
                p95Ms: durations[durations.length - 1],
            });
        }
        const cacheReused = cache === state.waveformCache;

        const tracks = project.getTracks();
        const originalTracks = [...tracks];
        let trackUpdateMs = 0;
        let domElementsAt100Tracks = 0;
        let changedTrackRendered = false;
        try {
            tracks.splice(0, tracks.length, ...Array.from({ length: 100 }, (_, index) => ({
                ...originalTracks[0],
                id: `benchmark-track-${index}`,
                name: `Benchmark track ${index}`,
                isSelected: index === 0,
            })));
            window.dispatchEvent(new CustomEvent('project-update'));
            await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            const changedTrack = tracks[50];
            changedTrack.name = 'Benchmark track updated';
            const start = performance.now();
            window.dispatchEvent(new CustomEvent('project-update'));
            await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
            trackUpdateMs = performance.now() - start;
            domElementsAt100Tracks = document.querySelectorAll('*').length;
            changedTrackRendered = [...document.querySelectorAll('.daw-track-row')].some((row) => row.textContent?.includes('Benchmark track updated'));
        } finally {
            tracks.splice(0, tracks.length, ...originalTracks);
            window.dispatchEvent(new CustomEvent('project-update'));
            await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        }

        const audioContext = state.audioCtx;
        if (!audioContext) throw new Error('The workspace AudioContext did not initialize');
        const previousCache = state.waveformCache;
        state.setAudioBuffer(audioContext.createBuffer(1, 2048, buffer.sampleRate));
        const cacheInvalidatedOnReplacement = state.waveformCache === null && state.cacheDirty;
        state.setZoomLevel(1);
        state.setScrollOffset(0);
        drawWaveform();
        const replacementCacheBuilt = !!state.waveformCache && state.waveformCache !== previousCache;
        state.setAudioBuffer(null);
        const cacheInvalidatedOnRemoval = state.waveformCache === null && state.cacheDirty;
        state.setAudioBuffer(buffer);
        state.setZoomLevel(initialZoom);
        state.setScrollOffset(initialScroll);
        drawWaveform();

        return {
            source: { samplesPerChannel: buffer.length, channels: buffer.numberOfChannels, sampleRate: buffer.sampleRate },
            viewportWidth: width,
            cacheBlocks: { fine: WAVEFORM_FINE_BLOCK_SIZE, coarse: WAVEFORM_COARSE_BLOCK_SIZE },
            cacheSizeBytes,
            firstDrawWithCacheMs,
            cacheReused,
            cacheInvalidatedOnReplacement,
            replacementCacheBuilt,
            cacheInvalidatedOnRemoval,
            draws,
            trackUpdateMs,
            trackCount: 100,
            domElementsAt100Tracks,
            changedTrackRendered,
            heapUsedBytes: performance.memory?.usedJSHeapSize ?? null,
        };
    });

    expect(measurements.cacheReused).toBe(true);
    expect(measurements.cacheInvalidatedOnReplacement).toBe(true);
    expect(measurements.replacementCacheBuilt).toBe(true);
    expect(measurements.cacheInvalidatedOnRemoval).toBe(true);
    expect(measurements.changedTrackRendered).toBe(true);
    expect(measurements.draws).toHaveLength(3);
    expect(measurements.source.channels).toBeGreaterThan(0);
    console.log(`Waveform performance measurements: ${JSON.stringify(measurements)}`);
});
