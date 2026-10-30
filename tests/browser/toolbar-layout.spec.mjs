import { expect, test } from '@playwright/test';

const viewports = [
    { width: 1440, height: 900 },
    { width: 1280, height: 800 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
    { width: 320, height: 568 },
];

const buttonNames = ['Master Mixer', 'Import Audio', 'Audio Setup', 'Get Effects'];

async function openWorkspace(page) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.daw-track-row').waitFor({ state: 'visible' });
}

async function setTheme(page, theme) {
    const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    if (isDark !== (theme === 'dark')) await page.locator('#theme-toggler').click();
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('theme-switching'))).toBe(false);
}

async function measureHeaderRows(page) {
    return page.locator('.daw-header-toolbars').evaluate((container) => {
        const style = getComputedStyle(container);
        const contentLeft = container.getBoundingClientRect().left + parseFloat(style.paddingLeft);
        const contentRight = container.getBoundingClientRect().right - parseFloat(style.paddingRight);
        const contentCenter = (contentLeft + contentRight) / 2;
        const rows = [];

        for (const child of container.children) {
            const rect = child.getBoundingClientRect();
            let row = rows.find((candidate) => rect.top < candidate.bottom && rect.bottom > candidate.top);
            if (!row) {
                row = { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
                rows.push(row);
            } else {
                row.left = Math.min(row.left, rect.left);
                row.right = Math.max(row.right, rect.right);
                row.top = Math.min(row.top, rect.top);
                row.bottom = Math.max(row.bottom, rect.bottom);
            }
        }

        return {
            contentCenter,
            rows: rows.map(({ left, right, top, bottom }) => ({ left, right, top, bottom, center: (left + right) / 2 })),
            root: document.querySelector('.main-page-container').getBoundingClientRect().toJSON(),
            header: document.querySelector('.daw-header').getBoundingClientRect().toJSON(),
        };
    });
}

test('sharing and effects controls form an accessible, functional 2 by 2 grid', async ({ page }) => {
    await openWorkspace(page);

    const sharing = page.locator('.sharing-effects-container');
    const buttons = sharing.getByRole('button');
    await expect(buttons).toHaveCount(4);
    expect(await buttons.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-label')))).toEqual(buttonNames);

    const grid = await sharing.evaluate((element) => {
        const style = getComputedStyle(element);
        const children = Array.from(element.children);
        return {
            columns: style.gridTemplateColumns.split(' ').length,
            rows: style.gridTemplateRows.split(' ').length,
            rects: children.map((child) => {
                const rect = child.getBoundingClientRect();
                const icon = child.querySelector('svg');
                return {
                    x: rect.x,
                    y: rect.y,
                    width: rect.width,
                    height: rect.height,
                    textFits: child.scrollWidth <= child.clientWidth,
                    text: child.querySelector('span').textContent.trim(),
                    iconHidden: icon.getAttribute('aria-hidden'),
                    iconWidth: icon.getBoundingClientRect().width,
                    iconHeight: icon.getBoundingClientRect().height,
                };
            }),
        };
    });
    expect(grid.columns).toBe(2);
    expect(grid.rows).toBe(2);
    expect(grid.rects.map((button) => button.text)).toEqual(buttonNames);
    expect(new Set(grid.rects.map((button) => button.width)).size).toBe(1);
    expect(new Set(grid.rects.map((button) => button.height))).toEqual(new Set([36]));
    expect(grid.rects.every((button) => button.textFits && button.iconHidden === 'true' && button.iconWidth === 16 && button.iconHeight === 16)).toBe(true);

    await page.evaluate(() => {
        window.__toolbarEvents = [];
        window.addEventListener('open-compressor-window', () => window.__toolbarEvents.push('compressor'));
        window.addEventListener('open-eq-window', () => window.__toolbarEvents.push('effects'));
    });
    await page.getByRole('button', { name: 'Get Effects' }).click();
    expect(await page.evaluate(() => window.__toolbarEvents)).toEqual(['effects']);
    await page.locator('.fixed.inset-0.z-50').getByRole('button', { name: '✕' }).click();
    await page.getByRole('button', { name: 'Master Mixer' }).click();
    expect(await page.evaluate(() => window.__toolbarEvents)).toEqual(['effects', 'compressor']);
    await page.locator('.fixed.inset-0.z-50').getByRole('button', { name: '✕' }).click();

    const fileChooserPromise = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Import Audio' }).click();
    const fileChooser = await fileChooserPromise;
    expect(await fileChooser.element().getAttribute('accept')).toContain('audio/*');

    await page.getByRole('button', { name: 'Audio Setup' }).click();
    await expect(page.getByRole('button', { name: 'Audio Setup' })).toBeVisible();
});

test('header rows and footer groups align responsively without losing overflow access', async ({ page }) => {
    await openWorkspace(page);

    for (const theme of ['light', 'dark']) {
        await setTheme(page, theme);
        for (const viewport of viewports) {
            await page.setViewportSize(viewport);
            const header = await measureHeaderRows(page);
            expect(header.header.x).toBe(header.root.x);
            expect(header.header.width).toBe(header.root.width);
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
            expect(header.rows.length).toBeGreaterThan(0);
            for (const row of header.rows) {
                expect(Math.abs(row.center - header.contentCenter), `${theme} ${viewport.width}x${viewport.height} header row center`).toBeLessThanOrEqual(2);
                expect(row.left).toBeGreaterThanOrEqual(header.root.left - 1);
                expect(row.right).toBeLessThanOrEqual(header.root.right + 1);
            }

            const sharingButtons = await page.locator('.sharing-effects-container button').evaluateAll((elements) => elements.map((element) => {
                const rect = element.getBoundingClientRect();
                return {
                    x: rect.x,
                    y: rect.y,
                    right: rect.right,
                    bottom: rect.bottom,
                    width: rect.width,
                    height: rect.height,
                    textFits: element.scrollWidth <= element.clientWidth,
                };
            }));
            expect(sharingButtons).toHaveLength(4);
            expect(sharingButtons.every((rect) =>
                rect.width > 0 && rect.height === 36 && rect.x >= -1 && rect.right <= viewport.width + 1 && rect.textFits,
            )).toBe(true);
            expect(sharingButtons[0].y).toBe(sharingButtons[1].y);
            expect(sharingButtons[2].y).toBe(sharingButtons[3].y);
            expect(sharingButtons[0].x).toBe(sharingButtons[2].x);
            expect(sharingButtons[1].x).toBe(sharingButtons[3].x);

            const footer = await page.locator('.daw-footer-container').evaluate((element) => {
                const rect = element.getBoundingClientRect();
                const controls = element.children[0].getBoundingClientRect();
                const selection = element.children[1].getBoundingClientRect();
                return {
                    left: rect.left,
                    width: rect.width,
                    clientWidth: element.clientWidth,
                    scrollWidth: element.scrollWidth,
                    controlsLeft: controls.left,
                    controlsRight: controls.right,
                    selectionLeft: selection.left,
                    selectionRight: selection.right,
                    gap: parseFloat(getComputedStyle(element).columnGap),
                    justify: getComputedStyle(element).justifyContent,
                };
            });
            expect(footer.left).toBe(0);
            expect(footer.width).toBe(viewport.width);
            expect(footer.justify).toBe('space-evenly');
            expect(footer.scrollWidth).toBeGreaterThanOrEqual(footer.clientWidth);
            expect(footer.controlsRight).toBeLessThanOrEqual(footer.selectionLeft);
            expect(footer.controlsLeft).toBeGreaterThanOrEqual(footer.left);
            expect(footer.selectionRight).toBeGreaterThan(footer.selectionLeft);
        }
    }

    await page.setViewportSize({ width: 1920, height: 1080 });
    const wideFooter = await page.locator('.daw-footer-container').evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const controls = element.children[0].getBoundingClientRect();
        const selection = element.children[1].getBoundingClientRect();
        const styles = getComputedStyle(element);
        return {
            leading: controls.left - rect.left - parseFloat(styles.paddingLeft),
            between: selection.left - controls.right,
            trailing: rect.right - selection.right - parseFloat(styles.paddingRight),
            gap: parseFloat(styles.columnGap),
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
        };
    });
    expect(wideFooter.scrollWidth).toBe(wideFooter.clientWidth);
    expect(Math.abs(wideFooter.leading - wideFooter.trailing)).toBeLessThanOrEqual(1);
    expect(Math.abs((wideFooter.between - wideFooter.gap) - wideFooter.leading)).toBeLessThanOrEqual(1);

    await page.setViewportSize({ width: 390, height: 844 });
    const footerRegion = page.getByRole('region', { name: 'Audio controls and selection' });
    await footerRegion.focus();
    const maxScroll = await footerRegion.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(maxScroll).toBeGreaterThan(0);
    await footerRegion.press('ArrowRight');
    await expect.poll(() => footerRegion.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await footerRegion.press('End');
    await expect.poll(() => footerRegion.evaluate((element) => element.scrollLeft)).toBe(maxScroll);
    await footerRegion.press('Home');
    await expect.poll(() => footerRegion.evaluate((element) => element.scrollLeft)).toBe(0);

    await page.setViewportSize({ width: 1280, height: 800 });
    const helpButton = page.getByRole('button', { name: 'Help', exact: true });
    await helpButton.hover();
    const headerMenu = page.locator('.menu-bar-dropdown');
    await expect(headerMenu).toBeVisible();
    const headerMenuMetrics = await headerMenu.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        const trigger = document.querySelector('.menu-bar-btn[title="Help"]').getBoundingClientRect();
        return {
            left: bounds.left,
            right: bounds.right,
            top: bounds.top,
            width: bounds.width,
            triggerWidth: trigger.width,
            viewportWidth: window.innerWidth,
            noWrapping: Array.from(element.querySelectorAll('.menu-bar-dropdown-item')).every((item) => getComputedStyle(item).whiteSpace === 'nowrap'),
            contentFits: Array.from(element.querySelectorAll('.menu-bar-dropdown-item')).every((item) => item.scrollWidth <= item.clientWidth),
        };
    });
    expect(headerMenuMetrics.width).toBeGreaterThanOrEqual(headerMenuMetrics.triggerWidth);
    expect(headerMenuMetrics.left).toBeGreaterThanOrEqual(0);
    expect(headerMenuMetrics.right).toBeLessThanOrEqual(headerMenuMetrics.viewportWidth);
    expect(headerMenuMetrics.top).toBeGreaterThanOrEqual(0);
    expect(headerMenuMetrics.noWrapping).toBe(true);
    expect(headerMenuMetrics.contentFits).toBe(true);
    await page.keyboard.press('Escape');
    await expect(headerMenu).toBeHidden();

    await page.locator('.timeline-options-btn').click();
    const timelineMenu = page.locator('.anchored-dropdown.timeline-options-dropdown');
    await expect(timelineMenu).toBeVisible();
    const timelineBounds = await timelineMenu.boundingBox();
    expect(timelineBounds).not.toBeNull();
    expect(timelineBounds.x).toBeGreaterThanOrEqual(0);
    expect(timelineBounds.x + timelineBounds.width).toBeLessThanOrEqual(1280);
    await page.keyboard.press('Escape');
    await expect(timelineMenu).toBeHidden();
});

