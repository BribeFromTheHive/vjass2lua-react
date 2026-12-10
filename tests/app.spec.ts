import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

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

for (const name of ['Damage Engine', 'RetroFade', 'Table']) {
    test(`converts ${name} directly from Examples and can restore its source`, async ({ page }) => {
        await page.getByRole('tab', { name: 'Examples' }).click();
        await page.getByRole('button', { name, exact: true }).click();
        await expect(page.getByRole('status')).toHaveText(`Converted ${name} to Lua.`);
        await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'lua');
        await page.getByRole('button', { name: 'Revert to vJass' }).click();
        await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    });
}

test('registers Monaco as JASS and converts, prevents duplicate conversion, and reverts', async ({ page }) => {
    const errors: Error[] = [];
    page.on('pageerror', (error) => errors.push(error));

    await replaceEditorText(page, source);
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    const editorBox = await page.getByTestId('jass-editor').boundingBox();
    const footerBox = await page.locator('.editor-footer').boundingBox();
    expect(footerBox?.y).toBeGreaterThan(editorBox?.y ?? 0);
    const convertButton = page.getByRole('button', { name: 'Convert to Lua' });
    await expect(convertButton).toHaveClass(/btn-recommended/);
    await expect.poll(async () => convertButton.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe('none');
    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.locator('.view-lines')).toContainText('function Foo()');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'lua');
    const revertButton = page.getByRole('button', { name: 'Revert to vJass' });
    await expect(revertButton).toHaveClass(/btn-regress/);
    await expect.poll(async () => revertButton.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe('none');
    await expect(page.getByRole('status')).toHaveText('Converted to Lua.');
    const sourceMode = page.getByRole('button', { name: 'Change source mode' });
    await expect(sourceMode).toContainText('Lua');
    await sourceMode.click();
    await expect(sourceMode).toContainText('vJASS');

    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.getByRole('status')).toHaveText('This code is already converted.');
    await expect(sourceMode).toContainText('Lua');
    await expect(editor(page)).toHaveAttribute('aria-label', /^Lua source editor/);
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

test('converts full RetroFade Zinc without displaying JASS errors on the Lua', async ({ page, context }) => {
    const source = readFileSync(new URL('../benchmarks/Zinc/retrofade-full.txt', import.meta.url), 'utf8');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.evaluate((text) => navigator.clipboard.writeText(text), source);
    await editor(page).focus();
    await page.keyboard.press('Control+V');
    await expect(page.getByRole('status')).toContainText('Ready to convert');
    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.getByRole('status')).toHaveText('Converted to Lua.');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'lua');
    await expect(page.locator('.monaco-editor .squiggly-error')).toHaveCount(0);
    await expect(page.locator('.monaco-editor .lines-content .cdr')).toHaveCount(0);
});

test('reports invalid vJASS before replacing the editor with Lua', async ({ page }) => {
    await replaceEditorText(page, [
        'globals',
        'private integer i',
        'endglobals',
    ].join('\n'));

    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    await expect(page.getByRole('status')).toContainText("'private' globals are only valid inside a library or scope");
    await expect(page.locator('.view-lines')).toContainText('private integer i');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
});

test('offers a clickable line link for conversion diagnostics', async ({ page }) => {
    await replaceEditorText(page, [
        'globals',
        'private integer i',
        'endglobals',
    ].join('\n'));

    await page.getByRole('button', { name: 'Convert to Lua' }).click();
    const diagnosticLink = page.getByRole('button', { name: /View problematic line/ });
    await expect(diagnosticLink).toBeVisible();
    await diagnosticLink.click();
    await expect(page.getByRole('status')).toContainText('line 2');
});

