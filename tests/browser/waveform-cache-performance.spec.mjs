import { expect, test } from '@playwright/test';

function summarizeTimings(values) {
    const sorted = [...values].sort((left, right) => left - right);
    const middle = Math.floor(sorted.length / 2);
    return {
        repetitions: sorted.length,
        medianMs: sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle],
        p95Ms: sorted[Math.ceil(sorted.length * 0.95) - 1],
    };
}

async function measureDemoLoad(page) {
    await page.evaluate(() => {
        window.__needleDecodeTimes = [];
        window.__needleAudioFetches = [];
        const fetchAudio = window.fetch;
        window.fetch = function (input, init) {
            const url = input instanceof Request ? input.url : String(input);
            if (new URL(url, location.href).pathname !== '/audio/demo.mp3') {
                return fetchAudio.call(this, input, init);
            }

            const request = { startedAt: performance.now() };
            window.__needleAudioFetches.push(request);
            if (window.__needleAudioFetches.length === 1) {
                performance.mark('needle-audio-load-start');
            }
            return fetchAudio.call(this, input, init).then(
                (response) => {
                    request.completedAt = performance.now();
                    request.status = response.status;
                    return response;
                },
                (error) => {
                    request.completedAt = performance.now();
                    request.error = String(error);
                    throw error;
                },
            );
        };

        const decodeAudioData = AudioContext.prototype.decodeAudioData;
        AudioContext.prototype.decodeAudioData = function (...args) {
            const start = performance.now();
            const result = decodeAudioData.apply(this, args);
            return result.then(
                (buffer) => {
                    window.__needleDecodeTimes.push(performance.now() - start);
                    return buffer;
                },
                (error) => {
                    window.__needleDecodeTimes.push(performance.now() - start);
                    throw error;
                },
            );
        };

        let sawLoadingOverlay = !!document.querySelector('.track-waveform-loading-overlay');
        window.__needleFirstWaveformVisible = new Promise((resolve) => {
            const observer = new MutationObserver((records) => {
                const overlay = document.querySelector('.track-waveform-loading-overlay');
                sawLoadingOverlay ||= !!overlay || records.some((record) =>
                    [...record.addedNodes].some((node) =>
                        node instanceof Element && (
                            node.matches('.track-waveform-loading-overlay')
                            || node.querySelector('.track-waveform-loading-overlay')
                        ),
                    ),
                );
                if (!sawLoadingOverlay || overlay) return;

                observer.disconnect();
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    performance.mark('needle-first-waveform-visible');
                    resolve(performance.measure(
                        'needle-audio-load-to-first-waveform',
                        'needle-audio-load-start',
                        'needle-first-waveform-visible',
                    ).duration);
                }));
            });
            observer.observe(document.documentElement, { childList: true, subtree: true });
        });
    });

    await page.getByRole('button', { name: 'Continue Session' }).click();
    return page.evaluate(async () => {
        const elapsedMs = await window.__needleFirstWaveformVisible;
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const buffer = state.audioBuffer;
        const canvas = state.canvasInstance;
        if (!buffer || !canvas) throw new Error('Audio or waveform canvas was unavailable after loading');

        return {
            elapsedMs,
            sampleRate: buffer.sampleRate,
            channels: buffer.numberOfChannels,
            durationSeconds: buffer.duration,
            samplesPerChannel: buffer.length,
            zoom: state.zoomLevel,
            canvas: { width: canvas.width, height: canvas.height },
            cacheReady: !!state.waveformCache && !state.cacheDirty,
            cacheMemoryBytes: state.waveformCache?.flatMap((channel) => [
                channel.mins, channel.maxs, channel.rmss, channel.counts, channel.clippedMins, channel.clippedMaxs,
                channel.coarse.mins, channel.coarse.maxs, channel.coarse.rmss, channel.coarse.counts,
                channel.coarse.clippedMins, channel.coarse.clippedMaxs,
            ]).reduce((total, array) => total + array.byteLength, 0) ?? 0,
            decodeAudioDataMs: window.__needleDecodeTimes,
            audioFetchCalls: window.__needleAudioFetches,
            audioResource: performance.getEntriesByType('resource')
                .filter((entry) => entry.name.endsWith('/audio/demo.mp3')
                    && entry.startTime >= performance.getEntriesByName('needle-audio-load-start', 'mark')[0].startTime)
                .map((entry) => ({
                    startTimeMs: entry.startTime,
                    durationMs: entry.duration,
                    responseStartMs: entry.responseStart,
                    responseEndMs: entry.responseEnd,
                    transferSizeBytes: entry.transferSize,
                    encodedBodyBytes: entry.encodedBodySize,
                    decodedBodyBytes: entry.decodedBodySize,
                })),
        };
    });
}

