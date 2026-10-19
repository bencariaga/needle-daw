import { expect, test } from '@playwright/test';

const viewports = [
    { width: 390, height: 844 },
    { width: 768, height: 900 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
    { width: 1440, height: 500 },
];

const editActions = [
    'Zoom In',
    'Zoom Out',
    'Zoom to Selection',
    'Fit to Width',
    'Zoom Toggle',
    'Trim Audio Outside Selection',
    'Silence Audio Selection',
    'Cut',
    'Share Audio',
    'Undo',
    'Redo',
];

async function openWorkspace(page) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.daw-track-row').waitFor({ state: 'visible' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });
    await page.waitForFunction(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const canvas = state.canvasInstance;
        const buffer = state.audioBuffer;
        if (!canvas || !buffer || !canvas.isConnected) return false;
        await new Promise((resolve) => requestAnimationFrame(resolve));
        return state.canvasInstance === canvas && state.audioBuffer === buffer && canvas.isConnected;
    }, null, { timeout: 30_000 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function installStereoFixture(page) {
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        const audioContext = state.audioCtx ?? new AudioContext();
        const buffer = audioContext.createBuffer(2, 6000, 3000);
        for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
            const samples = buffer.getChannelData(channel);
            for (let index = 0; index < samples.length; index++) {
                samples[index] = channel === 0
                    ? Math.sin(index / 17) * 0.4
                    : Math.cos(index / 23) * 0.3;
            }
        }

        state.setAudioCtx(audioContext);
        state.setAudioBuffer(buffer);
        state.setTrackStartOffset(0);
        state.setSelectionStart(0.5);
        state.setSelectionEnd(1);
        state.setPauseTime(0);
        state.setZoomLevel(1);
        state.setScrollOffset(0);
        state.setUndoHistory([]);
        state.setRedoHistory([]);
        drawWaveform();
        window.dispatchEvent(new CustomEvent('audio-loaded'));
        window.dispatchEvent(new CustomEvent('waveform-update'));
    });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function readThemeLayout(page) {
    return page.evaluate(() => {
        const rect = (selector) => {
            const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect();
            return [x, y, width, height];
        };
        return {
            dark: document.documentElement.classList.contains('dark'),
            accent: getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim(),
            layout: ['.daw-header', '.daw-track-row', '.timeline-toolbar', '.daw-footer', '.track-slider-input'].map(rect),
            surfaces: [
                getComputedStyle(document.querySelector('.daw-header')).backgroundColor,
                getComputedStyle(document.querySelector('.daw-track-row').firstElementChild).backgroundColor,
                getComputedStyle(document.querySelector('.daw-main-track-container')).backgroundColor,
                getComputedStyle(document.querySelector('.daw-footer')).backgroundColor,
            ],
        };
    });
}