test('shows invalid JASS diagnostics in the Monaco gutter', async ({ page }) => {
    await replaceEditorText(page, [
        'globals',
        'private integer i',
        'endglobals',
    ].join('\n'));

    await expect(page.locator('.monaco-editor .squiggly-error')).toHaveCount(1);
    await expect(page.locator('.monaco-editor .lines-content .cdr')).toHaveCount(1);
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
    const buttons = page.locator('.button-row .btn');
    const buttonBoxes = await buttons.evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
    expect(new Set(buttonBoxes.map(({ y }) => Math.round(y))).size).toBe(1);
    expect(buttonBoxes.at(-1)?.right).toBeLessThanOrEqual(390);
    const configTrigger = page.getByRole('button', { name: 'Open editor options' });
    expect(await configTrigger.evaluate((element) => Boolean(element.closest('.editor-footer')))).toBe(true);
    expect((await configTrigger.boundingBox())?.width).toBeLessThan(40);
    const compactConvert = page.getByRole('button', { name: 'Convert to Lua' });
    await expect(compactConvert).toContainText('Lua');
    expect((await compactConvert.boundingBox())?.width).toBeGreaterThanOrEqual(55);
    await expect(compactConvert.locator('.action-label-compact')).toBeVisible();
    const compactZinc = page.getByRole('button', { name: 'Add {zinc} wrapper' });
    const compactButtonPadding = await compactConvert.evaluate((element) => {
        const styles = getComputedStyle(element);
        return { top: styles.paddingTop, right: styles.paddingRight };
    });
    expect(compactButtonPadding.right).toBe(compactButtonPadding.top);
    expect((await compactZinc.boundingBox())?.width).toBeGreaterThanOrEqual(55);
    await configTrigger.click();
    await expect(page.getByRole('dialog', { name: 'Editor options' })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toBeVisible();
    await page.getByRole('combobox', { name: 'Spacing:' }).selectOption('8');
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toHaveValue('8');
    await expect(page.getByRole('button', { name: 'Convert to Lua' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Editor options' })).toBeHidden();
});

test('keeps the bottom navigation usable on phone widths', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const footer = page.locator('.footer');
    const footerBox = await footer.boundingBox();
    const tabButtons = footer.locator('.tab-buttons > button');
    const boxes = await tabButtons.evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().toJSON()),
    );

    expect(boxes).toHaveLength(5);
    expect(new Set(boxes.map(({ y }) => Math.round(y))).size).toBe(1);
    expect(boxes.every(({ width }) => width > 0)).toBe(true);
    expect(boxes.at(-1)?.right).toBeLessThanOrEqual(320);
    expect(footerBox?.width).toBeLessThanOrEqual(320);
    await expect(tabButtons.last()).toBeVisible();
    await expect(page.getByRole('tab', { name: 'Introduction' })).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('tab', { name: 'FAQs' }).click();
    await expect(page.getByRole('tab', { name: 'FAQs' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('What does vJass2Lua convert?');
    const focusedTabStyles = await page.getByRole('tab', { name: 'FAQs' }).evaluate((element) => {
        const styles = getComputedStyle(element);
        return { outline: styles.outlineStyle, border: styles.borderBottomColor };
    });
    expect(focusedTabStyles.outline).toBe('none');
    expect(focusedTabStyles.border).toMatch(/110, 168, 255/);
});

test('shares the desktop viewport between the editor and tab panel', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const header = await page.locator('.app-header').boundingBox();
    const title = await page.getByRole('heading', { name: 'vJass2Lua' }).boundingBox();
    const toolbar = await page.getByRole('toolbar', { name: 'Source actions' }).boundingBox();
    const editorBox = await page.getByTestId('jass-editor').boundingBox();
    const panel = page.getByRole('tabpanel');
    const panelBox = await panel.boundingBox();

    expect(header?.height).toBeLessThan(72);
    expect(toolbar?.x).toBeGreaterThan((title?.x ?? 0) + (title?.width ?? 0));
    expect(editorBox?.height).toBeGreaterThan(500);
    expect(panelBox?.height).toBeGreaterThan(180);
    expect((panelBox?.y ?? 0) + (panelBox?.height ?? 0)).toBeLessThanOrEqual(1080);

    await page.getByRole('tab', { name: 'FAQs' }).click();
    await expect(panel).toHaveCSS('overflow-y', 'auto');
    expect((await panel.boundingBox())?.height).toBeCloseTo(panelBox?.height ?? 0, 0);
});

test('copy and Zinc wrapper provide feedback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await replaceEditorText(page, source);
    await page.getByRole('button', { name: 'Add {zinc} wrapper' }).click();
    await expect(page.locator('.view-lines')).toContainText('//! zinc');
    await page.getByRole('button', { name: 'Copy to Clipboard' }).click();
    await expect(page.getByRole('status')).toHaveText('Copied to clipboard.');
});
