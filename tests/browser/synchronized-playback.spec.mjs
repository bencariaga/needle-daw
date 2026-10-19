import { expect, test } from '@playwright/test';

async function enterEditor(page) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
}

async function readDownload(download) {
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    return Buffer.concat(chunks);
}

async function createProject(page, trackSpecs, title = 'Synchronized Playback') {
    return page.evaluate(
        async ({ specs, projectTitle }) => {
            const project = await import('/src/ts/project.ts');
            const state = await import('/src/ts/main-page/track-waveform/state.ts');
            project.newProject(projectTitle);
            const context = state.audioCtx;
            await context.resume();
            const tracks = [];

            for (const [index, spec] of specs.entries()) {
                if (spec.empty) {
                    tracks.push(project.addTrack(spec.name));
                    continue;
                }

                const frameCount = Math.max(1, Math.round(context.sampleRate * spec.duration));
                const buffer = context.createBuffer(spec.channels ?? 1, frameCount, context.sampleRate);
                for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
                    buffer.getChannelData(channel).fill((index + channel + 1) / 10);
                }
                if (index === 0) {
                    state.setAudioBuffer(buffer);
                    project.updateTrackProperties(project.getProject().selectedTrackId, {
                        name: spec.name,
                        startOffset: spec.startOffset ?? 0,
                        gainDb: spec.gainDb ?? 0,
                        pan: spec.pan ?? 0,
                        muted: spec.muted ?? false,
                        soloed: spec.soloed ?? false,
                    });
                    tracks.push(project.getSelectedTrack());
                } else {
                    const track = project.addAudioTrack(buffer, spec.name);
                    project.updateTrackProperties(track.id, {
                        startOffset: spec.startOffset ?? 0,
                        gainDb: spec.gainDb ?? 0,
                        pan: spec.pan ?? 0,
                        muted: spec.muted ?? false,
                        soloed: spec.soloed ?? false,
                    });
                    tracks.push(track);
                }
            }

            return tracks.map(({ id, name }) => ({ id, name }));
        },
        { specs: trackSpecs, projectTitle: title },
    );
}

async function instrumentSources(page) {
    await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const context = state.audioCtx;
        window.__playbackSpy = { sources: [], starts: [], stops: [], ended: [] };
        const createBufferSource = context.createBufferSource.bind(context);
        context.createBufferSource = () => {
            const source = createBufferSource();
            const originalStart = source.start.bind(source);
            const originalStop = source.stop.bind(source);
            const trackId = () => project.getTracks().find((track) => track.audioBuffer === source.buffer)?.id ?? null;

            source.start = (...args) => {
                window.__playbackSpy.starts.push({ trackId: trackId(), args, buffer: source.buffer });
                return originalStart(...args);
            };
            source.stop = (...args) => {
                window.__playbackSpy.stops.push({ trackId: trackId(), args });
                return originalStop(...args);
            };
            source.addEventListener('ended', () => window.__playbackSpy.ended.push(trackId()));
            window.__playbackSpy.sources.push(source);
            return source;
        };
    });
}

test('schedules each audible track on one clock with its own buffer and timeline offset', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'Base', duration: 2 },
        { name: 'Delayed', duration: 1, startOffset: 0.5, gainDb: -3, pan: 0.4 },
        { name: 'Empty', empty: true },
        { name: 'Muted', duration: 1, muted: true },
    ]);
    await instrumentSources(page);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        const now = state.audioCtx.currentTime;
        playback.play();
        return {
            now,
            startTime: state.startTime,
            isPlaying: state.isPlaying,
            sources: state.audioSources.length,
            scheduled: window.__playbackSpy.starts.map(({ trackId, args, buffer }) => ({
                trackId,
                when: args[0],
                offset: args[1],
                usesOwnBuffer: buffer === project.getTracks().find((track) => track.id === trackId)?.audioBuffer,
            })),
        };
    });

    expect(result.isPlaying).toBe(true);
    expect(result.sources).toBe(2);
    expect(result.scheduled[0]).toMatchObject({ trackId: tracks[0].id, offset: 0, usesOwnBuffer: true });
    expect(result.scheduled[1]).toMatchObject({ trackId: tracks[1].id, offset: 0, usesOwnBuffer: true });
    expect(result.scheduled[0].when).toBeCloseTo(result.now, 3);
    expect(result.scheduled[1].when - result.scheduled[0].when).toBeCloseTo(0.5, 3);
    expect(result.scheduled[0].when - result.startTime).toBeCloseTo(0, 3);
    expect(result.scheduled[1].when - result.startTime).toBeCloseTo(0.5, 3);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('selection does not restart playback; pause, resume, and repeated stop keep one shared position', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'First', duration: 0.1 },
        { name: 'Second', duration: 30, startOffset: 0.25 },
        { name: 'Empty', empty: true },
    ]);
    await instrumentSources(page);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const project = await import('/src/ts/project.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
        project.selectTrack(project.getTracks()[2].id);
        window.__timeAfterSelection = (await import('/src/ts/main-page/track-waveform/renderer/calculations/current-time.ts')).getCurrentTime();
        window.__startTimeAfterSelection = state.startTime;
    });
    await expect.poll(() => page.evaluate(() => window.__playbackSpy.starts.length)).toBe(2);
    await expect.poll(() => page.evaluate(() => window.__playbackSpy.ended.length)).toBe(1);
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return (await import('/src/ts/main-page/track-waveform/renderer/calculations/current-time.ts')).getCurrentTime();
            }),
        )
        .toBeGreaterThan(0.1);
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioSources.length)).toBe(1);

    const paused = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.stop(true);
        const pauseTime = state.pauseTime;
        playback.play();
        playback.play();
        return {
            pauseTime,
            resumedStartTime: state.startTime,
            starts: window.__playbackSpy.starts.map(({ trackId, args }) => ({ trackId, when: args[0], offset: args[1] })),
            sourceCount: state.audioSources.length,
        };
    });

    expect(paused.pauseTime).toBeGreaterThan(0.05);
    expect(paused.sourceCount).toBe(1);
    expect(paused.starts).toHaveLength(3);
    for (const scheduled of paused.starts.slice(2)) {
        const track = tracks.find(({ id }) => id === scheduled.trackId);
        const trackOffset = track?.name === 'Second' ? 0.25 : 0;
        expect(scheduled.when - paused.resumedStartTime).toBeCloseTo(Math.max(paused.pauseTime, trackOffset), 3);
        expect(scheduled.offset).toBeCloseTo(Math.max(0, paused.pauseTime - trackOffset), 3);
    }

    const stopped = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.stop(true);
        playback.stop(true);
        return { isPlaying: state.isPlaying, sourceCount: state.audioSources.length, stoppedSources: window.__playbackSpy.stops.length };
    });
    expect(stopped).toEqual({ isPlaying: false, sourceCount: 0, stoppedSources: 2 });
});

