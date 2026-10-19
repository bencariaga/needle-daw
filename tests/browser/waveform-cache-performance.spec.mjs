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
        const cachedChunks = state.waveformCache?.flatMap((channel) => [...channel.chunks.values()]) ?? [];

        return {
            elapsedMs,
            sampleRate: buffer.sampleRate,
            channels: buffer.numberOfChannels,
            durationSeconds: buffer.duration,
            samplesPerChannel: buffer.length,
            zoom: state.zoomLevel,
            canvas: { width: canvas.width, height: canvas.height },
            cacheReady: !!state.waveformCache && !state.cacheDirty,
            cacheMemoryBytes: cachedChunks.flatMap(({ cache }) => [
                cache.mins, cache.maxs, cache.rmss, cache.counts, cache.clippedMins, cache.clippedMaxs,
                cache.coarse.mins, cache.coarse.maxs, cache.coarse.rmss, cache.coarse.counts,
                cache.coarse.clippedMins, cache.coarse.clippedMaxs,
            ]).reduce((total, array) => total + array.byteLength, 0),
            cachedChunkCount: cachedChunks.length,
            cachedSamples: cachedChunks.reduce((total, chunk) => total + chunk.samples.length, 0),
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
        const {
            createChannelWaveformCache,
            ensureWaveformRangeCached,
            getPixelSampleRange,
            summarizeCachedWaveformRange,
        } = await import('/src/ts/main-page/track-waveform/renderer/shapes/waveform-data.ts');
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
        const cacheStats = (caches) => {
            const chunks = caches.flatMap((channel) => [...channel.chunks.values()]);
            return {
                cacheMemoryBytes: chunks.flatMap(({ cache }) => [
                    cache.mins, cache.maxs, cache.rmss, cache.counts, cache.clippedMins, cache.clippedMaxs,
                    cache.coarse.mins, cache.coarse.maxs, cache.coarse.rmss, cache.coarse.counts,
                    cache.coarse.clippedMins, cache.coarse.clippedMaxs,
                ]).reduce((total, array) => total + array.byteLength, 0),
                cachedSamples: chunks.reduce((total, chunk) => total + chunk.samples.length, 0),
                cachedChunkCount: chunks.length,
            };
        };
        const buildCaches = (buffer, samplesPerPixel, scrollOffset, width, clipStartSamplePosition = 0) => {
            return Array.from({ length: buffer.numberOfChannels }, (_, channelIndex) => {
                const samples = buffer.getChannelData(channelIndex);
                const cache = createChannelWaveformCache(samples);
                const first = getPixelSampleRange(0, scrollOffset, samplesPerPixel, clipStartSamplePosition, samples.length);
                const last = getPixelSampleRange(width - 1, scrollOffset, samplesPerPixel, clipStartSamplePosition, samples.length);
                ensureWaveformRangeCached(samples, cache, first.start, last.end);
                return cache;
            });
        };
        const summarizeColumns = (
            buffer,
            caches,
            samplesPerPixel,
            scrollOffset,
            width,
            clipStartSamplePosition,
        ) => {
            let checksum = 0;
            for (let channelIndex = 0; channelIndex < buffer.numberOfChannels; channelIndex++) {
                const samples = buffer.getChannelData(channelIndex);
                for (let pixel = 0; pixel < width; pixel++) {
                    const range = getPixelSampleRange(
                        pixel,
                        scrollOffset,
                        samplesPerPixel,
                        clipStartSamplePosition,
                        samples.length,
                    );
                    const summary = summarizeCachedWaveformRange(
                        samples,
                        caches[channelIndex],
                        range.start,
                        range.end,
                        samplesPerPixel,
                    );
                    checksum += summary.min + summary.max + summary.rms + summary.count;
                }
            }
            return checksum;
        };
        const countCanvasCommands = (context, draw) => {
            const methods = [
                'clearRect', 'fillRect', 'stroke', 'beginPath', 'moveTo', 'lineTo',
                'save', 'clip', 'restore',
            ];
            const counts = Object.fromEntries(methods.map((method) => [method, 0]));
            const countedContext = new Proxy(context, {
                get(target, property) {
                    const value = Reflect.get(target, property, target);
                    if (typeof value !== 'function') return value;
                    if (!(property in counts)) return value.bind(target);
                    return (...args) => {
                        counts[property]++;
                        return value.apply(target, args);
                    };
                },
                set(target, property, value) {
                    return Reflect.set(target, property, value, target);
                },
            });
            state.setCtx(countedContext);
            try {
                draw();
            } finally {
                state.setCtx(context);
            }
            return counts;
        };
        const measureMinimumZoom = async (buffer, width) => {
            const samplesPerPixel = buffer.length / width;
            state.setAudioBuffer(buffer);
            state.setTrackStartOffset(0);
            state.setSelectionStart(0);
            state.setSelectionEnd(0);
            state.setIsPlaying(false);
            state.setZoomLevel(1);
            state.setScrollOffset(0);
            await frameBoundary();

            const coldDrawTimes = [];
            for (let repetition = 0; repetition < 5; repetition++) {
                state.setAudioBuffer(buffer);
                const start = performance.now();
                drawWaveform();
                coldDrawTimes.push(performance.now() - start);
            }
            const cache = state.waveformCache;
            if (!cache || state.cacheDirty || !state.ctx) {
                throw new Error('Minimum-zoom cold draw did not complete cache construction');
            }

            let cacheWarmup = buildCaches(buffer, samplesPerPixel, 0, width);
            const cacheStatsAfterWarmup = cacheStats(cacheWarmup);
            cacheWarmup = [];
            const cacheConstructionTimes = [];
            for (let repetition = 0; repetition < 5; repetition++) {
                const start = performance.now();
                let caches = buildCaches(buffer, samplesPerPixel, 0, width);
                cacheConstructionTimes.push(performance.now() - start);
                caches = [];
            }

            const warmDrawTimes = [];
            for (let repetition = 0; repetition < 21; repetition++) {
                const start = performance.now();
                drawWaveform();
                warmDrawTimes.push(performance.now() - start);
            }

            const summaryTimes = [];
            let checksum = 0;
            const summaryArgs = [buffer, cache, samplesPerPixel, 0, width, 0];
            summarizeColumns(...summaryArgs);
            for (let repetition = 0; repetition < 7; repetition++) {
                const start = performance.now();
                checksum += summarizeColumns(...summaryArgs);
                summaryTimes.push(performance.now() - start);
            }

            const showClipping = state.showClipping;
            const clippingDisabledDrawTimes = [];
            let clippingDisabledCanvasCommandCounts = null;
            state.setShowClipping(false);
            try {
                await frameBoundary();
                for (let repetition = 0; repetition < 21; repetition++) {
                    const start = performance.now();
                    drawWaveform();
                    clippingDisabledDrawTimes.push(performance.now() - start);
                }
                clippingDisabledCanvasCommandCounts = countCanvasCommands(state.ctx, drawWaveform);
            } finally {
                state.setShowClipping(showClipping);
                await frameBoundary();
            }

            const firstRange = getPixelSampleRange(0, 0, samplesPerPixel, 0, buffer.length);
            const lastRange = getPixelSampleRange(width - 1, 0, samplesPerPixel, 0, buffer.length);
            return {
                zoom: state.zoomLevel,
                samplesPerPixel,
                visibleSampleRange: { start: firstRange.start, end: lastRange.end },
                coldDraw: summarize(coldDrawTimes),
                cacheConstruction: {
                    warmups: 1,
                    cache: cacheStatsAfterWarmup,
                    ...summarize(cacheConstructionTimes),
                },
                warmDraw: summarize(warmDrawTimes),
                perColumnSummary: { ...summarize(summaryTimes), checksum },
                cache: cacheStats(cache),
                canvasCommandCounts: countCanvasCommands(state.ctx, drawWaveform),
                clippingDisabledWarmDraw: summarize(clippingDisabledDrawTimes),
                clippingDisabledCanvasCommandCounts,
            };
        };
        let demoCacheMemoryBytes = 0;
        let demoCachedSamples = 0;
        let demoCachedChunkCount = 0;
        let demoInitialCacheStats = null;
        const demoCacheBuildTimes = [];
        const demoColdDrawTimes = [];
        const demoWarmDrawTimes = [];
        const demoColumnSummaryTimes = [];
        let demoColumnSummaryChecksum = 0;
        let demoCanvasCommandCounts = null;
        let demoVisibleColumns = 0;
        let demoVisibleSampleRange = null;
        let demoSamplesPerPixelMeasured = 0;
        let demoCanvasDimensions = null;
        let demoMinimumZoom = null;

        try {
            const audioContext = state.audioCtx;
            const canvas = state.canvasInstance;
            if (!audioContext || !canvas || !originalState.audioBuffer) {
                throw new Error('The initialized audio context, canvas, or source buffer is unavailable');
            }

            const width = canvas.width;
            demoCanvasDimensions = { width: canvas.width, height: canvas.height };
            demoVisibleColumns = width * originalState.audioBuffer.numberOfChannels;
            const demoSamplesPerPixel = originalState.audioBuffer.length / (width * originalState.zoom);
            demoSamplesPerPixelMeasured = demoSamplesPerPixel;
            const demoClipStartSample = originalState.trackStartOffset * originalState.audioBuffer.sampleRate;
            const demoFirstRange = getPixelSampleRange(
                0,
                originalState.scroll,
                demoSamplesPerPixel,
                demoClipStartSample,
                originalState.audioBuffer.length,
            );
            const demoLastRange = getPixelSampleRange(
                width - 1,
                originalState.scroll,
                demoSamplesPerPixel,
                demoClipStartSample,
                originalState.audioBuffer.length,
            );
            demoVisibleSampleRange = { start: demoFirstRange.start, end: demoLastRange.end };
            let demoWarmupCaches = buildCaches(
                originalState.audioBuffer,
                demoSamplesPerPixel,
                originalState.scroll,
                width,
                demoClipStartSample,
            );
            const demoWarmupStats = cacheStats(demoWarmupCaches);
            demoCacheMemoryBytes = demoWarmupStats.cacheMemoryBytes;
            demoCachedSamples = demoWarmupStats.cachedSamples;
            demoCachedChunkCount = demoWarmupStats.cachedChunkCount;
            demoInitialCacheStats = demoWarmupStats;
            demoWarmupCaches = [];
            await frameBoundary();

            for (let repetition = 0; repetition < 7; repetition++) {
                const start = performance.now();
                let caches = buildCaches(
                    originalState.audioBuffer,
                    demoSamplesPerPixel,
                    originalState.scroll,
                    width,
                    demoClipStartSample,
                );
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
            const demoCaches = state.waveformCache;
            if (!demoCaches || !state.ctx) throw new Error('The demo macro draw did not initialize its cache or canvas context');
            for (let repetition = 0; repetition < 21; repetition++) {
                const start = performance.now();
                drawWaveform();
                demoWarmDrawTimes.push(performance.now() - start);
            }
            const demoSummaryArgs = [
                originalState.audioBuffer,
                demoCaches,
                demoSamplesPerPixel,
                originalState.scroll,
                width,
                originalState.trackStartOffset * originalState.audioBuffer.sampleRate,
            ];
            summarizeColumns(...demoSummaryArgs);
            for (let repetition = 0; repetition < 7; repetition++) {
                const start = performance.now();
                demoColumnSummaryChecksum += summarizeColumns(
                    ...demoSummaryArgs,
                );
                demoColumnSummaryTimes.push(performance.now() - start);
            }
            demoCanvasCommandCounts = countCanvasCommands(state.ctx, drawWaveform);
            demoMinimumZoom = await measureMinimumZoom(
                originalState.audioBuffer,
                canvas.width,
            );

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

                const width = canvas.width;
                const initialZoom = Math.max(1, buffer.duration / 15);
                const initialSamplesPerPixel = sampleCount / (width * initialZoom);
                const initialFirstRange = getPixelSampleRange(0, 0, initialSamplesPerPixel, 0, sampleCount);
                const initialLastRange = getPixelSampleRange(
                    width - 1,
                    0,
                    initialSamplesPerPixel,
                    0,
                    sampleCount,
                );
                let warmupCaches = buildCaches(buffer, initialSamplesPerPixel, 0, width);
                const initialCacheStats = cacheStats(warmupCaches);
                warmupCaches = [];
                await frameBoundary();

                const cacheBuildTimes = [];
                for (let repetition = 0; repetition < 7; repetition++) {
                    const start = performance.now();
                    let caches = buildCaches(buffer, initialSamplesPerPixel, 0, width);
                    cacheBuildTimes.push(performance.now() - start);
                    caches = [];
                }

                state.setAudioBuffer(buffer);
                state.setTrackStartOffset(0);
                state.setSelectionStart(0);
                state.setSelectionEnd(0);
                state.setZoomLevel(initialZoom);
                state.setScrollOffset(0);

                const coldDrawTimes = [];
                let cacheAfterColdDraw = null;
                let coldDrawCacheStats = null;
                for (let repetition = 0; repetition < 5; repetition++) {
                    state.setAudioBuffer(buffer);
                    const start = performance.now();
                    drawWaveform();
                    coldDrawTimes.push(performance.now() - start);
                    if (state.cacheDirty || !state.waveformCache) {
                        throw new Error('The macro renderer did not populate its cache on a cold draw');
                    }
                    cacheAfterColdDraw = state.waveformCache;
                    coldDrawCacheStats = cacheStats(state.waveformCache);
                }
                const warmDrawTimes = [];
                for (let repetition = 0; repetition < 21; repetition++) {
                    const start = performance.now();
                    drawWaveform();
                    warmDrawTimes.push(performance.now() - start);
                }

                const summaryCaches = state.waveformCache;
                if (!summaryCaches || !state.ctx) throw new Error('The synthetic macro draw did not initialize its cache or canvas context');
                const columnSummaryTimes = [];
                let columnSummaryChecksum = 0;
                const summaryArgs = [buffer, summaryCaches, initialSamplesPerPixel, 0, width, 0];
                summarizeColumns(...summaryArgs);
                for (let repetition = 0; repetition < 7; repetition++) {
                    const start = performance.now();
                    columnSummaryChecksum += summarizeColumns(
                        ...summaryArgs,
                    );
                    columnSummaryTimes.push(performance.now() - start);
                }
                const canvasCommandCounts = countCanvasCommands(state.ctx, drawWaveform);

                const profileSamplesPerPixel = 512;
                const profileZoom = sampleCount / (width * profileSamplesPerPixel);
                state.setZoomLevel(profileZoom);
                state.setScrollOffset(0);
                const cachedZoomDrawTimes = [];
                for (let repetition = 0; repetition < 21; repetition++) {
                    const start = performance.now();
                    drawWaveform();
                    cachedZoomDrawTimes.push(performance.now() - start);
                }
                const cacheAfterCachedZoom = cacheStats(state.waveformCache);
                const cacheReusedAfterCachedZoom = state.waveformCache === cacheAfterColdDraw;

                const uncachedScrollTimes = [];
                const uncachedScrollNewSamples = [];
                const uncachedScrollNewChunks = [];
                const uncachedScrollWarmTimes = [];
                const uncachedScrollOffset = Math.max(0, width * profileZoom - width) * 0.45;
                const uncachedScrollFirstRange = getPixelSampleRange(
                    0,
                    uncachedScrollOffset,
                    profileSamplesPerPixel,
                    0,
                    sampleCount,
                );
                const uncachedScrollLastRange = getPixelSampleRange(
                    width - 1,
                    uncachedScrollOffset,
                    profileSamplesPerPixel,
                    0,
                    sampleCount,
                );
                for (let repetition = 0; repetition < 5; repetition++) {
                    state.setAudioBuffer(buffer);
                    state.setZoomLevel(profileZoom);
                    state.setScrollOffset(0);
                    drawWaveform();
                    const cacheBeforeScroll = cacheStats(state.waveformCache);
                    state.setScrollOffset(uncachedScrollOffset);
                    const start = performance.now();
                    drawWaveform();
                    uncachedScrollTimes.push(performance.now() - start);
                    const cacheAfterScroll = cacheStats(state.waveformCache);
                    uncachedScrollNewSamples.push(cacheAfterScroll.cachedSamples - cacheBeforeScroll.cachedSamples);
                    uncachedScrollNewChunks.push(cacheAfterScroll.cachedChunkCount - cacheBeforeScroll.cachedChunkCount);
                    for (let warmup = 0; warmup < 3; warmup++) drawWaveform();
                    const warmStart = performance.now();
                    drawWaveform();
                    uncachedScrollWarmTimes.push(performance.now() - warmStart);
                }
                const cacheAfterUncachedScrollProfile = state.waveformCache;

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
                    { name: 'initial-viewport-macro', samplesPerPixel: initialSamplesPerPixel, scrollFraction: 0 },
                    { name: 'same-macro-zoom', samplesPerPixel: 32, scrollFraction: 0 },
                    { name: 'macro-zoom-and-scroll', samplesPerPixel: 512, scrollFraction: 0.45 },
                    { name: 'zoomed-out-macro', samplesPerPixel: 2048, scrollFraction: 0.2 },
                    { name: 'medium-detail', samplesPerPixel: 1, scrollFraction: 0.2 },
                    { name: 'micro-detail', samplesPerPixel: 0.25, scrollFraction: 0.2 },
                    { name: 'selection-overlay', samplesPerPixel: 32, scrollFraction: 0, selection: true },
                    { name: 'playback-state-redraw', samplesPerPixel: 32, scrollFraction: 0, playback: true },
                ];
                const redraws = [];

                for (const viewCase of viewCases) {
                    const cacheStatsBeforeView = cacheStats(state.waveformCache);
                    const zoom = sampleCount / (width * viewCase.samplesPerPixel);
                    const maximumScroll = Math.max(0, width * zoom - width);
                    state.setZoomLevel(zoom);
                    state.setScrollOffset(maximumScroll * viewCase.scrollFraction);
                    state.setSelectionStart(viewCase.selection ? buffer.duration * 0.2 : 0);
                    state.setSelectionEnd(viewCase.selection ? buffer.duration * 0.8 : 0);
                    state.setIsPlaying(!!viewCase.playback);
                    await frameBoundary();

                    for (let warmup = 0; warmup < 3; warmup++) drawWaveform();
                    const cacheStatsAfterWarmup = cacheStats(state.waveformCache);

                    const drawTimes = [];
                    for (let repetition = 0; repetition < 21; repetition++) {
                        const start = performance.now();
                        drawWaveform();
                        drawTimes.push(performance.now() - start);
                    }
                    const cacheStatsAfterRedraws = cacheStats(state.waveformCache);
                    redraws.push({
                        view: viewCase.name,
                        samplesPerPixel: viewCase.samplesPerPixel,
                        newlyCachedSamples: cacheStatsAfterWarmup.cachedSamples - cacheStatsBeforeView.cachedSamples,
                        cachedSamplesAfterTimedRedraws: cacheStatsAfterRedraws.cachedSamples,
                        timedRedrawAddedSamples: cacheStatsAfterRedraws.cachedSamples - cacheStatsAfterWarmup.cachedSamples,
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
                const cacheReusedAfterViews = cacheBeforeViewChanges === cacheAfterUncachedScrollProfile && !state.cacheDirty;
                state.setAudioBuffer(buffer);
                const invalidated = state.waveformCache === null && state.cacheDirty;
                state.setZoomLevel(initialZoom);
                state.setScrollOffset(0);
                drawWaveform();
                const rebuiltAfterReplacement = state.waveformCache !== cacheBeforeViewChanges && !state.cacheDirty;
                const cacheStatsAfterReplacement = cacheStats(state.waveformCache);
                const minimumZoom = await measureMinimumZoom(buffer, width);

                scenarios.push({
                    name: scenario.name,
                    sampleRate: scenario.sampleRate,
                    channels: scenario.channels,
                    durationSeconds: scenario.durationSeconds,
                    samplesPerChannel: sampleCount,
                    audioBufferBytes: sampleCount * scenario.channels * Float32Array.BYTES_PER_ELEMENT,
                    initialViewportSamplesPerPixel: initialSamplesPerPixel,
                    initialVisibleSampleRange: { start: initialFirstRange.start, end: initialLastRange.end },
                    initialViewportCache: initialCacheStats,
                    canvas: { width, height: canvas.height },
                    cacheConstruction: {
                        includes: 'create per-channel caches and summarize chunks intersecting the initial 15-second viewport; excludes AudioBuffer creation and drawing',
                        warmups: 1,
                        ...summarize(cacheBuildTimes),
                    },
                    coldMacroDraw: {
                        includes: 'setAudioBuffer invalidation followed by synchronous initial-viewport draw and lazy chunk construction',
                        warmups: 0,
                        cacheAfterDraw: coldDrawCacheStats,
                        ...summarize(coldDrawTimes),
                    },
                    warmMacroDraw: {
                        includes: 'synchronous drawWaveform with the initial viewport chunks already cached',
                        warmups: 0,
                        ...summarize(warmDrawTimes),
                    },
                    profileStages: {
                        visibleColumns: width * scenario.channels,
                        perColumnSummary: {
                            includes: 'production pixel-range mapping and summarizeCachedWaveformRange for every channel/column with chunks already cached; excludes Canvas calls',
                            ...summarize(columnSummaryTimes),
                            checksum: columnSummaryChecksum,
                        },
                        canvasCommandCounts: {
                            includes: 'diagnostic counted draw; wrappers count calls but this draw is not timed',
                            commands: canvasCommandCounts,
                        },
                    },
                    cachedZoomRedraw: {
                        includes: 'zoom to the existing 512-samples-per-pixel macro view at scroll zero, entirely inside the initial cached region',
                        samplesPerPixel: profileSamplesPerPixel,
                        reusedColdDrawCache: cacheReusedAfterCachedZoom,
                        cacheAfterView: cacheAfterCachedZoom,
                        ...summarize(cachedZoomDrawTimes),
                    },
                    uncachedScrollRedraw: {
                        includes: 'reset cache, draw the existing 512-samples-per-pixel view at scroll zero, then time scrolling to 45% of that view’s scroll range',
                        samplesPerPixel: profileSamplesPerPixel,
                        scrollOffset: uncachedScrollOffset,
                        visibleSampleRange: {
                            start: uncachedScrollFirstRange.start,
                            end: uncachedScrollLastRange.end,
                        },
                        newlyCachedSamples: uncachedScrollNewSamples,
                        newlyCachedChunks: uncachedScrollNewChunks,
                        cold: summarize(uncachedScrollTimes),
                        warmAtNewRegion: summarize(uncachedScrollWarmTimes),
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
                        cacheAfterReplacementDraw: cacheStatsAfterReplacement,
                    },
                    minimumZoom,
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
                samplesPerPixel: demoSamplesPerPixelMeasured,
                canvas: demoCanvasDimensions,
                visibleSampleRange: demoVisibleSampleRange,
                cacheMemoryBytes: demoCacheMemoryBytes,
                cachedSamples: demoCachedSamples,
                cachedChunkCount: demoCachedChunkCount,
                initialViewportCache: demoInitialCacheStats,
                cacheConstruction: {
                    includes: 'create per-channel caches and summarize chunks intersecting the actual initial viewport; excludes loading, decoding, and drawing',
                    warmups: 1,
                    ...summarize(demoCacheBuildTimes),
                },
                coldMacroDraw: {
                    includes: 'setAudioBuffer invalidation followed by synchronous drawWaveform initial-viewport chunk construction and canvas command submission',
                    warmups: 0,
                    ...summarize(demoColdDrawTimes),
                },
                warmMacroDraw: {
                    includes: 'synchronous drawWaveform with the initial viewport chunks already cached',
                    warmups: 0,
                    ...summarize(demoWarmDrawTimes),
                },
                profileStages: {
                    visibleColumns: demoVisibleColumns,
                    perColumnSummary: {
                        includes: 'production pixel-range mapping and summarizeCachedWaveformRange for every channel/column with chunks already cached; excludes Canvas calls',
                        ...summarize(demoColumnSummaryTimes),
                        checksum: demoColumnSummaryChecksum,
                    },
                    canvasCommandCounts: {
                        includes: 'diagnostic counted draw; wrappers count calls but this draw is not timed',
                        commands: demoCanvasCommandCounts,
                    },
                },
                minimumZoom: demoMinimumZoom,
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
        expect(scenario.cacheLifecycle).toMatchObject({
            cacheReadyAfterColdDraw: true,
            reusedAcrossZoomAndScroll: true,
            bufferReplacementInvalidated: true,
            rebuiltOnNextMacroDraw: true,
        });
        expect(scenario.initialViewportCache.cachedSamples).toBeLessThan(
            scenario.samplesPerChannel * scenario.channels,
        );
        expect(scenario.coldMacroDraw.cacheAfterDraw.cachedSamples).toBeGreaterThan(0);
        expect(scenario.redraws.views.every((view) => view.timedRedrawAddedSamples === 0)).toBe(true);
        expect(scenario.warmMacroDraw.repetitions).toBe(21);
        expect(scenario.profileStages.perColumnSummary.repetitions).toBe(7);
        expect(scenario.profileStages.perColumnSummary.checksum).toBeGreaterThan(0);
        expect(scenario.profileStages.canvasCommandCounts.commands.fillRect).toBeGreaterThan(0);
        expect(scenario.cachedZoomRedraw.reusedColdDrawCache).toBe(true);
        expect(scenario.cachedZoomRedraw.cacheAfterView.cachedSamples).toBe(
            scenario.coldMacroDraw.cacheAfterDraw.cachedSamples,
        );
        expect(scenario.uncachedScrollRedraw.newlyCachedSamples.every((count) => count > 0)).toBe(true);
        expect(scenario.uncachedScrollRedraw.newlyCachedChunks.every((count) => count > 0)).toBe(true);
        expect(scenario.uncachedScrollRedraw.cold.repetitions).toBe(5);
        expect(scenario.uncachedScrollRedraw.warmAtNewRegion.repetitions).toBe(5);
        expect(scenario.cacheConstruction.repetitions).toBe(7);
        expect(scenario.coldMacroDraw.repetitions).toBe(5);
        expect(scenario.resizeAndDraw.repetitions).toBe(21);
        expect(scenario.resizeAndDraw.resizedBackingWidths).toHaveLength(2);
        expect(scenario.redraws.views).toHaveLength(8);
    }

    console.log(`Waveform first-draw and cache benchmark: ${JSON.stringify({ firstVisible, ...measurements })}`);
});