test('range sliders share themed thumb styling, focus, keyboard and pointer behavior', async ({ page }) => {
    await openWorkspace(page);
    const gain = page.getByRole('slider', { name: 'Volume level' });
    const pan = page.getByRole('slider', { name: 'Panning position' });
    const inputMeter = page.getByRole('slider', { name: 'Input Level Range' });
    const outputMeter = page.getByRole('slider', { name: 'Output Level Range' });
    const themeThumbColors = [];

    for (const theme of ['light', 'dark']) {
        await setTheme(page, theme);
        const themeSliderColors = await page.evaluate(() => {
            const style = getComputedStyle(document.documentElement);
            return {
                accent: style.getPropertyValue('--accent-color').trim(),
                surface: style.getPropertyValue('--control-surface').trim(),
                hover: style.getPropertyValue('--control-hover').trim(),
                focus: style.getPropertyValue('--focus-color').trim(),
                thumbFill: style.getPropertyValue('--slider-thumb-fill').trim(),
                thumbHoverFill: style.getPropertyValue('--slider-thumb-hover-fill').trim(),
                thumbBorder: style.getPropertyValue('--slider-thumb-border').trim(),
            };
        });
        expect(themeSliderColors.accent).not.toBe(themeSliderColors.surface);
        expect(themeSliderColors.hover).not.toBe(themeSliderColors.surface);
        expect(themeSliderColors.thumbFill).toBe(theme === 'light' ? '#374151' : '#e5e7eb');
        expect(themeSliderColors.thumbHoverFill).toBe(theme === 'light' ? '#d1d5db' : '#374151');
        expect(themeSliderColors.thumbBorder).toBe(theme === 'light' ? '#2563eb' : '#93c5fd');

        const { styleRules, sourceStyles } = await page.evaluate(() => {
            const rules = [];
            const sourceStyles = Array.from(document.querySelectorAll('style'), (style) => style.textContent).join('\n');
            const collect = (cssRules) => {
                for (const rule of cssRules) {
                    const selector = rule.selectorText ?? '';
                    if (
                        selector.includes('slider-thumb')
                        || selector.includes('slider-runnable-track')
                        || selector.includes('range-track')
                        || selector.includes('range-progress')
                        || selector.includes(':focus-visible')
                        || selector.includes(':disabled')
                    ) {
                        rules.push({ selector, style: rule.style.cssText });
                    }
                    if (rule.cssRules) collect(rule.cssRules);
                }
            };
            for (const sheet of document.styleSheets) {
                try {
                    collect(sheet.cssRules);
                } catch (error) {
                    if (sheet.href && !sheet.href.startsWith(location.origin)) continue;
                    throw error;
                }
            }
            return { styleRules: rules, sourceStyles };
        });

        const webkitThumbRule = styleRules.find(({ selector }) =>
            selector.includes("input[type=\"range\"]") && selector.includes('::-webkit-slider-thumb') && !selector.includes(':hover'),
        );
        expect(webkitThumbRule).toBeTruthy();
        expect(webkitThumbRule.style).toContain('width: 0.75rem');
        expect(webkitThumbRule.style).toContain('height: 0.75rem');
        expect(webkitThumbRule.style).toContain('box-sizing: border-box');
        expect(webkitThumbRule.style).toContain('border: 2px solid var(--slider-thumb-border)');
        expect(webkitThumbRule.style).toContain('background: var(--slider-thumb-fill)');
        expect(webkitThumbRule.style).toContain('0.22s cubic-bezier');
        expect(webkitThumbRule.style).toContain('cursor: pointer');
        expect(sourceStyles).toMatch(/input\[type=['"]range['"]\]::\-moz-range-thumb\s*\{[^}]*width:\s*0\.75rem;[^}]*height:\s*0\.75rem;[^}]*border:\s*2px solid var\(--slider-thumb-border\);[^}]*background:\s*var\(--slider-thumb-fill\);/s);

        const webkitTrackRule = styleRules.find(({ selector }) =>
            selector.includes('input[type="range"]') && selector.includes('::-webkit-slider-runnable-track'),
        );
        expect(webkitTrackRule).toBeTruthy();
        expect(webkitTrackRule.style).toContain('height: 4px');
        expect(styleRules.some(({ selector, style }) =>
            selector.includes('.track-slider-input') && selector.includes('::-webkit-slider-runnable-track') && style.includes('background: transparent'),
        )).toBe(true);
        expect(sourceStyles).toMatch(/input\[type=['"]range['"]\]::\-moz-range-track\s*\{[^}]*height:\s*4px;/s);
        expect(styleRules.some(({ selector, style }) =>
            selector.includes("input[type=\"range\"]:focus-visible") && style.includes('outline: 2px solid var(--focus-color)'),
        )).toBe(true);
        expect(styleRules.some(({ selector, style }) =>
            selector.includes("input[type=\"range\"]:disabled") && style.includes('opacity: 0.5'),
        )).toBe(true);
        for (const thumbSelector of ['::-webkit-slider-thumb', '::-moz-range-thumb']) {
            expect(sourceStyles).toContain(`input[type='range']:not(:disabled):hover${thumbSelector}`);
            expect(sourceStyles).toContain(`input[type='range']:not(:disabled):active${thumbSelector}`);
        }

        const hoverSlider = page.locator('.track-slider-input[name="volume"]');
        const thumbColors = await hoverSlider.evaluate((element) => ({
            fill: getComputedStyle(element).getPropertyValue('--slider-thumb-fill').trim(),
            hoverFill: getComputedStyle(element).getPropertyValue('--slider-thumb-hover-fill').trim(),
            accent: getComputedStyle(element).getPropertyValue('--slider-category-accent').trim(),
        }));
        expect(thumbColors.fill).toBe(themeSliderColors.thumbFill);
        expect(thumbColors.hoverFill).toBe(themeSliderColors.thumbHoverFill);
        expect(thumbColors.accent).not.toBe('');
        const categoryAccents = await page.evaluate(() => ['volume', 'panning'].map((name) =>
            getComputedStyle(document.querySelector(`.track-slider-input[name="${name}"]`)).getPropertyValue('--slider-category-accent').trim(),
        ));
        expect(new Set(categoryAccents).size).toBe(2);
        themeThumbColors.push(thumbColors);

        for (const slider of [gain, pan, inputMeter, outputMeter]) {
            const before = Number(await slider.inputValue());
            await slider.focus();
            const max = Number(await slider.getAttribute('max'));
            const min = Number(await slider.getAttribute('min'));
            await page.keyboard.press(before < max ? 'ArrowRight' : 'ArrowLeft');
            const afterKey = Number(await slider.inputValue());
            expect(afterKey).not.toBe(before);
            expect(await slider.evaluate((element) => element.matches(':focus-visible'))).toBe(true);

            const bounds = await slider.boundingBox();
            expect(bounds).not.toBeNull();
            await page.mouse.click(bounds.x + bounds.width * 0.2, bounds.y + bounds.height / 2);
            const beforeDrag = Number(await slider.inputValue());
            await page.mouse.move(bounds.x + bounds.width * 0.2, bounds.y + bounds.height / 2);
            await page.mouse.down();
            await page.mouse.move(bounds.x + bounds.width * 0.8, bounds.y + bounds.height / 2, { steps: 4 });
            await page.mouse.up();
            expect(Number(await slider.inputValue())).toBeGreaterThan(beforeDrag);
            expect(beforeDrag).toBeGreaterThan(min);
        }
    }

    expect(themeThumbColors[0].fill).not.toBe(themeThumbColors[1].fill);
    expect(themeThumbColors[0].hoverFill).not.toBe(themeThumbColors[1].hoverFill);
});

test('selection formats persist per activation and status information stays aligned', async ({ page }) => {
    await openWorkspace(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    const gearButton = page.locator('.selection-gear-btn');
    const timelineButton = page.locator('.timeline-options-btn');
    const buttonStyles = await Promise.all([gearButton, timelineButton].map((button) => button.evaluate((element) => {
        const style = getComputedStyle(element);
        const bounds = element.getBoundingClientRect();
        return {
            width: bounds.width,
            height: bounds.height,
            border: style.border,
            borderRadius: style.borderRadius,
            background: style.backgroundColor,
            iconSize: element.querySelector('svg').getBoundingClientRect().width,
        };
    })));
    expect(buttonStyles[0]).toEqual(buttonStyles[1]);

    const timelineFormatBefore = await page.evaluate(() => localStorage.getItem('needle.timelineTimeFormat'));
    await gearButton.click();
    const selectionMenu = page.locator('.anchored-dropdown.selection-toolbar-dropdown');
    await expect(selectionMenu).toBeVisible();
    const filmTrigger = page.getByRole('menuitem', { name: 'Film Frames (24 fps)' });
    await filmTrigger.focus();
    await page.keyboard.press('Enter');
    const filmMenu = page.getByRole('menu', { name: 'Film Frames (24 fps)' });
    await expect(filmMenu).toBeVisible();
    const filmFramesOption = page.getByRole('menuitemradio', { name: 'film frames (24 fps)', exact: true });
    await page.keyboard.press('ArrowDown');
    await expect(filmFramesOption).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(selectionMenu).toBeHidden();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('needle.selectionTimeFormat')))).toBe('film frames (24 fps)');
    expect(await page.locator('.selection-grid .time-display-label').allTextContents()).toEqual(['frames', 'frames']);

    await gearButton.click();
    await page.getByRole('menuitem', { name: 'NTSC Frames (29.97 fps)' }).hover();
    const ntscMenu = page.getByRole('menu', { name: 'NTSC Frames (29.97 fps)' });
    await expect(ntscMenu).toBeVisible();
    await page.getByRole('menuitemradio', { name: 'hh:mm:ss + NTSC drop frames' }).click();
    await expect(selectionMenu).toBeHidden();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('needle.selectionTimeFormat')))).toBe('hh:mm:ss + NTSC drop frames');
    expect(await page.evaluate(() => localStorage.getItem('needle.timelineTimeFormat'))).toBe(timelineFormatBefore);

    const statusBar = page.locator('.status-bar-container');
    await expect(page.locator('.status-bar-playback')).toHaveText('Stopped.');
    await expect(page.locator('.status-bar-hint-text')).toBeVisible();
    await expect(page.locator('.status-bar-audio-format')).toHaveCount(1);
    await expect(page.locator('.status-bar-audio-format')).toContainText('32-bit Float');
    await expect(page.locator('.status-bar-audio-format')).toContainText('Stereo');
    for (const section of ['.zoom-toolbar-current', '.zoom-toolbar-minimum', '.zoom-toolbar-maximum']) {
        await expect(statusBar.locator(section)).toBeVisible();
    }
    expect(await page.locator('input[name="current-zoom"]').evaluate((input) => getComputedStyle(input).textAlign)).toBe('right');

    await page.getByRole('button', { name: 'File', exact: true }).hover();
    await page.getByRole('menuitem', { name: /New/ }).click();
    await gearButton.click();
    await page.getByRole('menuitem', { name: 'NTSC Frames (29.97 fps)' }).hover();
    await expect(page.getByRole('menuitemradio', { name: 'hh:mm:ss + NTSC drop frames' })).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('.status-bar-playback')).toHaveText('Stopped.');
    await expect(page.locator('.status-bar-audio-format')).toHaveText('No audio loaded');
    for (const section of ['.zoom-toolbar-current', '.zoom-toolbar-minimum', '.zoom-toolbar-maximum']) {
        await expect(statusBar.locator(section)).toBeVisible();
        await expect(statusBar.locator(section).locator('.zoom-toolbar-value')).toHaveText('—');
    }
    await expect(page.locator('input[name="current-zoom"]')).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    expect(await statusBar.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(await statusBar.evaluate((element) => element.clientWidth));
});

test('footer dropdowns stay viewport-aligned and scroll without expanding the footer', async ({ page }) => {
    await openWorkspace(page);
    await page.setViewportSize({ width: 1280, height: 800 });

    const footerRegion = page.getByRole('region', { name: 'Audio controls and selection' });
    const snappingButton = page.locator('.audio-control-col-left-margin .dropdown-btn');
    const footerBefore = await footerRegion.evaluate((element) => ({
        height: element.getBoundingClientRect().height,
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight,
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
    }));

    await snappingButton.click();
    const snappingMenu = page.locator('.anchored-dropdown.dropdown-menu');
    await expect(snappingMenu).toBeVisible();
    const snappingBounds = await page.evaluate(() => {
        const popup = document.querySelector('.anchored-dropdown.dropdown-menu').getBoundingClientRect();
        const trigger = document.querySelector('.audio-control-col-left-margin .dropdown-btn').getBoundingClientRect();
        return {
            popup: { top: popup.top, right: popup.right, bottom: popup.bottom },
            trigger: { top: trigger.top },
            viewport: { width: window.innerWidth, height: window.innerHeight },
            document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
        };
    });
    expect(snappingBounds.popup.bottom).toBeLessThanOrEqual(snappingBounds.trigger.top + 1);
    expect(snappingBounds.popup.top).toBeGreaterThanOrEqual(0);
    expect(snappingBounds.popup.right).toBeLessThanOrEqual(snappingBounds.viewport.width);
    expect(snappingBounds.document.width).toBeLessThanOrEqual(snappingBounds.viewport.width);
    expect(snappingBounds.document.height).toBeLessThanOrEqual(snappingBounds.viewport.height);
    expect(await footerRegion.evaluate((element) => ({
        height: element.getBoundingClientRect().height,
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight,
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
    }))).toEqual(footerBefore);

    await page.getByText('Video Frames', { exact: true }).hover();
    const submenu = page.locator('.sub-dropdown-panel');
    await expect(submenu).toBeVisible();
    const submenuBounds = await submenu.boundingBox();
    expect(submenuBounds).not.toBeNull();
    expect(submenuBounds.x).toBeGreaterThanOrEqual(0);
    expect(submenuBounds.y).toBeGreaterThanOrEqual(0);
    expect(submenuBounds.x + submenuBounds.width).toBeLessThanOrEqual(snappingBounds.viewport.width);
    expect(submenuBounds.y + submenuBounds.height).toBeLessThanOrEqual(snappingBounds.viewport.height);

    await page.getByRole('button', { name: 'Selection Setup' }).click();
    const selectionMenu = page.locator('.anchored-dropdown.selection-toolbar-dropdown');
    await expect(selectionMenu).toBeVisible();
    const selectionMenuMetrics = await selectionMenu.evaluate((element) => ({
        overflowY: getComputedStyle(element).overflowY,
        scrollHeight: element.scrollHeight,
        clientHeight: element.clientHeight,
    }));
    expect(['auto', 'scroll']).toContain(selectionMenuMetrics.overflowY);
    expect(selectionMenuMetrics.scrollHeight).toBeGreaterThan(selectionMenuMetrics.clientHeight);

    const audioFormat = page.locator('.status-bar-audio-format');
    await expect(audioFormat).toHaveCount(1);
    expect(await audioFormat.evaluate((element) => element.parentElement.classList.contains('status-bar-container'))).toBe(true);
    expect(await page.locator('.status-bar-container').innerText()).toContain(await audioFormat.innerText());

    await page.keyboard.press('Escape');
    await expect(selectionMenu).toBeHidden();
    await page.setViewportSize({ width: 390, height: 844 });
    await footerRegion.evaluate((element) => {
        const trigger = element.querySelector('.audio-control-col-left-margin .dropdown-btn');
        const triggerRect = trigger.getBoundingClientRect();
        const regionRect = element.getBoundingClientRect();
        const targetScrollLeft = element.scrollLeft + triggerRect.left - regionRect.left - (element.clientWidth - triggerRect.width - 4);
        element.scrollLeft = Math.max(0, Math.min(element.scrollWidth - element.clientWidth, targetScrollLeft));
    });

    await snappingButton.click();
    await expect(snappingMenu).toBeVisible();
    const narrowBounds = await page.evaluate(() => {
        const popup = document.querySelector('.anchored-dropdown.dropdown-menu').getBoundingClientRect();
        const trigger = document.querySelector('.audio-control-col-left-margin .dropdown-btn').getBoundingClientRect();
        return {
            popup: { left: popup.left, right: popup.right, bottom: popup.bottom },
            trigger: { top: trigger.top },
            viewport: { width: window.innerWidth, height: window.innerHeight },
            document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
        };
    });
    expect(narrowBounds.popup.left).toBeGreaterThanOrEqual(0);
    expect(narrowBounds.popup.right).toBeLessThanOrEqual(narrowBounds.viewport.width);
    expect(narrowBounds.popup.bottom).toBeLessThanOrEqual(narrowBounds.trigger.top + 1);
    expect(narrowBounds.document.width).toBeLessThanOrEqual(narrowBounds.viewport.width);
    expect(narrowBounds.document.height).toBeLessThanOrEqual(narrowBounds.viewport.height);

    await page.getByText('Video Frames', { exact: true }).hover();
    await expect(submenu).toBeVisible();
    const narrowSubmenuBounds = await submenu.boundingBox();
    expect(narrowSubmenuBounds).not.toBeNull();
    expect(narrowSubmenuBounds.x).toBeGreaterThanOrEqual(0);
    expect(narrowSubmenuBounds.x + narrowSubmenuBounds.width).toBeLessThanOrEqual(narrowBounds.viewport.width);
});
