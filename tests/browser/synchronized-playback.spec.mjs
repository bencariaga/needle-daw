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
        playback.play();
        return {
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

test('starting from a nonzero project time schedules only remaining clips at correct offsets', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'Already Ended', duration: 0.5 },
        { name: 'Current', duration: 2, startOffset: 1 },
        { name: 'Empty', empty: true },
        { name: 'Later', duration: 1, startOffset: 3 },
    ]);
    await instrumentSources(page);

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        state.setPauseTime(1.25);
        playback.play();
        return {
            startTime: state.startTime,
            sources: state.audioSources.length,
            scheduled: window.__playbackSpy.starts.map(({ trackId, args }) => ({ trackId, when: args[0], offset: args[1] })),
        };
    });

    expect(result.sources).toBe(2);
    expect(result.scheduled.map(({ trackId }) => trackId)).toEqual([tracks[1].id, tracks[3].id]);
    expect(result.scheduled[0].offset).toBeCloseTo(0.25, 3);
    expect(result.scheduled[1].offset).toBe(0);
    expect(result.scheduled[0].when - result.startTime).toBeCloseTo(1.25, 3);
    expect(result.scheduled[1].when - result.startTime).toBeCloseTo(3, 3);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('solo eligibility schedules only soloed audio tracks', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'Normal', duration: 2 },
        { name: 'Solo', duration: 2, soloed: true },
        { name: 'Muted', duration: 2, muted: true },
    ]);
    await instrumentSources(page);

    const scheduledTrackIds = await page.evaluate(async () => {
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
        return window.__playbackSpy.starts.map(({ trackId }) => trackId);
    });

    expect(scheduledTrackIds).toEqual([tracks[1].id]);
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('rendered Warp and Tape replacements stop every active source first', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [
        { name: 'Primary', duration: 2 },
        { name: 'Secondary', duration: 2, startOffset: 0.25 },
    ]);
    await instrumentSources(page);

    const warpResult = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        const warp = await import('/src/ts/main-page/track-waveform/audio/warp.ts');
        const originalBuffer = state.audioBuffer;
        playback.play();
        warp.applyRenderedWarp();
        return {
            replacedBuffer: state.audioBuffer !== originalBuffer,
            isPlaying: state.isPlaying,
            sourceCount: state.audioSources.length,
            stoppedCount: window.__playbackSpy.stops.length,
        };
    });

    expect(warpResult).toEqual({ replacedBuffer: true, isPlaying: false, sourceCount: 0, stoppedCount: 2 });

    const tapeResult = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        const tape = await import('/src/ts/main-page/track-waveform/audio/tape.ts');
        tape.updateTapeSettings({ duration: 0.1 });
        const originalBuffer = state.audioBuffer;
        playback.play();
        tape.applyRenderedTapeEffect();
        return {
            replacedBuffer: state.audioBuffer !== originalBuffer,
            isPlaying: state.isPlaying,
            sourceCount: state.audioSources.length,
            stoppedCount: window.__playbackSpy.stops.length,
        };
    });

    expect(tapeResult).toEqual({ replacedBuffer: true, isPlaying: false, sourceCount: 0, stoppedCount: 4 });
});

test('track property updates reject invalid timeline offsets without poisoning playback', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'Valid', duration: 2 },
        { name: 'Offset', duration: 2, startOffset: 1 },
    ]);
    await instrumentSources(page);

    const result = await page.evaluate(
        async ({ invalidTrackId }) => {
            const project = await import('/src/ts/project.ts');
            const state = await import('/src/ts/main-page/track-waveform/state.ts');
            const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
            let rejected = false;
            try {
                project.updateTrackProperties(invalidTrackId, { startOffset: Number.NaN });
            } catch (error) {
                rejected = error instanceof RangeError;
            }
            playback.play();
            return {
                rejected,
                offset: project.getTracks().find(({ id }) => id === invalidTrackId)?.startOffset,
                isPlaying: state.isPlaying,
                sourceCount: state.audioSources.length,
            };
        },
        { invalidTrackId: tracks[1].id },
    );

    expect(result).toEqual({ rejected: true, offset: 1, isPlaying: true, sourceCount: 2 });
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('replaying a suspended session resumes the context without creating duplicate sources', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Audio', duration: 5 }]);
    await instrumentSources(page);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        window.__suspendedContext = state.audioCtx;
        window.__suspendedGain = state.gainNode;
        playback.play();
        await state.audioCtx.suspend();
        playback.play();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx.state)).toBe('running');

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            isPlaying: state.isPlaying,
            sources: state.audioSources.length,
            starts: window.__playbackSpy.starts.length,
            sameContext: state.audioCtx === window.__suspendedContext,
            sameGain: state.gainNode === window.__suspendedGain,
        };
    });
    expect(result).toEqual({ isPlaying: true, sources: 1, starts: 1, sameContext: true, sameGain: true });
    await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/audio/playback/index.ts')).stop(true));
});

