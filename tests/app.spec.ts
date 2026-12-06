import { expect, test, type Page } from '@playwright/test';

const source = [
    'function Foo takes nothing returns nothing',
    'endfunction',
].join('\n');

const editor = (page: Page) =>
    page.getByTestId('jass-editor').locator('.monaco-editor textarea');

const replaceEditorText = async (page: Page, text: string) => {
    await editor(page).focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText(text);
};

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(editor(page)).toBeVisible();
});

test('registers Monaco as JASS and converts, prevents duplicate conversion, and reverts', async ({ page }) => {
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));

    await replaceEditorText(page, source);
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    const editorBox = await page.getByTestId('jass-editor').boundingBox();
    const footerBox = await page.locator('.editor-footer').boundingBox();
    expect(footerBox?.y).toBeGreaterThan(editorBox?.y ?? 0);
    await expect(page.getByRole('button', { name: 'Convert to Lua' })).toHaveClass(/btn-recommended/);
    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.locator('.view-lines')).toContainText('function Foo()');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'lua');
    await expect(page.getByRole('button', { name: 'Revert to vJass' })).toHaveClass(/btn-regress/);
    await expect(page.getByRole('status')).toHaveText('Converted to Lua.');

    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.getByRole('status')).toHaveText('This code is already converted.');
    await page.getByRole('button', { name: 'Revert to vJass' }).click();
    await expect(page.locator('.view-lines')).toContainText('function Foo takes nothing returns nothing');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    await expect(page.getByRole('button', { name: 'Revert to vJass' })).not.toHaveClass(/btn-regress/);
    expect(errors).toEqual([]);
});

test('allows manually toggling syntax mode without changing source text', async ({ page }) => {
    await replaceEditorText(page, source);
    const mode = page.getByRole('button', { name: 'Change source mode' });
    await mode.click();
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'lua');
    await expect(mode).toContainText('Lua');
    await mode.click();
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    await expect(mode).toContainText('vJASS');
    await expect(page.locator('.view-lines')).toContainText('function Foo takes nothing returns nothing');
});

test('renders a usable Monaco editing surface', async ({ page }) => {
    const box = await page.getByTestId('jass-editor').boundingBox();

    expect(box).not.toBeNull();
    expect(box?.width).toBeGreaterThan(400);
    expect(box?.height).toBeGreaterThanOrEqual(400);
    await expect(page.locator('.view-lines')).toBeVisible();
});

test('configuration is keyboard and mobile friendly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const buttons = page.locator('.button-row > button');
    const buttonBoxes = await buttons.evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
    expect(new Set(buttonBoxes.map(({ y }) => Math.round(y))).size).toBe(1);
    expect(buttonBoxes.at(-1)?.right).toBeLessThanOrEqual(390);
    await page.locator('summary.config-summary').click();
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toBeVisible();
    await page.getByRole('combobox', { name: 'Spacing:' }).selectOption('8');
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toHaveValue('8');
    await expect(page.getByRole('button', { name: 'Convert to Lua' })).toBeVisible();
});

test('copy and Zinc wrapper provide feedback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await replaceEditorText(page, source);
    await page.getByRole('button', { name: 'Add //! zinc wrapper' }).click();
    await expect(page.locator('.view-lines')).toContainText('//! zinc');
    await page.getByRole('button', { name: 'Copy to Clipboard' }).click();
    await expect(page.getByRole('status')).toHaveText('Copied to clipboard.');
});