test('a shorter source ending does not stop the longer track; final completion permits replay', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [
        { name: 'Short', duration: 0.15 },
        { name: 'Long', duration: 0.8 },
    ]);
    await instrumentSources(page);

    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).play());
    await expect.poll(() => page.evaluate(() => window.__playbackSpy.ended.length), { timeout: 3000 }).toBe(1);
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.isPlaying && state.audioSources.length === 1;
            }),
        )
        .toBe(true);
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).playbackStatus), { timeout: 3000 }).toBe('stopped');
    await expect.poll(() => page.evaluate(() => window.__playbackSpy.ended.length), { timeout: 3000 }).toBe(2);

    const replay = await page.evaluate(async () => {
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        playback.play();
        return { isPlaying: state.isPlaying, sourceCount: state.audioSources.length };
    });
    expect(replay).toEqual({ isPlaying: true, sourceCount: 2 });
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('no-audio playback stays stopped and project replacement stops every active source', async ({ page }) => {
    await enterEditor(page);
    await page.evaluate(async () => (await import('/src/ts/project.ts')).newProject('Empty'));
    await instrumentSources(page);
    const noAudio = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
        return { isPlaying: state.isPlaying, playbackStatus: state.playbackStatus, sourceCount: window.__playbackSpy.sources.length };
    });
    expect(noAudio).toEqual({ isPlaying: false, playbackStatus: 'stopped', sourceCount: 0 });

    await createProject(page, [{ name: 'Single', duration: 2 }]);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).play());
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioSources.length)).toBe(1);

    const replacement = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        project.newProject('Replaced');
        return {
            title: project.getProject().title,
            isPlaying: state.isPlaying,
            sourceCount: state.audioSources.length,
            stopCalls: window.__playbackSpy.stops.length,
        };
    });
    expect(replacement).toEqual({ title: 'Replaced', isPlaying: false, sourceCount: 0, stopCalls: 1 });
});

test('opening a saved project stops old sources and ignores their stale completion', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Saved Audio', duration: 1 }], 'Persisted Project');
    const downloadPromise = page.waitForEvent('download');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).saveProjectFile());
    const projectBytes = await readDownload(await downloadPromise);

    await createProject(page, [{ name: 'Current Audio', duration: 2 }], 'Active Project');
    await instrumentSources(page);
    await page.evaluate(async () => {
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
        window.__staleSourceEnd = window.__playbackSpy.sources[0].onended;
    });
    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'saved-project.needle', mimeType: 'application/octet-stream', buffer: projectBytes });

    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getProject().title)).toBe('Persisted Project');
    const loaded = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__staleSourceEnd?.(new Event('ended'));
        return {
            title: project.getProject().title,
            isPlaying: state.isPlaying,
            playbackStatus: state.playbackStatus,
            activeSources: state.audioSources.length,
            stopCalls: window.__playbackSpy.stops.length,
            loadedFrames: project.getTracks()[0].audioBuffer?.length,
        };
    });
    expect(loaded.title).toBe('Persisted Project');
    expect(loaded.isPlaying).toBe(false);
    expect(loaded.playbackStatus).toBe('stopped');
    expect(loaded.activeSources).toBe(0);
    expect(loaded.stopCalls).toBe(1);
    expect(loaded.loadedFrames).toBeGreaterThan(0);
});