test('a closed context recovers its graph and project state without re-decoding audio', async ({ page }) => {
    await enterEditor(page);
    const tracks = await createProject(page, [
        { name: 'Audio', duration: 5, startOffset: 0.2, gainDb: -4, pan: -0.3, soloed: true },
        { name: 'Muted', duration: 3, muted: true },
    ]);
    await instrumentSources(page);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const eq = await import('/src/ts/main-page/track-waveform/audio/eq.ts');
        const compressor = await import('/src/ts/main-page/track-waveform/audio/compressor.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        eq.updateBand(eq.eqBands[1].id, { gain: 3 });
        compressor.updateCompressorSettings({ makeupGain: 2, mix: 0.5 });
        const edges = [];
        const connect = AudioNode.prototype.connect;
        window.__originalConnect = connect;
        AudioNode.prototype.connect = function (destination, ...args) {
            edges.push({ source: this, destination });
            return connect.call(this, destination, ...args);
        };
        window.__recoveryEdges = edges;
        window.addEventListener('audio-context-recovery-start', () => edges.splice(0), { once: true });
        playback.play();
        await new Promise((resolve) => requestAnimationFrame(resolve));
        const oldContext = state.audioCtx;
        window.__expectedOldContext = oldContext;
        window.__expectedBuffers = (await import('/src/ts/project.ts')).getTracks().map(({ audioBuffer }) => audioBuffer);
        window.__staleSourceEnd = window.__playbackSpy.sources[0].onended;
        window.addEventListener(
            'audio-context-recovery-start',
            () => {
                window.__recoveryPosition = oldContext.currentTime - state.startTime;
            },
            { once: true },
        );
        await oldContext.close();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx !== window.__expectedOldContext)).toBe(true);
    const expectedPosition = await page.evaluate(() => window.__recoveryPosition);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const eq = await import('/src/ts/main-page/track-waveform/audio/eq.ts');
        const compressor = await import('/src/ts/main-page/track-waveform/audio/compressor.ts');
        const setup = await import('/src/ts/main-page/track-waveform/audio/setup/index.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        const context = state.audioCtx;
        const edges = window.__recoveryEdges;
        const sourcesAfterRecovery = state.audioSources.length;
        const pauseTimeAfterRecovery = state.pauseTime;
        const recoveryEdgeCount = edges.length;
        setup.initAudio();
        setup.initAudio();
        const idempotent = state.audioCtx === context && edges.length === recoveryEdgeCount;
        window.__staleSourceEnd?.(new Event('ended'));
        playback.play();
        const resumedSources = state.audioSources.length;
        playback.stop(true);
        return {
            contextReplaced: context !== window.__expectedOldContext,
            isPlaying: state.isPlaying,
            playbackStatusAfterRecovery: state.playbackStatus,
            pauseTime: pauseTimeAfterRecovery,
            idempotent,
            sourcesAfterRecovery,
            resumedSources,
            buffersPreserved: project
                .getTracks()
                .map(({ audioBuffer }) => audioBuffer)
                .every((buffer, index) => buffer === window.__expectedBuffers[index]),
            tracksPreserved: project.getTracks().map(({ id, name, startOffset, gainDb, pan, muted, soloed, collapsed, isSelected }) => ({ id, name, startOffset, gainDb, pan, muted, soloed, collapsed, isSelected })),
            nodesUseNewContext: [state.gainNode, state.pannerNode, eq.eqInputNode, eq.eqOutputNode, eq.preAnalyserNode, eq.postAnalyserNode, compressor.compInputNode, compressor.compOutputNode, compressor.compressorNode, compressor.dryGainNode, compressor.wetGainNode, compressor.makeupGainNode, compressor.inputAnalyser, compressor.outputAnalyser, compressor.scFilterNode].every((node) => node?.context === context),
            graphEdges: {
                allNodesUseNewContext: edges.every(({ source, destination }) => source.context === context && (destination === context.destination || destination.context === context)),
                masterToEq: edges.some(({ source, destination }) => source === state.gainNode && destination === eq.eqInputNode),
                eqToCompressor: edges.some(({ source, destination }) => source === eq.eqOutputNode && destination === compressor.compInputNode),
                compressorToPanner: edges.some(({ source, destination }) => source === compressor.compOutputNode && destination === state.pannerNode),
                pannerToOutput: edges.some(({ source, destination }) => source === state.pannerNode && destination === context.destination),
            },
            effectSettingsPreserved: eq.eqBands[1].gain === 3 && compressor.compressorSettings.makeupGain === 2 && compressor.compressorSettings.mix === 0.5,
            statusMessage: state.statusRightText,
        };
    });
    expect(result.contextReplaced).toBe(true);
    expect(result.isPlaying).toBe(false);
    expect(result.playbackStatusAfterRecovery).toBe('paused');
    expect(result.pauseTime).toBeCloseTo(expectedPosition, 2);
    expect(result.idempotent).toBe(true);
    expect(result.sourcesAfterRecovery).toBe(0);
    expect(result.resumedSources).toBe(1);
    expect(result.buffersPreserved).toBe(true);
    expect(result.tracksPreserved).toEqual([
        { id: tracks[0].id, name: 'Audio', startOffset: 0.2, gainDb: -4, pan: -0.3, muted: false, soloed: true, collapsed: false, isSelected: false },
        { id: tracks[1].id, name: 'Muted', startOffset: 0, gainDb: 0, pan: 0, muted: true, soloed: false, collapsed: false, isSelected: true },
    ]);
    expect(result.nodesUseNewContext).toBe(true);
    expect(result.graphEdges).toEqual({ allNodesUseNewContext: true, masterToEq: true, eqToCompressor: true, compressorToPanner: true, pannerToOutput: true });
    expect(result.effectSettingsPreserved).toBe(true);
    expect(result.statusMessage).toBe('Audio output restored. Press Play to continue.');
    await page.evaluate(() => {
        AudioNode.prototype.connect = window.__originalConnect;
    });
});