test('edit toolbar retains its twelve-cell geometry and functional actions', async ({ page }) => {
    await openWorkspace(page);

    const grid = page.locator('.edit-toolbar-grid');
    await expect(grid.locator(':scope > *')).toHaveCount(12);
    await expect(grid.getByRole('button')).toHaveCount(11);
    await expect(grid.getByRole('img', { name: 'Needle DAW' })).toHaveText('N');
    await expect(grid.getByRole('button', { name: 'Needle DAW' })).toHaveCount(0);
    const actionNames = await grid.getByRole('button').evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-label')));
    expect(actionNames).toEqual(editActions);

    const gridGeometry = await grid.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
            columns: style.gridTemplateColumns.split(' ').length,
            rows: style.gridTemplateRows.split(' ').length,
        };
    });
    expect(gridGeometry).toEqual({ columns: 6, rows: 2 });

    await installStereoFixture(page);
    await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Redo' })).toBeDisabled();
    const getZoom = () => page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).zoomLevel);

    await page.getByRole('button', { name: 'Zoom In' }).click();
    expect(await getZoom()).toBe(1.5);
    await page.getByRole('button', { name: 'Zoom Out' }).click();
    expect(await getZoom()).toBe(1);

    await page.getByRole('button', { name: 'Zoom to Selection' }).click();
    expect(await getZoom()).toBe(4);
    await page.getByRole('button', { name: 'Fit to Width' }).click();
    expect(await getZoom()).toBe(1);
    await page.getByRole('button', { name: 'Zoom Toggle' }).click();
    expect(await getZoom()).toBe(4);
    await page.getByRole('button', { name: 'Zoom Toggle' }).click();
    expect(await getZoom()).toBe(1);

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Share Audio' }).click();
    expect((await downloadPromise).suggestedFilename()).toBe('needle-export.wav');

    await page.getByRole('button', { name: 'Silence Audio Selection' }).click();
    const silence = await page.evaluate(async () => {
        const { audioBuffer } = await import('/src/ts/main-page/track-waveform/state.ts');
        return Math.max(...audioBuffer.getChannelData(0).slice(1500, 3000).map(Math.abs));
    });
    expect(silence).toBe(0);

    await page.getByRole('button', { name: 'Undo' }).click();
    expect(await page.evaluate(async () => {
        const { audioBuffer } = await import('/src/ts/main-page/track-waveform/state.ts');
        return audioBuffer.getChannelData(0)[1517];
    })).not.toBe(0);
    await page.getByRole('button', { name: 'Redo' }).click();
    expect(await page.evaluate(async () => {
        const { audioBuffer } = await import('/src/ts/main-page/track-waveform/state.ts');
        return audioBuffer.getChannelData(0)[1517];
    })).toBe(0);

    await page.getByRole('button', { name: 'Undo' }).click();
    await page.getByRole('button', { name: 'Cut' }).click();
    expect(await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioBuffer.length)).toBe(4500);
    await page.getByRole('button', { name: 'Undo' }).click();
    await page.getByRole('button', { name: 'Redo' }).click();
    expect(await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioBuffer.length)).toBe(4500);

    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setSelectionStart(0.2);
        state.setSelectionEnd(0.6);
        window.dispatchEvent(new CustomEvent('waveform-update'));
    });
    await page.getByRole('button', { name: 'Trim Audio Outside Selection' }).click();
    expect(await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).audioBuffer.length)).toBe(1200);
});

