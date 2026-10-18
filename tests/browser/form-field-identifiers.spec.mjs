import { expect, test } from '@playwright/test';

async function openWorkspace(page) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('canvas').waitFor({ state: 'visible' });
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
}

test('workspace inputs have unique identifiers and accessible labels', async ({ page }) => {
    await openWorkspace(page);

    const audit = await page.locator('input').evaluateAll((inputs) => {
        const ids = inputs.map((input) => input.id).filter(Boolean);
        return {
            unidentified: inputs.filter((input) => !input.id && !input.name).map((input) => ({ type: input.type, className: input.className })),
            duplicateIds: ids.filter((id, index) => ids.indexOf(id) !== index),
            unlabelled: inputs.filter((input) => !input.labels?.length).map((input) => ({ type: input.type, name: input.name })),
            brokenLabels: [...document.querySelectorAll('label[for]')]
                .filter((label) => !document.getElementById(label.htmlFor))
                .map((label) => label.htmlFor),
        };
    });

    expect(audit.unidentified).toEqual([]);
    expect(audit.duplicateIds).toEqual([]);
    expect(audit.unlabelled).toEqual([]);
    expect(audit.brokenLabels).toEqual([]);

    const toolbarInputs = [
        ['tempo', 'BPM'],
        ['time-signature-numerator', 'Time signature numerator'],
        ['cents', 'Cents'],
        ['playback-speed', 'Speed'],
    ];
    for (const [name, label] of toolbarInputs) {
        const input = page.locator(`input[name="${name}"]`);
        await expect(input).toHaveCount(1);
        await expect(input).toHaveAttribute('id', /.+/);
        await expect(input).toHaveAttribute('autocomplete', 'off');
        await expect(input).toHaveAccessibleName(label);
    }
});

test('track rename and transient file pickers have identifiers and clean up on cancel', async ({ page }) => {
    await openWorkspace(page);

    await page.getByRole('button', { name: 'Rename Track' }).first().click();
    const renameInput = page.locator('input[name="track-name-track-1"]');
    await expect(renameInput).toHaveAttribute('id', /.+/);
    await expect(renameInput).toHaveAccessibleName('Track name');

    const pickerResults = await page.evaluate(async () => {
        const { importAudioFile } = await import('/src/ts/main-page/track-waveform/audio/import.ts');
        const { openProjectFile } = await import('/src/ts/project.ts');
        const originalClick = HTMLInputElement.prototype.click;
        const observations = [];
        HTMLInputElement.prototype.click = function () {
            observations.push({ id: this.id, name: this.name, isConnectedBeforeCancel: this.isConnected });
            this.dispatchEvent(new Event('cancel'));
        };
        try {
            importAudioFile();
            openProjectFile();
        } finally {
            HTMLInputElement.prototype.click = originalClick;
        }
        return {
            observations,
            remaining: [...document.querySelectorAll('input[type="file"]')].map((input) => input.id),
        };
    });

    expect(pickerResults.observations).toEqual([
        { id: 'audio-import-file-1', name: 'audio-file', isConnectedBeforeCancel: true },
        { id: 'project-import-file-1', name: 'project-file', isConnectedBeforeCancel: true },
    ]);
    expect(pickerResults.remaining).toEqual([]);
});