test('repeated closed-context recovery rebuilds one fresh graph per cycle', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Audio', duration: 3 }]);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const edges = [];
        const connect = AudioNode.prototype.connect;
        window.__recoveryCycleEdges = edges;
        window.__originalCycleConnect = connect;
        AudioNode.prototype.connect = function (destination, ...args) {
            edges.push({ source: this, destination });
            return connect.call(this, destination, ...args);
        };
        window.addEventListener('audio-context-recovery-start', () => edges.splice(0));
        window.__firstClosedContext = state.audioCtx;
        await state.audioCtx.close();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx !== window.__firstClosedContext)).toBe(true);

    await page.evaluate(async () => {
        window.__firstRecoveryContext = (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx;
    });
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__secondClosedContext = state.audioCtx;
        await state.audioCtx.close();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx !== window.__secondClosedContext)).toBe(true);

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const eq = await import('/src/ts/main-page/track-waveform/audio/eq.ts');
        const compressor = await import('/src/ts/main-page/track-waveform/audio/compressor.ts');
        const context = state.audioCtx;
        const edges = window.__recoveryCycleEdges;
        return {
            distinctContexts: context !== window.__firstClosedContext && context !== window.__secondClosedContext && context !== window.__firstRecoveryContext,
            nodesUseCurrentContext: [state.gainNode, state.pannerNode, eq.eqInputNode, eq.eqOutputNode, eq.preAnalyserNode, eq.postAnalyserNode, compressor.compInputNode, compressor.compOutputNode, compressor.compressorNode, compressor.dryGainNode, compressor.wetGainNode, compressor.makeupGainNode, compressor.inputAnalyser, compressor.outputAnalyser, compressor.scFilterNode].every((node) => node?.context === context),
            edgesUseCurrentContext: edges.every(({ source, destination }) => source.context === context && (destination === context.destination || destination.context === context)),
            uniqueConnectionPairs: !edges.some(({ source, destination }, index) => edges.slice(index + 1).some((edge) => edge.source === source && edge.destination === destination)),
            sourcesStopped: !state.isPlaying && state.audioSources.length === 0,
        };
    });
    expect(result).toEqual({
        distinctContexts: true,
        nodesUseCurrentContext: true,
        edgesUseCurrentContext: true,
        uniqueConnectionPairs: true,
        sourcesStopped: true,
    });
    await page.evaluate(() => {
        AudioNode.prototype.connect = window.__originalCycleConnect;
    });
});