test('Cut toolbar preserves offset stereo samples and restores selection through undo and redo', async ({ page }) => {
    await openWorkspace(page);
    await installStereoFixture(page);

    const selectionPoints = await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
        state.setTrackStartOffset(1.375);
        state.setZoomLevel(2);
        const canvas = state.canvasInstance;
        const width = canvas.width;
        const duration = state.audioBuffer.duration;
        const virtualWidth = width * state.zoomLevel;
        const startTime = state.trackStartOffset + 1500 / state.audioBuffer.sampleRate;
        const endTime = state.trackStartOffset + 3000 / state.audioBuffer.sampleRate;
        const startCanvasX = (startTime / duration) * virtualWidth;
        state.setScrollOffset(startCanvasX - 200);
        drawWaveform();

        const rect = canvas.getBoundingClientRect();
        const clientXForTime = (time) => {
            const canvasX = (time / duration) * virtualWidth - state.scrollOffset;
            return rect.left + (canvasX / width) * rect.width;
        };
        return {
            startX: clientXForTime(startTime),
            endX: clientXForTime(endTime),
            y: rect.top + rect.height * 0.25,
        };
    });
    await page.mouse.move(selectionPoints.startX, selectionPoints.y);
    await page.mouse.down();
    await page.mouse.move(selectionPoints.endX, selectionPoints.y, { steps: 3 });
    await page.mouse.up();

    const readEditState = () => page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        return {
            length: state.audioBuffer.length,
            channels: Array.from({ length: state.audioBuffer.numberOfChannels }, (_, channel) =>
                Array.from(state.audioBuffer.getChannelData(channel)),
            ),
            selectionStart: state.selectionStart,
            selectionEnd: state.selectionEnd,
            pauseTime: state.pauseTime,
            trackStartOffset: state.trackStartOffset,
        };
    });
    await page.evaluate(async () => {
        const state = await import('/src/ts/main-page/track-waveform/state.ts');
        state.setPauseTime(2.125);
    });
    const before = await readEditState();
    expect(before.selectionStart).toBe(1.875);
    expect(before.selectionEnd).toBe(2.375);

    await expect(page.getByRole('button', { name: 'Cut' })).toBeEnabled();
    await page.getByRole('button', { name: 'Cut' }).click();

    const cutResult = await readEditState();
    expect(cutResult.length).toBe(4500);
    expect(cutResult.channels).toEqual(before.channels.map((samples) => [
        ...samples.slice(0, 1500),
        ...samples.slice(3000),
    ]));
    expect(cutResult.selectionStart).toBe(1.875);
    expect(cutResult.selectionEnd).toBe(1.875);
    expect(cutResult.pauseTime).toBe(1.875);
    expect(cutResult.trackStartOffset).toBe(1.375);
    await expect(page.getByRole('button', { name: 'Cut' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Undo' })).toBeEnabled();

    await page.getByRole('button', { name: 'Undo' }).click();
    const undoResult = await readEditState();
    expect(undoResult.length).toBe(6000);
    expect(undoResult.channels).toEqual(before.channels);
    expect(undoResult.selectionStart).toBe(before.selectionStart);
    expect(undoResult.selectionEnd).toBe(before.selectionEnd);
    expect(undoResult.pauseTime).toBe(before.pauseTime);
    expect(undoResult.trackStartOffset).toBe(before.trackStartOffset);
    await expect(page.getByRole('button', { name: 'Undo' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Redo' })).toBeEnabled();

    await page.getByRole('button', { name: 'Redo' }).click();
    const redoResult = await readEditState();
    expect(redoResult).toEqual(cutResult);
    await expect(page.getByRole('button', { name: 'Redo' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Undo' })).toBeEnabled();
});

test('track height, ruler alignment, and header geometry hold across supported viewports and zoom limits', async ({ page }) => {
    await openWorkspace(page);
    await installStereoFixture(page);
    const maximumZoom = await page.evaluate(async () => (await import('/src/ts/main-page/track-waveform/state.ts')).MAX_ZOOM);

    for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        for (const zoom of [1, 4, maximumZoom]) {
            await page.evaluate(async (zoomLevel) => {
                const state = await import('/src/ts/main-page/track-waveform/state.ts');
                const { drawWaveform } = await import('/src/ts/main-page/track-waveform/renderer.ts');
                state.setZoomLevel(zoomLevel);
                state.setScrollOffset(0);
                drawWaveform();
            }, zoom);
            await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));

            const geometry = await page.evaluate(() => {
                const row = document.querySelector('.daw-track-row');
                const ruler = document.querySelector('.timeline-ticks-container-wrapper');
                const canvas = document.querySelector('.track-waveform-container canvas');
                const header = document.querySelector('.daw-header');
                const root = document.querySelector('.main-page-container');
                return {
                    rowHeight: row.getBoundingClientRect().height,
                    rulerCanvasOffset: ruler.getBoundingClientRect().left - canvas.getBoundingClientRect().left,
                    headerWidth: header.getBoundingClientRect().width,
                    workspaceWidth: root.getBoundingClientRect().width,
                    documentWidth: document.documentElement.scrollWidth,
                    documentClientWidth: document.documentElement.clientWidth,
                };
            });

            expect(geometry.rowHeight, `${viewport.width}x${viewport.height} at zoom ${zoom}`).toBe(350);
            expect(Math.abs(geometry.rulerCanvasOffset), 'ruler and canvas origins').toBeLessThanOrEqual(1.5);
            expect(Math.abs(geometry.headerWidth - geometry.workspaceWidth), 'header spans workspace').toBeLessThanOrEqual(1);
            expect(geometry.documentWidth, 'no document-level horizontal overflow').toBeLessThanOrEqual(geometry.documentClientWidth + 1);
        }
    }
});

test('responsive toolbars remain reachable and the footer scrolls by keyboard', async ({ page }) => {
    await openWorkspace(page);

    for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        const layout = await page.evaluate(() => {
            const container = document.querySelector('.daw-header-toolbars');
            const groups = [
                '.transport-container',
                '.tools-toolbar-grid',
                '.edit-toolbar-grid',
                '.sharing-effects-container',
                '.meter-toolbar-container',
            ].map((selector) => document.querySelector(selector).getBoundingClientRect());
            const overlaps = groups.some((rect, index) => groups.slice(index + 1).some((other) =>
                rect.left < other.right - 1
                && rect.right > other.left + 1
                && rect.top < other.bottom - 1
                && rect.bottom > other.top + 1,
            ));
            return {
                container: container.getBoundingClientRect().toJSON(),
                groups: groups.map((rect) => rect.toJSON()),
                overlaps,
                editButtons: Array.from(document.querySelectorAll('.edit-toolbar-grid button')).map((button) => {
                    const rect = button.getBoundingClientRect();
                    const group = button.parentElement.getBoundingClientRect();
                    return {
                        visible: rect.width > 0 && rect.height > 0,
                        insideGroup: rect.left >= group.left - 1 && rect.right <= group.right + 1,
                    };
                }),
                documentWidth: document.documentElement.scrollWidth,
                documentClientWidth: document.documentElement.clientWidth,
                meterRows: Array.from(document.querySelectorAll('.meter-row')).map((row) => {
                    const rect = row.getBoundingClientRect();
                    return { visible: rect.width > 0 && rect.height > 0, height: rect.height };
                }),
                sharingButtons: Array.from(document.querySelectorAll('.sharing-effects-container button')).map((button) => ({
                    visible: button.getBoundingClientRect().width > 0 && button.getBoundingClientRect().height > 0,
                    text: button.innerText,
                })),
            };
        });

        expect(layout.overlaps, `${viewport.width}x${viewport.height}: header groups do not overlap`).toBe(false);
        expect(layout.editButtons.length).toBe(11);
        expect(layout.editButtons.every((button) => button.visible && button.insideGroup), 'edit actions remain visible and un-clipped').toBe(true);
        expect(layout.documentWidth, 'no page-level horizontal overflow').toBeLessThanOrEqual(layout.documentClientWidth + 1);
        expect(layout.meterRows.every((row) => row.visible && row.height >= 24), 'meter controls remain usable').toBe(true);
        expect(layout.sharingButtons.every((button) => button.visible), 'sharing and effects buttons remain visible').toBe(true);
        for (const group of layout.groups) {
            expect(group.left).toBeGreaterThanOrEqual(layout.container.left - 1);
            expect(group.right).toBeLessThanOrEqual(layout.container.right + 1);
        }
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const footer = page.getByRole('region', { name: 'Audio controls and selection' });
    await footer.focus();
    const initialScroll = await footer.evaluate((element) => ({
        left: element.scrollLeft,
        maximum: element.scrollWidth - element.clientWidth,
        focused: document.activeElement === element,
    }));
    expect(initialScroll.focused).toBe(true);
    expect(initialScroll.maximum).toBeGreaterThan(0);

    await footer.press('ArrowRight');
    await expect.poll(() => footer.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await footer.press('End');
    await expect.poll(() => footer.evaluate((element) => element.scrollLeft)).toBe(initialScroll.maximum);
    await footer.press('Home');
    await expect.poll(() => footer.evaluate((element) => element.scrollLeft)).toBe(0);

    await page.setViewportSize({ width: 1440, height: 500 });
    await page.locator('.daw-footer').scrollIntoViewIfNeeded();
    expect(await page.locator('.daw-footer').evaluate((element) => element.getBoundingClientRect().bottom <= window.innerHeight)).toBe(true);
});

test('theme switching preserves layout, contrast, slider styling, and instant color changes', async ({ page }) => {
    await openWorkspace(page);
    await installStereoFixture(page);

    const trackSlider = page.getByRole('slider', { name: 'Volume level' });
    await trackSlider.focus();
    await page.keyboard.press('ArrowRight');
    expect(await trackSlider.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
    expect(await trackSlider.evaluate((element) => getComputedStyle(element).outlineStyle)).not.toBe('none');

    const themeButton = page.locator('#theme-toggler');
    const before = await readThemeLayout(page);
    const responsiveBefore = [];
    for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        responsiveBefore.push(await readThemeLayout(page));
    }
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.evaluate(() => {
        window.__themeTransitionStarts = [];
        document.addEventListener('transitionrun', (event) => {
            window.__themeTransitionStarts.push(event.propertyName);
        }, true);
    });

    for (let toggle = 0; toggle < 5; toggle++) {
        await themeButton.evaluate((element) => element.click());
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('theme-switching'))).toBe(false);

    const responsiveAfter = [];
    for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        responsiveAfter.push(await readThemeLayout(page));
    }
    await page.setViewportSize({ width: 1280, height: 800 });

    const after = await page.evaluate(() => {
        const root = document.documentElement;
        const headerButton = document.querySelector('.header-tool-btn');
        const meterFill = document.querySelector('.meter-level-fill');
        return {
            dark: root.classList.contains('dark'),
            light: root.classList.contains('light'),
            storedTheme: localStorage.getItem('needle-daw-theme'),
            accent: getComputedStyle(root).getPropertyValue('--accent-color').trim(),
            layout: ['.daw-header', '.daw-track-row', '.timeline-toolbar', '.daw-footer', '.track-slider-input'].map((selector) => {
                const { x, y, width, height } = document.querySelector(selector).getBoundingClientRect();
                return [x, y, width, height];
            }),
            surfaces: {
                header: getComputedStyle(document.querySelector('.daw-header')).backgroundColor,
                sidebar: getComputedStyle(document.querySelector('.daw-track-row').firstElementChild).backgroundColor,
                footer: getComputedStyle(document.querySelector('.daw-footer')).backgroundColor,
                buttonBorder: getComputedStyle(headerButton).borderTopColor,
                meter: getComputedStyle(meterFill).backgroundColor,
            },
            transportIconContrast: [...document.querySelectorAll('.transport-btn')].flatMap((button) => {
                const icon = button.querySelector('svg');
                if (!icon) return [];
                const context = document.createElement('canvas').getContext('2d');
                const toRgb = (color) => {
                    context.fillStyle = color;
                    context.fillRect(0, 0, 1, 1);
                    return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3).map((channel) => {
                        const value = channel / 255;
                        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
                    });
                };
                const luminance = (color) => {
                    const [red, green, blue] = toRgb(color);
                    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
                };
                const foreground = luminance(getComputedStyle(icon).color);
                const background = luminance(getComputedStyle(button).backgroundColor);
                return [((Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05))];
            }),
            rangeInput: {
                appearance: getComputedStyle(document.querySelector('.track-slider-input')).appearance,
                height: getComputedStyle(document.querySelector('.track-slider-input')).height,
            },
            transitions: window.__themeTransitionStarts,
            animationsEnabled: CSS.supports('animation-name', 'fadeIn'),
        };
    });

    expect(after.dark).toBe(!before.dark);
    expect(after.light).toBe(before.dark);
    expect(after.storedTheme).toBe(after.dark ? 'dark' : 'light');
    expect(after.accent).not.toBe(before.accent);
    expect(after.layout).toEqual(before.layout);
    expect(after.surfaces).not.toEqual(before.surfaces);
    expect(after.transitions).toEqual([]);
    expect(after.animationsEnabled).toBe(true);
    for (const color of Object.values(after.surfaces)) expect(color).not.toBe('rgba(0, 0, 0, 0)');
    expect(responsiveAfter).toHaveLength(responsiveBefore.length);
    for (let index = 0; index < responsiveBefore.length; index++) {
        expect(responsiveAfter[index].dark).toBe(after.dark);
        expect(responsiveAfter[index].layout).toEqual(responsiveBefore[index].layout);
        expect(responsiveAfter[index].accent).not.toBe(responsiveBefore[index].accent);
        for (const surfaceIndex of [0, 1, 3]) {
            expect(responsiveAfter[index].surfaces[surfaceIndex]).not.toBe(responsiveBefore[index].surfaces[surfaceIndex]);
        }
    }
    expect(after.transportIconContrast.length).toBeGreaterThan(0);
    expect(after.transportIconContrast.every((ratio) => ratio >= 3)).toBe(true);
    expect(after.rangeInput).toEqual({ appearance: 'none', height: '20px' });
});