test('measures first waveform visibility, cache construction, and redraw costs', async ({ page, browser }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const firstVisibleRuns = [await measureDemoLoad(page)];
    for (let repetition = 0; repetition < 2; repetition++) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
        try {
            const repeatPage = await context.newPage();
            await repeatPage.goto(`${new URL(page.url()).origin}/`);
            firstVisibleRuns.push(await measureDemoLoad(repeatPage));
        } finally {
            await context.close();
        }
    }
    const firstVisible = {
        ...summarizeTimings(firstVisibleRuns.map((run) => run.elapsedMs)),
        runs: firstVisibleRuns,
    };

    const measurements = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform, resizeCanvas } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const { buildChannelCache } = await import('/src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts');
        const originalState = {
            audioBuffer: state.audioBuffer,
            zoom: state.zoomLevel,
            scroll: state.scrollOffset,
            trackStartOffset: state.trackStartOffset,
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            isPlaying: state.isPlaying,
        };
        const browser = {
            userAgent: navigator.userAgent,
            devicePixelRatio: window.devicePixelRatio,
            viewport: { width: window.innerWidth, height: window.innerHeight },
        };
        const scenarios = [];

        const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
        const frameBoundary = async () => {
            await frame();
            await frame();
        };
        const summarize = (values) => {
            const sorted = [...values].sort((left, right) => left - right);
            const middle = Math.floor(sorted.length / 2);
            return {
                repetitions: sorted.length,
                medianMs: sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle],
                p95Ms: sorted[Math.ceil(sorted.length * 0.95) - 1],
            };
        };
        const cacheBytes = (caches) => caches.flatMap((channel) => [
            channel.mins, channel.maxs, channel.rmss, channel.counts, channel.clippedMins, channel.clippedMaxs,
            channel.coarse.mins, channel.coarse.maxs, channel.coarse.rmss, channel.coarse.counts,
            channel.coarse.clippedMins, channel.coarse.clippedMaxs,
        ]).reduce((total, array) => total + array.byteLength, 0);
        const buildCaches = (buffer) => Array.from(
            { length: buffer.numberOfChannels },
            (_, channelIndex) => buildChannelCache(buffer.getChannelData(channelIndex)),
        );
        let demoCacheMemoryBytes = 0;
        const demoCacheBuildTimes = [];
        const demoColdDrawTimes = [];

        try {
            const audioContext = state.audioCtx;
            const canvas = state.canvasInstance;
            if (!audioContext || !canvas || !originalState.audioBuffer) {
                throw new Error('The initialized audio context, canvas, or source buffer is unavailable');
            }

            let demoWarmupCaches = buildCaches(originalState.audioBuffer);
            demoCacheMemoryBytes = cacheBytes(demoWarmupCaches);
            demoWarmupCaches = [];
            await frameBoundary();

            for (let repetition = 0; repetition < 7; repetition++) {
                const start = performance.now();
                let caches = buildCaches(originalState.audioBuffer);
                demoCacheBuildTimes.push(performance.now() - start);
                caches = [];
            }

            state.setZoomLevel(originalState.zoom);
            state.setScrollOffset(originalState.scroll);
            for (let repetition = 0; repetition < 5; repetition++) {
                state.setAudioBuffer(originalState.audioBuffer);
                const start = performance.now();
                drawWaveform();
                demoColdDrawTimes.push(performance.now() - start);
            }

            const scenariosToRun = [
                { name: '48kHz-mono-30s', sampleRate: 48000, channels: 1, durationSeconds: 30 },
                { name: '48kHz-stereo-120s', sampleRate: 48000, channels: 2, durationSeconds: 120 },
            ];

            for (const scenario of scenariosToRun) {
                const sampleCount = scenario.sampleRate * scenario.durationSeconds;
                const buffer = audioContext.createBuffer(scenario.channels, sampleCount, scenario.sampleRate);
                const pattern = Float32Array.from(
                    { length: 1024 },
                    (_, index) => 0.6 * Math.sin(index * 2 * Math.PI / 1024),
                );
                for (let channelIndex = 0; channelIndex < scenario.channels; channelIndex++) {
                    const samples = buffer.getChannelData(channelIndex);
                    for (let index = 0; index < samples.length; index++) {
                        samples[index] = pattern[(index + channelIndex * 37) % pattern.length];
                    }
                }

                let warmupCaches = buildCaches(buffer);
                const cacheMemoryBytes = cacheBytes(warmupCaches);
                warmupCaches = [];
                await frameBoundary();

                const cacheBuildTimes = [];
                for (let repetition = 0; repetition < 7; repetition++) {
                    const start = performance.now();
                    let caches = buildCaches(buffer);
                    cacheBuildTimes.push(performance.now() - start);
                    caches = [];
                }

                const width = canvas.width;
                const macroZoom = sampleCount / (width * 32);
                state.setAudioBuffer(buffer);
                state.setTrackStartOffset(0);
                state.setSelectionStart(0);
                state.setSelectionEnd(0);
                state.setZoomLevel(macroZoom);
                state.setScrollOffset(0);

                const coldDrawTimes = [];
                let cacheAfterColdDraw = null;
                for (let repetition = 0; repetition < 5; repetition++) {
                    state.setAudioBuffer(buffer);
                    const start = performance.now();
                    drawWaveform();
                    coldDrawTimes.push(performance.now() - start);
                    if (state.cacheDirty || !state.waveformCache) {
                        throw new Error('The macro renderer did not populate its cache on a cold draw');
                    }
                    cacheAfterColdDraw = state.waveformCache;
                }

                const container = state.containerElement;
                if (!container) throw new Error('The waveform container is unavailable');
                const originalInlineWidth = container.style.width;
                const containerWidth = container.clientWidth;
                const resizeTimes = [];
                const resizedBackingWidths = [];
                try {
                    for (let repetition = 0; repetition < 21; repetition++) {
                        container.style.width = `${containerWidth - (repetition % 2 === 0 ? 40 : 80)}px`;
                        const start = performance.now();
                        resizeCanvas();
                        resizeTimes.push(performance.now() - start);
                        resizedBackingWidths.push(canvas.width);
                    }
                } finally {
                    container.style.width = originalInlineWidth;
                    resizeCanvas();
                }

                const viewCases = [
                    { name: 'same-macro-zoom', samplesPerPixel: 32, scrollFraction: 0 },
                    { name: 'macro-zoom-and-scroll', samplesPerPixel: 128, scrollFraction: 0.45 },
                    { name: 'medium-detail', samplesPerPixel: 1, scrollFraction: 0.2 },
                    { name: 'micro-detail', samplesPerPixel: 0.25, scrollFraction: 0.2 },
                    { name: 'selection-overlay', samplesPerPixel: 32, scrollFraction: 0, selection: true },
                    { name: 'playback-state-redraw', samplesPerPixel: 32, scrollFraction: 0, playback: true },
                ];
                const redraws = [];

                for (const viewCase of viewCases) {
                    const zoom = sampleCount / (width * viewCase.samplesPerPixel);
                    const maximumScroll = Math.max(0, width * zoom - width);
                    state.setZoomLevel(zoom);
                    state.setScrollOffset(maximumScroll * viewCase.scrollFraction);
                    state.setSelectionStart(viewCase.selection ? buffer.duration * 0.2 : 0);
                    state.setSelectionEnd(viewCase.selection ? buffer.duration * 0.8 : 0);
                    state.setIsPlaying(!!viewCase.playback);
                    await frameBoundary();

                    for (let warmup = 0; warmup < 3; warmup++) drawWaveform();

                    const drawTimes = [];
                    for (let repetition = 0; repetition < 21; repetition++) {
                        const start = performance.now();
                        drawWaveform();
                        drawTimes.push(performance.now() - start);
                    }
                    redraws.push({
                        view: viewCase.name,
                        samplesPerPixel: viewCase.samplesPerPixel,
                        ...summarize(drawTimes),
                    });
                }

                state.setIsPlaying(false);
                state.setSelectionStart(0);
                state.setSelectionEnd(0);
                const interactionTimes = [];
                for (let repetition = 0; repetition < 21; repetition++) {
                    const samplesPerPixel = repetition % 2 === 0 ? 64 : 128;
                    const zoom = sampleCount / (width * samplesPerPixel);
                    const scrollFraction = repetition % 2 === 0 ? 0.3 : 0.7;
                    const start = performance.now();
                    state.setZoomLevel(zoom);
                    state.setScrollOffset(Math.max(0, width * zoom - width) * scrollFraction);
                    drawWaveform();
                    interactionTimes.push(performance.now() - start);
                }

                const cacheBeforeViewChanges = state.waveformCache;
                const cacheReusedAfterViews = cacheBeforeViewChanges === cacheAfterColdDraw && !state.cacheDirty;
                state.setAudioBuffer(buffer);
                const invalidated = state.waveformCache === null && state.cacheDirty;
                drawWaveform();
                const rebuiltAfterReplacement = state.waveformCache !== cacheBeforeViewChanges && !state.cacheDirty;

                scenarios.push({
                    name: scenario.name,
                    sampleRate: scenario.sampleRate,
                    channels: scenario.channels,
                    durationSeconds: scenario.durationSeconds,
                    samplesPerChannel: sampleCount,
                    audioBufferBytes: sampleCount * scenario.channels * Float32Array.BYTES_PER_ELEMENT,
                    cacheMemoryBytes,
                    canvas: { width, height: canvas.height },
                    cacheConstruction: {
                        includes: 'buildChannelCache for every channel; excludes buffer creation and canvas drawing',
                        warmups: 1,
                        ...summarize(cacheBuildTimes),
                    },
                    coldMacroDraw: {
                        includes: 'setAudioBuffer invalidation followed by synchronous drawWaveform cache construction and canvas command submission',
                        warmups: 0,
                        ...summarize(coldDrawTimes),
                    },
                    resizeAndDraw: {
                        includes: 'alternate waveform container widths, backing canvas resize, scroll clamp, and synchronous draw',
                        warmups: 0,
                        originalBackingWidth: width,
                        resizedBackingWidths: [...new Set(resizedBackingWidths)],
                        ...summarize(resizeTimes),
                    },
                    redraws: {
                        includes: 'synchronous drawWaveform call with an existing cache; selection and playback cases exercise those overlays/events; excludes completed raster paint',
                        warmupsPerView: 3,
                        views: redraws,
                    },
                    zoomScrollUpdateAndDraw: {
                        includes: 'zoom and scroll setters plus synchronous drawWaveform call',
                        warmups: 0,
                        ...summarize(interactionTimes),
                    },
                    cacheLifecycle: {
                        cacheReadyAfterColdDraw: !!cacheAfterColdDraw,
                        reusedAcrossZoomAndScroll: cacheReusedAfterViews,
                        bufferReplacementInvalidated: invalidated,
                        rebuiltOnNextMacroDraw: rebuiltAfterReplacement,
                    },
                });
            }
        } finally {
            state.setAudioBuffer(originalState.audioBuffer);
            state.setTrackStartOffset(originalState.trackStartOffset);
            state.setSelectionStart(originalState.selectionStart);
            state.setSelectionEnd(originalState.selectionEnd);
            state.setIsPlaying(originalState.isPlaying);
            state.setZoomLevel(originalState.zoom);
            state.setScrollOffset(originalState.scroll);
            drawWaveform();
        }

        return {
            browser,
            demo: {
                sampleRate: originalState.audioBuffer.sampleRate,
                channels: originalState.audioBuffer.numberOfChannels,
                durationSeconds: originalState.audioBuffer.duration,
                samplesPerChannel: originalState.audioBuffer.length,
                cacheMemoryBytes: demoCacheMemoryBytes,
                cacheConstruction: {
                    includes: 'buildChannelCache for every actual demo channel; excludes loading, decoding, and drawing',
                    warmups: 1,
                    ...summarize(demoCacheBuildTimes),
                },
                coldMacroDraw: {
                    includes: 'setAudioBuffer invalidation followed by synchronous drawWaveform cache construction and canvas command submission',
                    warmups: 0,
                    ...summarize(demoColdDrawTimes),
                },
            },
            scenarios,
        };
    });

    expect(firstVisible.repetitions).toBe(3);
    expect(firstVisible.medianMs).toBeGreaterThan(0);
    expect(firstVisible.runs).toHaveLength(3);
    expect(firstVisible.runs.every((run) => run.samplesPerChannel > 0)).toBe(true);
    expect(measurements.scenarios).toHaveLength(2);
    for (const scenario of measurements.scenarios) {
        expect(scenario.cacheLifecycle).toEqual({
            cacheReadyAfterColdDraw: true,
            reusedAcrossZoomAndScroll: true,
            bufferReplacementInvalidated: true,
            rebuiltOnNextMacroDraw: true,
        });
        expect(scenario.cacheConstruction.repetitions).toBe(7);
        expect(scenario.coldMacroDraw.repetitions).toBe(5);
        expect(scenario.resizeAndDraw.repetitions).toBe(21);
        expect(scenario.resizeAndDraw.resizedBackingWidths).toHaveLength(2);
        expect(scenario.redraws.views).toHaveLength(6);
    }

    console.log(`Waveform first-draw and cache benchmark: ${JSON.stringify({ firstVisible, ...measurements })}`);
});