test('recovery failures expose a retry action and can be retried without losing the project', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Keep Me', duration: 2 }]);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        window.__originalAudioContext = window.AudioContext;
        window.__originalCreateAnalyser = AudioContext.prototype.createAnalyser;
        Object.defineProperty(window, 'AudioContext', {
            configurable: true,
            writable: true,
            value: class {
                constructor() {
                    throw new Error('simulated context creation failure');
                }
            },
        });
        await state.audioCtx.close();
    });
    await expect(page.getByRole('button', { name: 'Retry Audio' })).toBeVisible();
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].audioBuffer?.duration)).toBe(2);
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).playbackStatus)).toBe('stopped');

    await page.evaluate(() => {
        Object.defineProperty(window, 'AudioContext', { configurable: true, writable: true, value: window.__originalAudioContext });
        AudioContext.prototype.createAnalyser = function () {
            throw new Error('simulated DSP graph construction failure');
        };
    });
    await page.getByRole('button', { name: 'Retry Audio' }).click();
    await expect(page.getByRole('button', { name: 'Retry Audio' })).toBeVisible();
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/project.ts')).getTracks()[0].audioBuffer?.duration)).toBe(2);
    await page.evaluate(() => {
        AudioContext.prototype.createAnalyser = window.__originalCreateAnalyser;
    });
    await page.getByRole('button', { name: 'Retry Audio' }).click();
    await expect.poll(() => page.evaluate(async () => Boolean((await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx))).toBe(true);
    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return { title: (await import('/src/ts/project.ts')).getProject().title, recoveryAvailable: state.audioRecoveryAvailable, status: state.playbackStatus, message: state.statusRightText };
    });
    expect(result.title).toBe('Synchronized Playback');
    expect(result.recoveryAvailable).toBe(false);
    expect(result.status).toBe('stopped');
    expect(result.message).toBe('Audio output restored. Press Play to continue.');
});

test('context recovery explicitly aborts and discards an uncommitted recording', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Audio', duration: 2 }]);

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        state.setIsRecording(true);
        state.setPlaybackStatus('playing');
        window.dispatchEvent(new CustomEvent('audio-context-recovery-start'));
        return {
            isRecording: state.isRecording,
            playbackStatus: state.playbackStatus,
            statusMessage: state.statusRightText,
            stopRecordingReturns: recording.stopRecording(),
        };
    });
    expect(result).toEqual({
        isRecording: false,
        playbackStatus: 'stopped',
        statusMessage: 'Audio closed during recording; the uncommitted take was discarded.',
        stopRecordingReturns: null,
    });
});

test('pending recording permission cannot write a take into a replacement project', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Original', duration: 2 }]);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const context = state.audioCtx;
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
        const originalCreateMediaStreamSource = context.createMediaStreamSource;
        const originalCreateScriptProcessor = context.createScriptProcessor.bind(context);
        let resolvePermission;
        const stoppedTracks = [];
        navigator.mediaDevices.getUserMedia = () => new Promise((resolve) => (resolvePermission = resolve));
        context.createMediaStreamSource = () => context.createGain();
        context.createScriptProcessor = (...args) => {
            window.__recordingProcessor = originalCreateScriptProcessor(...args);
            return window.__recordingProcessor;
        };
        const pendingStart = recording.startRecording();
        project.newProject('Replacement Project');
        const replacementTrack = project.getSelectedTrack();
        const fakeTrack = { stop: () => stoppedTracks.push(true) };
        resolvePermission({ getTracks: () => [fakeTrack] });
        await pendingStart;
        const recordingStarted = state.isRecording;
        if (window.__recordingProcessor?.onaudioprocess) {
            const channel = new Float32Array([0.25, -0.25, 0.5, -0.5]);
            window.__recordingProcessor.onaudioprocess({
                inputBuffer: {
                    numberOfChannels: 2,
                    getChannelData: () => channel,
                },
            });
        }
        recording.stopRecording();
        const result = {
            recordingStarted,
            replacementProjectHasNoAudio: !replacementTrack.audioBuffer,
            replacementActiveBufferIsEmpty: state.audioBuffer === null,
            streamStopped: stoppedTracks.length === 1,
            statusMessage: state.statusRightText,
        };
        navigator.mediaDevices.getUserMedia = originalGetUserMedia;
        context.createMediaStreamSource = originalCreateMediaStreamSource;
        context.createScriptProcessor = originalCreateScriptProcessor;
        return result;
    });

    expect(result).toEqual({
        recordingStarted: false,
        replacementProjectHasNoAudio: true,
        replacementActiveBufferIsEmpty: true,
        streamStopped: true,
        statusMessage: 'Recording cancelled because the project or selected track changed.',
    });
});

