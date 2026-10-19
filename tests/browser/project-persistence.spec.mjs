import { expect, test } from '@playwright/test';

test('opening a project with no tracks preserves the current project', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Continue Session' }).click();
    await page.locator('.track-waveform-loading-overlay').waitFor({ state: 'hidden' });
    await page.locator('.track-waveform-element canvas').waitFor({ state: 'visible' });

    const originalProject = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        project.newProject('Unsaved Work');
        project.updateTrackProperties('track-1', { startOffset: 4.25 });
        project.addTrack('Keep this track');
        return structuredClone(project.getProject());
    });

    let dialogMessage = null;
    page.on('dialog', async (dialog) => {
        dialogMessage = dialog.message();
        await dialog.accept();
    });

    const chooserPromise = page.waitForEvent('filechooser');
    await page.evaluate(async () => (await import('/src/ts/project.ts')).openProjectFile());
    const chooser = await chooserPromise;
    await chooser.setFiles({
        name: 'empty-project.needle',
        mimeType: 'application/json',
        buffer: Buffer.from(JSON.stringify({ project: { tracks: [] } })),
    });

    await expect(page.locator('input[name="project-file"]')).toHaveCount(0);
    const projectAfterOpenAttempt = await page.evaluate(async () => {
        const project = await import('/src/ts/project.ts');
        return project.getProject();
    });

    expect(projectAfterOpenAttempt).toEqual(originalProject);
    expect(dialogMessage).toBe('Invalid Needle DAW project file.');
});