test('creating a project is blocked during recording without losing the active take', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Original', duration: 2 }]);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const context = state.audioCtx;
        if (context?.state === 'suspended') await context.resume();
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
        const originalCreateMediaStreamSource = context.createMediaStreamSource;
        const originalCreateScriptProcessor = context.createScriptProcessor;
        const stoppedTracks = [];
        const fakeStream = { getTracks: () => [{ stop: () => stoppedTracks.push(true) }] };
        navigator.mediaDevices.getUserMedia = async () => fakeStream;
        context.createMediaStreamSource = () => ({ connect: () => {}, disconnect: () => {} });
        context.createScriptProcessor = () => {
            window.__activeRecordingProcessor = { onaudioprocess: null, connect: () => {}, disconnect: () => {} };
            return window.__activeRecordingProcessor;
        };

        await recording.startRecording();
        window.__originalRecordingTrack = project.getSelectedTrack();
        window.__activeRecordingProcessor.onaudioprocess({
            inputBuffer: {
                numberOfChannels: 2,
                getChannelData: (channel) => new Float32Array(channel === 0 ? [0.25, -0.25] : [0.5, -0.5]),
            },
        });
        project.newProject('Replacement Project');

        const replacementWasBlocked = project.getProject().title === 'Synchronized Playback' && project.getSelectedTrack() === window.__originalRecordingTrack;
        const recordingContinued = state.isRecording;
        const statusMessage = state.statusRightText;
        recording.stopRecording();
        const result = {
            replacementWasBlocked,
            recordingContinued,
            originalProjectReceivedTake: window.__originalRecordingTrack.audioBuffer?.length === 2,
            originalTakeSamples: window.__originalRecordingTrack.audioBuffer ? Array.from(window.__originalRecordingTrack.audioBuffer.getChannelData(0).slice(0, 2)) : null,
            activeBufferMatchesOriginalTake: state.audioBuffer === window.__originalRecordingTrack.audioBuffer,
            streamStopped: stoppedTracks.length === 1,
            statusMessage,
        };
        navigator.mediaDevices.getUserMedia = originalGetUserMedia;
        context.createMediaStreamSource = originalCreateMediaStreamSource;
        context.createScriptProcessor = originalCreateScriptProcessor;
        return result;
    });

    expect(result).toEqual({
        replacementWasBlocked: true,
        recordingContinued: true,
        originalProjectReceivedTake: true,
        originalTakeSamples: [0.25, -0.25],
        activeBufferMatchesOriginalTake: true,
        streamStopped: true,
        statusMessage: 'Project change cancelled. Stop recording before trying again.',
    });
});

test('recording the first take on an empty track supports undo and redo', async ({ page }) => {
    await enterEditor(page);

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const edit = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const context = state.audioCtx;
        if (context?.state === 'suspended') await context.resume();
        project.newProject('Empty Recording Undo');

        const track = project.getFocusedTrack();
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
        const originalCreateMediaStreamSource = context.createMediaStreamSource;
        const originalCreateScriptProcessor = context.createScriptProcessor;
        const fakeStream = { getTracks: () => [{ stop: () => {} }] };
        navigator.mediaDevices.getUserMedia = async () => fakeStream;
        context.createMediaStreamSource = () => ({ connect: () => {}, disconnect: () => {} });
        context.createScriptProcessor = () => {
            window.__emptyTrackRecordingProcessor = { onaudioprocess: null, connect: () => {}, disconnect: () => {} };
            return window.__emptyTrackRecordingProcessor;
        };

        try {
            await recording.startRecording();
            window.__emptyTrackRecordingProcessor.onaudioprocess({
                inputBuffer: {
                    numberOfChannels: 2,
                    getChannelData: (channel) => new Float32Array(channel === 0 ? [0.25, -0.25] : [0.5, -0.5]),
                },
            });
            const recorded = recording.stopRecording();
            const recordedSamples = Array.from(recorded.getChannelData(0));
            edit.undo();
            const undoRestoredEmptyTrack = track.audioBuffer === null && state.audioBuffer === null && !track.mediaId;
            edit.redo();

            return {
                recordedSamples,
                undoRestoredEmptyTrack,
                redoRestoredSamples: Array.from(track.audioBuffer.getChannelData(0)),
                activeBufferMatchesTrack: state.audioBuffer === track.audioBuffer,
            };
        } finally {
            navigator.mediaDevices.getUserMedia = originalGetUserMedia;
            context.createMediaStreamSource = originalCreateMediaStreamSource;
            context.createScriptProcessor = originalCreateScriptProcessor;
        }
    });

    expect(result).toEqual({
        recordedSamples: [0.25, -0.25],
        undoRestoredEmptyTrack: true,
        redoRestoredSamples: [0.25, -0.25],
        activeBufferMatchesTrack: true,
    });
});

test('opening a project is blocked during recording until the take is finalized', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Original', duration: 2 }]);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const context = state.audioCtx;
        if (context?.state === 'suspended') await context.resume();
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
        const originalCreateMediaStreamSource = context.createMediaStreamSource;
        const originalCreateScriptProcessor = context.createScriptProcessor;
        const stoppedTracks = [];
        navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop: () => stoppedTracks.push(true) }] });
        context.createMediaStreamSource = () => ({ connect: () => {}, disconnect: () => {} });
        context.createScriptProcessor = () => {
            window.__openProjectRecordingProcessor = { onaudioprocess: null, connect: () => {}, disconnect: () => {} };
            return window.__openProjectRecordingProcessor;
        };
        await recording.startRecording();
        window.__openProjectRecordingTrack = (await import('/src/ts/project.ts')).getSelectedTrack();
        window.__openProjectRecordingProcessor.onaudioprocess({
            inputBuffer: {
                numberOfChannels: 2,
                getChannelData: (channel) => new Float32Array(channel === 0 ? [0.125, -0.125] : [0.25, -0.25]),
            },
        });
        window.__openProjectRecordingCleanup = () => {
            navigator.mediaDevices.getUserMedia = originalGetUserMedia;
            context.createMediaStreamSource = originalCreateMediaStreamSource;
            context.createScriptProcessor = originalCreateScriptProcessor;
            window.__openProjectRecordingStoppedTracks = stoppedTracks;
        };
    });

    const projectFile = Buffer.from(
        JSON.stringify({
            id: 'opened-project',
            title: 'Opened Project',
            sampleRate: 44100,
            tempo: 120,
            timeSignature: [4, 4],
            tracks: [{ id: 'opened-track', name: 'Opened Track', gainDb: 0, pan: 0, muted: false, soloed: false, collapsed: false, isSelected: true, startOffset: 0 }],
            selectedTrackId: 'opened-track',
        }),
    );
    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({ name: 'replacement.needle', mimeType: 'application/json', buffer: projectFile });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).statusRightText)).toBe('Project change cancelled. Stop recording before trying again.');
    await expect(page.getByText('Project change cancelled. Stop recording before trying again.')).toBeVisible();

    const result = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const replacementWasBlocked = project.getProject().title === 'Synchronized Playback' && project.getSelectedTrack() === window.__openProjectRecordingTrack;
        const recordingContinued = state.isRecording;
        recording.stopRecording();
        window.__openProjectRecordingCleanup();
        return {
            replacementWasBlocked,
            recordingContinued,
            originalTakeSamples: Array.from(window.__openProjectRecordingTrack.audioBuffer.getChannelData(0).slice(0, 2)),
            streamStopped: window.__openProjectRecordingStoppedTracks.length === 1,
        };
    });

    expect(result).toEqual({
        replacementWasBlocked: true,
        recordingContinued: true,
        originalTakeSamples: [0.125, -0.125],
        streamStopped: true,
    });
});

test('closing the context during recording releases its graph and preserves the discard notice', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Audio', duration: 2 }]);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const recording = await import('/src/ts/main-page/track-waveform/audio/recording.ts');
        const context = state.audioCtx;
        if (context?.state === 'suspended') await context.resume();
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia;
        const originalCreateMediaStreamSource = context.createMediaStreamSource;
        const originalCreateGain = context.createGain.bind(context);
        const originalCreateAnalyser = AudioContext.prototype.createAnalyser;
        const stoppedTracks = [];
        const createdGains = [];
        window.__recordingBuffer = state.audioBuffer;
        const fakeStream = { getTracks: () => [{ stop: () => stoppedTracks.push(true) }] };
        navigator.mediaDevices.getUserMedia = async () => fakeStream;
        context.createMediaStreamSource = () => context.createGain();
        context.createGain = () => {
            const gain = originalCreateGain();
            createdGains.push(gain);
            return gain;
        };
        await recording.startRecording();
        window.__recordingSilentGain = createdGains[createdGains.length - 1];
        const originalSilentGainDisconnect = window.__recordingSilentGain.disconnect.bind(window.__recordingSilentGain);
        window.__recordingSilentGain.disconnect = (...args) => {
            window.__recordingSilentGainWasDisconnected = true;
            return originalSilentGainDisconnect(...args);
        };
        window.__recordingStoppedTracks = stoppedTracks;
        window.__originalCreateAnalyser = originalCreateAnalyser;
        AudioContext.prototype.createAnalyser = function () {
            throw new Error('simulated DSP graph failure during recording recovery');
        };
        await context.close();
        navigator.mediaDevices.getUserMedia = originalGetUserMedia;
        context.createMediaStreamSource = originalCreateMediaStreamSource;
    });

    await expect(page.getByRole('button', { name: 'Retry Audio' })).toBeVisible();
    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            isRecording: state.isRecording,
            playbackStatus: state.playbackStatus,
            takeDiscarded: state.audioBuffer === window.__recordingBuffer,
            streamStopped: window.__recordingStoppedTracks.length === 1,
            silentGainDisconnected: window.__recordingSilentGainWasDisconnected === true,
            message: state.statusRightText,
        };
    });
    expect(result).toEqual({
        isRecording: false,
        playbackStatus: 'stopped',
        takeDiscarded: true,
        streamStopped: true,
        silentGainDisconnected: true,
        message: 'Recording interrupted; the uncommitted take was discarded. Audio output could not be restored. Retry audio recovery.',
    });
    await expect(page.getByText(result.message)).toBeVisible();
});

test('input monitoring reconnects once to a recovered context when permission resolves late', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [{ name: 'Audio', duration: 3 }]);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { meterManager } = await import('/src/ts/main-page/header/meter-toolbar.ts');
        const originalGetUserMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
        const originalCreateMediaStreamSource = AudioContext.prototype.createMediaStreamSource;
        window.__inputPermissionResolvers = [];
        window.__inputPermissionRequests = 0;
        window.__inputNodeContexts = [];
        window.__inputStreams = [];
        window.__makeInputTestStream = () => {
            const track = {
                stopped: false,
                stop() {
                    this.stopped = true;
                },
            };
            const stream = { track, getTracks: () => [track] };
            window.__inputStreams.push(stream);
            return stream;
        };
        navigator.mediaDevices.getUserMedia = () => {
            window.__inputPermissionRequests++;
            return new Promise((resolve) => window.__inputPermissionResolvers.push(resolve));
        };
        AudioContext.prototype.createMediaStreamSource = function () {
            window.__inputNodeContexts.push(this);
            if (window.__failInputMonitorReconnect) throw new Error('simulated input-monitor reconnection failure');
            return this.createGain();
        };
        window.__originalInputGetUserMedia = originalGetUserMedia;
        window.__originalCreateMediaStreamSource = originalCreateMediaStreamSource;
        const oldContext = state.audioCtx;
        window.__pendingInputStarts = [meterManager.startInput(() => {}), meterManager.startInput(() => {})];
        await oldContext.close();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx?.state)).toBe('running');

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { meterManager } = await import('/src/ts/main-page/header/meter-toolbar.ts');
        window.__inputPermissionResolvers[0](window.__makeInputTestStream());
        await Promise.all(window.__pendingInputStarts);
        const result = {
            requestCount: window.__inputPermissionRequests,
            connectedToCurrentContext: window.__inputNodeContexts.length === 1 && window.__inputNodeContexts[0] === state.audioCtx,
        };
        meterManager.stopInput();
        window.__canceledInputStart = meterManager.startInput(() => {});
        return result;
    });
    expect(result).toEqual({ requestCount: 1, connectedToCurrentContext: true });
    await expect.poll(() => page.evaluate(() => window.__inputPermissionRequests)).toBe(2);

    const canceledResult = await page.evaluate(async () => {
        const { meterManager } = await import('/src/ts/main-page/header/meter-toolbar.ts');
        meterManager.stopInput();
        window.__inputPermissionResolvers[1](window.__makeInputTestStream());
        await window.__canceledInputStart;
        const result = {
            requestCount: window.__inputPermissionRequests,
            connectedNodeCount: window.__inputNodeContexts.length,
            bothStreamsStopped: window.__inputStreams.length === 2 && window.__inputStreams.every(({ track }) => track.stopped),
        };
        return result;
    });

    expect(canceledResult).toEqual({ requestCount: 2, connectedNodeCount: 1, bothStreamsStopped: true });

    await page.evaluate(async () => {
        const { meterManager } = await import('/src/ts/main-page/header/meter-toolbar.ts');
        window.__thirdInputStart = meterManager.startInput(() => {});
    });
    await expect.poll(() => page.evaluate(() => window.__inputPermissionRequests)).toBe(3);
    await page.evaluate(async () => {
        window.__inputPermissionResolvers[2](window.__makeInputTestStream());
        await window.__thirdInputStart;
        window.__failInputMonitorReconnect = true;
        window.__contextBeforeInputFailure = (await import('/src/ts/main-page/track-waveform/state.ts')).audioCtx;
        await window.__contextBeforeInputFailure.close();
    });
    await expect
        .poll(() =>
            page.evaluate(async () => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                return state.audioCtx !== window.__contextBeforeInputFailure && state.audioCtx?.state === 'running';
            }),
        )
        .toBe(true);
    const playbackAfterMonitorFailure = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { meterManager } = await import('/src/ts/main-page/header/meter-toolbar.ts');
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
        const result = {
            isPlaying: state.isPlaying,
            monitorStreamStopped: window.__inputStreams[2].track.stopped,
            message: state.statusRightText,
        };
        playback.stop(true);
        meterManager.stopInput();
        navigator.mediaDevices.getUserMedia = window.__originalInputGetUserMedia;
        AudioContext.prototype.createMediaStreamSource = window.__originalCreateMediaStreamSource;
        return result;
    });
    expect(playbackAfterMonitorFailure).toEqual({
        isPlaying: true,
        monitorStreamStopped: true,
        message: 'Audio restored; input level monitoring is unavailable.',
    });
});

test('destructive editing stops multitrack playback and preserves the shared playhead', async ({ page }) => {
    await enterEditor(page);
    await createProject(page, [
        { name: 'Primary', duration: 0.2 },
        { name: 'Secondary', duration: 5, startOffset: 0.25 },
    ]);
    await instrumentSources(page);

    await page.evaluate(async () => {
        const playback = await import('/src/ts/main-page/track-waveform/audio/playback/index.ts');
        playback.play();
    });
    await expect.poll(() => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/renderer/calculations/current-time.ts')).getCurrentTime())).toBeGreaterThan(0.3);

    const result = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const editing = await import('/src/ts/main-page/track-waveform/audio/edit.ts');
        const playbackTime = await import('/src/ts/main-page/track-waveform/renderer/calculations/current-time.ts');
        state.setSelectionStart(0.2);
        state.setSelectionEnd(0.4);
        editing.silenceSelection();
        const pauseTimeAfterEdit = state.pauseTime;
        editing.undo();
        return {
            currentTime: playbackTime.getCurrentTime(),
            pauseTimeAfterEdit,
            pauseTimeAfterUndo: state.pauseTime,
            isPlaying: state.isPlaying,
            sourceCount: state.audioSources.length,
            stoppedCount: window.__playbackSpy.stops.length,
            endedCount: window.__playbackSpy.ended.length,
        };
    });

    expect(result.pauseTimeAfterEdit).toBeGreaterThan(0.3);
    expect(result.pauseTimeAfterEdit).toBeCloseTo(result.currentTime, 2);
    expect(result.pauseTimeAfterUndo).toBeCloseTo(result.currentTime, 2);
    expect(result.isPlaying).toBe(false);
    expect(result.sourceCount).toBe(0);
    expect(result.stoppedCount).toBe(1);
    expect(result.endedCount).toBe(1);
});
