import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { unzipSync, strFromU8 } from 'fflate';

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

const convertNow = async (page: Page) => {
    const action = page.locator('.conversion-mode-action');
    if (await action.getAttribute('data-mode') === 'manual') {
        await page.getByRole('button', { name: 'Convert now' }).click();
        return;
    }
    await page.getByRole('button', { name: 'Open conversion mode menu' }).click();
    await page.getByRole('menuitemradio', { name: 'Convert manually' }).click();
};

const chooseConversionMode = async (page: Page, label: string) => {
    await page.getByRole('button', { name: 'Open conversion mode menu' }).click();
    await page.getByRole('menuitemradio', { name: label, exact: true }).click();
};

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(editor(page)).toBeVisible();
});

test('keeps multiline JASS block source intact while typing closing keywords', async ({ page }) => {
    const cases = [
        ['function foo takes nothing returns nothing', 'local integer i', 'endfunction'],
        ['method foo takes nothing returns nothing', 'call DoNothing()', 'endmethod'],
        ['loop', 'exitwhen true', 'endloop'],
        ['if true then', 'call DoNothing()', 'endif'],
        ['if true then', 'call DoNothing()', 'else', 'call DoNothing()', 'endif'],
        ['globals', 'integer count', 'endglobals'],
        ['library Foo', 'function Bar takes nothing returns nothing', 'endfunction', 'endlibrary'],
        ['scope Foo', 'function Bar takes nothing returns nothing', 'endfunction', 'endscope'],
        ['struct Foo', 'method Bar takes nothing returns nothing', 'endmethod', 'endstruct'],
    ];
    for (const lines of cases) {
        await replaceEditorText(page, lines[0]);
        for (const line of lines.slice(1)) {
            await page.keyboard.press('Enter');
            await page.keyboard.type(line);
        }
        await page.waitForTimeout(100);
        await page.keyboard.press('Control+Home');
        const lineFor = (text: string) => page.getByTestId('jass-editor').locator('.view-line').filter({ hasText: text }).first();
        for (let index = 0; index < lines.length; index++) {
            await expect(lineFor(lines[index])).toContainText(lines[index]);
        }
    }
});

for (const [name, resource, optional] of [
    ['Damage Engine', 'DamageEngine', ' Optional libraries not included: AttackIndexer.'],
    ['RetroFade', 'RetroFade', ''],
    ['Table', 'Table', ' Optional libraries not included: Table5BC, TableVBC.'],
]) {
    test(`converts ${name} directly from Examples and keeps its source`, async ({ page }) => {
        await page.getByRole('tab', { name: 'Examples' }).click();
        await page.getByRole('button', { name: `Open ${name} example`, exact: true }).click();
        await expect(page.getByRole('status')).toHaveText(`Converted ${resource} to Lua.${optional}`);
        await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
        await expect(page.getByTestId('lua-editor').locator('.monaco-editor')).toBeVisible();
        if (name === 'Table') {
            const luaEditor = page.getByTestId('lua-editor').locator('.monaco-editor');
            await expect(luaEditor.locator('.view-lines')).toContainText('One map, one hashtable, one Table struct.');
            await page.screenshot({ path: 'test-results/table-header-comment.png' });
            await luaEditor.locator('textarea.inputarea').focus();
            await page.keyboard.press('Control+f');
            await page.keyboard.insertText("Require.optional 'Table5BC'");
            await page.keyboard.press('Escape');
            await expect(luaEditor.locator('.view-line').filter({ hasText: "Require.optional 'Table5BC'" })).toBeVisible();
            await page.screenshot({ path: 'test-results/table-header-requirements.png' });
        }
        const convert = page.locator('.conversion-mode-action');
        await expect(convert).not.toHaveClass(/btn-recommended/);
        await page.getByRole('tab', { name: resource + '.j', exact: true }).click();
        await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
        await expect(convert).not.toHaveClass(/btn-recommended/);
    });
}

test('opens examples in fresh source tabs and groups their Lua separately', async ({ page }) => {
    const sources = page.getByRole('tablist', { name: 'vJASS' });
    const outputs = page.getByRole('tablist', { name: 'Lua' });
    await page.getByRole('tab', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Open Table example', exact: true }).click();
    await expect(sources.getByRole('tab')).toHaveCount(1);
    await expect(sources.getByRole('tab', { name: 'Table.j', exact: true })).toBeVisible();
    await expect(outputs.getByRole('tab', { name: 'Table.lua', exact: true })).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('button', { name: 'Open RetroFade example', exact: true }).click();
    await expect(sources.getByRole('tab')).toHaveCount(2);
    await expect(outputs.getByRole('tab')).toHaveCount(2);
    await expect(outputs.getByRole('tab', { name: 'RetroFade.lua', exact: true })).toHaveAttribute('aria-selected', 'true');
    expect((await sources.boundingBox())!.x).toBeLessThan((await outputs.boundingBox())!.x);
    await sources.getByRole('tab', { name: 'Table.j', exact: true }).click();
    await page.getByTestId('jass-editor').locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+Home');
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).toContainText('library Table');
});

test('opens quick tour screenshots in an accessible desktop and mobile preview', async ({ page }) => {
    const closeButton = page.getByRole('button', { name: 'Close image preview' });
    const titles = ['Edit vJASS or Zinc', 'Follow the Lua output', 'Copy or export your result'];

    for (const [viewportIndex, viewport] of [{ width: 1280, height: 900 }, { width: 390, height: 844 }].entries()) {
        await page.setViewportSize(viewport);
        await page.getByRole('tab', { name: 'How to use' }).click();
        const visibleTitles = viewportIndex === 0 ? titles : titles.slice(0, 1);
        for (const title of visibleTitles) {
            const imageButton = page.getByRole('button', { name: `Expand image: ${title}` });
            const dialog = page.getByRole('dialog', { name: title });
            await imageButton.scrollIntoViewIfNeeded();
            await imageButton.click();
            await expect(dialog).toBeVisible();
            const previewImage = dialog.locator('img');
            expect(await previewImage.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
            const imageBounds = await previewImage.boundingBox();
            expect(imageBounds).not.toBeNull();
            expect(imageBounds!.x).toBeGreaterThanOrEqual(0);
            expect(imageBounds!.y).toBeGreaterThanOrEqual(0);
            expect(imageBounds!.x + imageBounds!.width).toBeLessThanOrEqual(viewport.width);
            expect(imageBounds!.y + imageBounds!.height).toBeLessThanOrEqual(viewport.height);
            await page.keyboard.press('Tab');
            await expect(closeButton).toBeFocused();
            await page.keyboard.press('Escape');
            await expect(dialog).toBeHidden();
            await expect(imageButton).toBeFocused();
        }
    }
});

test('keeps information tabs aligned and places mobile source errors under the source pane', async ({ page }) => {
    for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        const tabBar = page.locator('.footer .tab-buttons');
        const tabPanel = page.locator('.footer .tab-panel');
        await tabPanel.scrollIntoViewIfNeeded();
        const tabBarBounds = await tabBar.boundingBox();
        const tabPanelBounds = await tabPanel.boundingBox();
        expect(tabBarBounds).not.toBeNull();
        expect(tabPanelBounds).not.toBeNull();
        expect(Math.abs(tabBarBounds!.x + tabBarBounds!.width - tabPanelBounds!.x - tabPanelBounds!.width)).toBeLessThanOrEqual(1);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await replaceEditorText(page, ['globals', 'private integer i', 'endglobals'].join('\n'));
    await convertNow(page);
    const sourcePane = page.locator('.editor-pane-jass');
    const sourceStatus = page.locator('.editor-footer-source');
    const globalStatus = page.locator('.editor-footer-global');
    const luaPane = page.locator('.editor-pane-lua');
    await expect(sourceStatus).toBeVisible();
    await expect(sourceStatus).toContainText("'private' globals are only valid inside a library or scope");
    await expect(globalStatus).toBeHidden();
    const sourceBounds = await sourcePane.boundingBox();
    const statusBounds = await sourceStatus.boundingBox();
    const luaBounds = await luaPane.boundingBox();
    expect(sourceBounds).not.toBeNull();
    expect(statusBounds).not.toBeNull();
    expect(luaBounds).not.toBeNull();
    expect(statusBounds!.y).toBeGreaterThanOrEqual(sourceBounds!.y + sourceBounds!.height);
    expect(statusBounds!.y + statusBounds!.height).toBeLessThanOrEqual(luaBounds!.y);
});

test('renames vJASS files and opens file and group context menus', async ({ page, context }) => {
    await replaceEditorText(page, source);
    const original = page.getByRole('tab', { name: 'Untitled 1.j', exact: true });
    await original.click();
    await page.getByRole('menuitem', { name: 'Rename file…' }).click();
    const rename = page.getByRole('dialog', { name: 'Rename vJASS file' });
    await expect(rename.getByText('.j', { exact: true })).toBeVisible();
    await rename.getByRole('textbox', { name: 'File name' }).fill('Utility.j');
    await rename.getByRole('button', { name: 'Rename', exact: true }).click();
    await expect(rename).toBeHidden();
    await expect(page.getByRole('tab', { name: 'Utility.j', exact: true })).toBeVisible();
    await replaceEditorText(page, source.replace('Foo', 'Utilities'));
    await convertNow(page);
    const output = page.getByRole('tab', { name: 'Utility.lua', exact: true });
    await expect(output).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('tab', { name: 'Utility.j', exact: true }).click();
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await output.click({ button: 'right' });
    await page.getByRole('menuitem', { name: 'Copy Utility.lua to clipboard' }).click();
    await expect(page.getByRole('status')).toContainText('Copied Utility.lua');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('function Utilities()');
    await output.press('Shift+F10');
    await page.getByRole('menuitem', { name: 'Share Lua…' }).click();
    const share = page.getByRole('dialog', { name: 'Share Lua' });
    await expect(share.getByRole('button', { name: 'Copy Utility.lua to clipboard' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(output).toBeFocused();
    await page.getByRole('button', { name: 'Lua menu' }).click();
    await page.getByRole('menuitem', { name: 'Close all tabs in group' }).click();
    await expect(output).toHaveCount(0);
    await expect(page.getByRole('tab', { name: 'Utility.j', exact: true })).toBeVisible();
});

test('converts Custom Projectiles with Vector and exports each file or the full ZIP', async ({ page, context }, testInfo) => {
    await page.getByRole('tab', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Open Custom Projectiles example', exact: true }).click();
    await expect(page.getByRole('tab', { name: 'Projectile.lua', exact: true })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { name: 'Vector.lua', exact: true })).toHaveAttribute('aria-selected', 'false');
    await expect(page.getByRole('status')).toHaveText('Converted Projectile and Vector to Lua. Optional libraries not included: ProjectileArt.');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toHaveClass(/btn-recommended/);
    await page.getByRole('button', { name: 'Share', exact: true }).click();
    const exportDialog = page.getByRole('dialog', { name: 'Share Lua' });
    await expect(exportDialog.getByRole('heading', { name: 'Share Lua' })).toBeFocused();
    await page.setViewportSize({ width: 390, height: 844 });
    const close = exportDialog.getByRole('button', { name: 'Close share dialog' });
    const button = (await close.boundingBox())!;
    const icon = (await close.locator('.export-close-icon').boundingBox())!;
    expect(button.width).toBe(button.height);
    expect(icon.x + icon.width / 2).toBeCloseTo(button.x + button.width / 2, 0);
    expect(icon.y + icon.height / 2).toBeCloseTo(button.y + button.height / 2, 0);
    await expect(close).toHaveCSS('border-top-width', '0px');
    await page.screenshot({ path: testInfo.outputPath('share-390.png') });
    for (const resource of ['Projectile', 'Vector']) {
        await exportDialog.getByRole('button', { name: `Copy ${resource}.lua to clipboard` }).click();
        await expect(exportDialog.getByText(`Copied ${resource}.lua to clipboard.`)).toBeVisible();
        expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(`OnInit('${resource}'`);
    }
    const downloadPromise = page.waitForEvent('download');
    await page.clock.setFixedTime(new Date(2026, 11, 11, 9, 5));
    await exportDialog.getByRole('button', { name: 'Download all as ZIP' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('vJass2Lua-2612110905.zip');
    const files = unzipSync(readFileSync((await download.path())!));
    expect(Object.keys(files)).toEqual(['Projectile.lua', 'Vector.lua']);
    expect(strFromU8(files['Vector.lua'])).toContain("OnInit('Vector'");
    await exportDialog.getByRole('button', { name: 'Copy Vector.lua to clipboard' }).press('Escape');
    await expect(exportDialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeFocused();
    const convert = page.locator('.conversion-mode-action');
    await expect(convert).not.toHaveClass(/btn-recommended/);
    await page.getByRole('tab', { name: 'Projectile.j', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeEnabled();
    await expect(convert).not.toHaveClass(/btn-recommended/);
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
});

test('keeps editable JASS and read-only Lua in separate models and exports one file', async ({ page }) => {
    await replaceEditorText(page, source);
    const convert = page.locator('.conversion-mode-action');
    await expect(convert).toHaveClass(/btn-recommended/);
    await convertNow(page);
    await expect(page.getByRole('tab', { name: 'Untitled 1.lua' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function Foo()');
    await expect(convert).not.toHaveClass(/btn-recommended/);
    await editor(page).focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function Foo()');
    await page.getByRole('button', { name: 'Share', exact: true }).click();
    const exportDialog = page.getByRole('dialog', { name: 'Share Lua' });
    await expect(exportDialog.getByRole('button', { name: 'Copy Untitled 1.lua to clipboard' })).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await exportDialog.getByRole('button', { name: 'Download Lua file' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('Untitled 1.lua');
    expect(readFileSync((await download.path())!, 'utf8')).toContain('function Foo()');
    await exportDialog.getByRole('button', { name: 'Download Lua file' }).press('Escape');
    await expect(exportDialog).toBeHidden();
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeFocused();
    await replaceEditorText(page, source.replace('Foo', 'Bar'));
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).toContainText('function Bar takes nothing returns nothing');
    await expect(convert).toHaveClass(/btn-recommended/);
    await replaceEditorText(page, source.replace('Foo', 'Bar'));
    await convertNow(page);
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function Bar()');
    await expect(page.getByRole('tab', { name: 'Untitled 1.lua', exact: true })).toHaveCount(1);
});

test('automatically debounces edits and reuses the Lua file while the library name changes', async ({ page }) => {
    const outputs = page.getByRole('tablist', { name: 'Lua' });
    const library = (name: string, value: number) => `library ${name}\nfunction ReadValue takes nothing returns integer\n    return ${value}\nendfunction\nendlibrary`;
    const mode = page.locator('.conversion-mode-action');
    await expect(mode).toHaveAttribute('data-mode', 'automatic');
    await replaceEditorText(page, library('Alpha', 1));
    const first = outputs.getByRole('tab', { name: 'Alpha.lua', exact: true });
    await expect(first).toHaveAttribute('aria-selected', 'true');
    const firstTabId = await first.evaluate((element) => element.parentElement?.getAttribute('data-tab-id'));
    expect(firstTabId).toBeTruthy();
    await replaceEditorText(page, library('Beta', 2));
    const renamed = outputs.getByRole('tab', { name: 'Beta.lua', exact: true });
    await expect(renamed).toHaveAttribute('aria-selected', 'true');
    await expect(outputs.getByRole('tab')).toHaveCount(1);
    expect(await renamed.evaluate((element) => element.parentElement?.getAttribute('data-tab-id'))).toBe(firstTabId);
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 2');
});

test('manual mode converts when selected and exposes Convert now after later edits', async ({ page }) => {
    const mode = page.locator('.conversion-mode-action');
    const resource = (value: number) => `library ManualTest\nfunction ReadValue takes nothing returns integer\n    return ${value}\nendfunction\nendlibrary`;
    await replaceEditorText(page, resource(10));
    await chooseConversionMode(page, 'Convert manually');
    await expect(page.getByRole('tab', { name: 'ManualTest.lua', exact: true })).toBeVisible();
    await replaceEditorText(page, resource(20));
    await expect(page.getByRole('button', { name: 'Convert now' })).toBeEnabled();
    await page.getByRole('button', { name: 'Convert now' }).click();
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 20');
    await expect(page.getByRole('tablist', { name: 'Lua' }).getByRole('tab')).toHaveCount(1);
});

test('paste conversion modes include an option to copy Lua on paste', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await chooseConversionMode(page, 'Convert & copy on paste');
    const text = 'library PastedLibrary\nfunction Value takes nothing returns integer\n    return 7\nendfunction\nendlibrary';
    await page.evaluate((sourceText) => navigator.clipboard.writeText(sourceText), text);
    await editor(page).focus();
    await page.keyboard.press('Control+V');
    await expect(page.getByRole('tab', { name: 'PastedLibrary.lua', exact: true })).toBeVisible();
    await expect.poll(async () => page.evaluate(() => navigator.clipboard.readText())).toContain('return 7');
});

test('conversion dropdown has three modes and a separate chevron activator', async ({ page }) => {
    const action = page.locator('.conversion-mode-action');
    const toggle = page.getByRole('button', { name: 'Open conversion mode menu' });
    await expect(action).toHaveAttribute('data-mode', 'automatic');
    await expect(toggle).toHaveAttribute('aria-haspopup', 'menu');
    await expect(toggle.locator('svg path')).toHaveAttribute('d', 'm4 6 4 4 4-4');
    await expect(toggle).toHaveCSS('border-left-width', '1px');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const menu = page.getByRole('menu', { name: 'Conversion modes' });
    await expect(menu.getByRole('menuitemradio')).toHaveCount(3);
    await expect(menu.getByRole('menuitemradio', { name: 'Convert automatically' })).toBeVisible();
    await expect(menu.getByRole('menuitemradio', { name: 'Convert manually' })).toBeVisible();
    await expect(menu.getByRole('menuitemradio', { name: 'Convert & copy on paste' })).toBeVisible();
    await expect(menu.getByText('Convert automatically on paste')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('links vertical and horizontal Monaco scrolling between panes', async ({ page }) => {
    const longFunctionName = `Scroll${'Long'.repeat(30)}`;
    const functions = [
        [`function ${longFunctionName} takes nothing returns nothing`, '    call DoNothing()', 'endfunction'].join('\n'),
        ...Array.from({ length: 24 }, (_, index) => [
            `function Scroll${index} takes nothing returns nothing`,
            `    // body row ${index}`,
            'endfunction',
        ].join('\n')),
    ];
    await replaceEditorText(page, functions.join('\n'));
    await expect(page.getByRole('tab', { name: 'Untitled 1.lua', exact: true })).toBeVisible();
    const sourceEditor = page.getByTestId('jass-editor').locator('.monaco-editor');
    const luaEditor = page.getByTestId('lua-editor').locator('.monaco-editor');
    const visibleLines = async (editor: typeof sourceEditor) => {
        const top = await editor.evaluate((element) => element.getBoundingClientRect().top);
        const bottom = await editor.evaluate((element) => element.getBoundingClientRect().bottom);
        return editor.locator('.view-line').evaluateAll((lines, bounds) => lines
            .filter((line) => line.getBoundingClientRect().bottom > bounds.top && line.getBoundingClientRect().top < bounds.bottom)
            .map((line) => line.textContent?.replace(/\u00a0/gu, ' ').trim() ?? ''), { top, bottom });
    };
    await sourceEditor.click({ position: { x: 120, y: 120 } });
    await page.keyboard.press('Control+Home');
    await page.keyboard.press('PageDown');
    await expect.poll(async () => visibleLines(sourceEditor)).toContain('// body row 1');
    await expect.poll(async () => visibleLines(luaEditor)).toContain('-- body row 1');
    const sourceThumb = sourceEditor.locator('.scrollbar.horizontal .slider').first();
    const luaThumb = luaEditor.locator('.scrollbar.horizontal .slider').first();
    const sourceThumbBefore = await sourceThumb.boundingBox();
    const luaThumbBefore = await luaThumb.boundingBox();
    await page.keyboard.press('Control+Home');
    await page.keyboard.press('End');
    await expect.poll(async () => (await sourceThumb.boundingBox())?.x ?? 0).toBeGreaterThan(sourceThumbBefore?.x ?? 0);
    await expect.poll(async () => (await luaThumb.boundingBox())?.x ?? 0).toBeGreaterThan(luaThumbBefore?.x ?? 0);
});

test('keeps the Damage Engine checkConfig body aligned while scrolling', async ({ page }) => {
    await page.getByRole('tab', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Open Damage Engine example', exact: true }).click();
    const sourceEditor = page.getByTestId('jass-editor').locator('.monaco-editor');
    const luaEditor = page.getByTestId('lua-editor').locator('.monaco-editor');
    const sourceLine = sourceEditor.locator('.view-line').filter({ hasText: 'if this.sourceType' }).first();
    const luaLine = luaEditor.locator('.view-line').filter({ hasText: 'if self.sourceType' }).first();

    await sourceEditor.locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+f');
    await page.keyboard.insertText('if this.sourceType');
    await page.keyboard.press('Escape');
    await expect(sourceLine).toBeVisible();
    await expect(luaLine).toBeVisible();
    const visibleLineY = (line: typeof sourceLine) => line.evaluateAll((elements) => {
        const editor = elements[0]?.closest('.monaco-editor');
        const bounds = editor?.getBoundingClientRect();
        return elements.map((element) => element.getBoundingClientRect())
            .filter((rect) => bounds && rect.bottom > bounds.top && rect.top < bounds.bottom)
            .map((rect) => rect.y);
    });
    const sourceY = (await visibleLineY(sourceLine))[0];
    const luaY = (await visibleLineY(luaLine))[0];
    expect(sourceY).toBeDefined();
    expect(luaY).toBeDefined();
    expect(Math.abs(sourceY - luaY)).toBeLessThan(30);

    const sourceStaticMethod = sourceEditor.locator('.view-line').filter({ hasText: 'static method setStructFromGUI' }).first();
    const luaStaticMethod = luaEditor.locator('.view-line').filter({ hasText: 'function DamageTrigger.setStructFromGUI()' }).first();
    await sourceEditor.locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+f');
    await page.keyboard.insertText('static method setStructFromGUI');
    await page.keyboard.press('Escape');
    await expect(sourceStaticMethod).toBeVisible();
    await expect(luaStaticMethod).toBeVisible();
    const sourceMethodY = (await visibleLineY(sourceStaticMethod))[0];
    const luaMethodY = (await visibleLineY(luaStaticMethod))[0];
    expect(sourceMethodY).toBeDefined();
    expect(luaMethodY).toBeDefined();
    expect(Math.abs(sourceMethodY - luaMethodY)).toBeLessThan(30);

    const sourceFilterReset = sourceEditor.locator('.view-line').filter({ hasText: 'set udg_DamageFilterSourceA = 0' }).first();
    const luaFilterReset = luaEditor.locator('.view-line').filter({ hasText: 'udg_DamageFilterSourceA = 0' }).first();
    await sourceEditor.locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+f');
    await page.keyboard.insertText('set udg_DamageFilterSourceA = 0');
    await page.keyboard.press('Escape');
    await expect(sourceFilterReset).toBeVisible();
    await expect(luaFilterReset).toBeVisible();
    const sourceFilterY = (await visibleLineY(sourceFilterReset))[0];
    const luaFilterY = (await visibleLineY(luaFilterReset))[0];
    expect(sourceFilterY).toBeDefined();
    expect(luaFilterY).toBeDefined();
    expect(Math.abs(sourceFilterY - luaFilterY)).toBeLessThan(30);

    const sourceFilterOperator = sourceEditor.locator('.view-line').filter({ hasText: 'method operator filter=' }).last();
    const luaFilterOperator = luaEditor.locator('.view-line').filter({ hasText: "DamageTrigger:_operatorset('filter'" }).first();
    await sourceEditor.locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+f');
    await page.keyboard.insertText('method operator filter= takes');
    await page.keyboard.press('Escape');
    await expect(sourceFilterOperator).toBeVisible();
    await expect(luaFilterOperator).toBeVisible();
    const sourceOperatorY = (await visibleLineY(sourceFilterOperator))[0];
    const luaOperatorY = (await visibleLineY(luaFilterOperator))[0];
    expect(sourceOperatorY).toBeDefined();
    expect(luaOperatorY).toBeDefined();
    expect(Math.abs(sourceOperatorY - luaOperatorY)).toBeLessThan(30);

    const sourceOperatorCall = sourceEditor.locator('.view-line').filter({ hasText: 'call this.toggleAllFilters(true)' }).first();
    const luaOperatorCall = luaEditor.locator('.view-line').filter({ hasText: 'self:toggleAllFilters(true)' }).first();
    await sourceEditor.locator('textarea.inputarea').focus();
    await page.keyboard.press('Control+f');
    await page.keyboard.insertText('call this.toggleAllFilters(true)');
    await page.keyboard.press('Escape');
    await expect(sourceOperatorCall).toBeVisible();
    await expect(luaOperatorCall).toBeVisible();
    const sourceCallY = (await visibleLineY(sourceOperatorCall))[0];
    const luaCallY = (await visibleLineY(luaOperatorCall))[0];
    expect(sourceCallY).toBeDefined();
    expect(luaCallY).toBeDefined();
    expect(Math.abs(sourceCallY - luaCallY)).toBeLessThan(30);

    const checkDamageAlignment = async (sourceText: string, outputText: string) => {
        const sourceAnchor = sourceEditor.locator('.view-line').filter({ hasText: sourceText }).first();
        const luaAnchor = luaEditor.locator('.view-line').filter({ hasText: outputText }).first();
        await sourceEditor.locator('textarea.inputarea').focus();
        await page.keyboard.press('Control+f');
        await page.keyboard.insertText(sourceText);
        await page.keyboard.press('Escape');
        await expect(sourceAnchor).toBeVisible();
        await expect(luaAnchor).toBeVisible();
        const sourceAnchorY = (await visibleLineY(sourceAnchor))[0];
        const luaAnchorY = (await visibleLineY(luaAnchor))[0];
        expect(sourceAnchorY).toBeDefined();
        expect(luaAnchorY).toBeDefined();
        expect(Math.abs(sourceAnchorY - luaAnchorY)).toBeLessThan(30);
    };
    await checkDamageAlignment('readonly boolean isRanged', '---@field isRanged');
    await checkDamageAlignment('static if USE_ARMOR_MOD then', 'if USE_ARMOR_MOD then');
    await checkDamageAlignment('real    armorPierced', '---@field armorPierced');
    await checkDamageAlignment('private method setArmor', 'function Damage:setArmor');
});

test('preserves differently named Lua outputs and updates a matching filename', async ({ page }) => {
    const convert = page.locator('.conversion-mode-action');
    const resource = (name: string, value: number) => `library ${name}
function ReadValue takes nothing returns integer
    return ${value}
endfunction
endlibrary`;
    await replaceEditorText(page, resource('First', 101));
    await convertNow(page);
    await page.getByRole('tab', { name: 'First.j', exact: true }).click();
    await replaceEditorText(page, resource('Second', 202));
    await convertNow(page);
    await expect(page.getByRole('tab', { name: 'Second.lua', exact: true })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 202');
    await page.getByRole('tab', { name: 'First.lua', exact: true }).click();
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 101');

    await page.getByRole('tab', { name: 'Second.j', exact: true }).click();
    await replaceEditorText(page, resource('First', 303));
    await convertNow(page);
    const first = page.getByRole('tab', { name: 'First.lua', exact: true });
    await expect(first).toHaveCount(1);
    await expect(first).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 303');
    await page.getByRole('tab', { name: 'Second.lua', exact: true }).click();
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('return 202');
});

test('disables actions for empty tabs and detects non-JASS input', async ({ page }) => {
    for (const name of ['Share']) {
        const button = page.getByRole('button', { name, exact: true });
        await expect(button).toBeDisabled();
        await expect(button).toHaveCSS('background-color', 'rgb(28, 35, 46)');
        await expect(button).toHaveCSS('box-shadow', 'none');
        await button.hover();
        await expect(button).toHaveCSS('background-image', 'none');
        await expect(button).toHaveCSS('cursor', 'not-allowed');
    }
    await page.getByRole('button', { name: 'Add source tab' }).click();
    const mode = page.locator('.conversion-mode-action');
    await expect(mode).toBeDisabled();
    await replaceEditorText(page, 'local value = 42');
    await expect(mode).not.toHaveClass(/btn-recommended/);
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeDisabled();
    await replaceEditorText(page, 'this is plain text');
    await convertNow(page);
    await expect(page.getByRole('status')).toContainText('No recognizable vJASS or Zinc syntax');
    await expect(page.getByRole('tab', { name: 'Untitled 1.lua' })).toHaveCount(0);
});

test('disables Share and hides empty export actions when no Lua output files remain', async ({ page }) => {
    await replaceEditorText(page, source);
    await convertNow(page);
    const share = page.getByRole('button', { name: 'Share', exact: true });
    await expect(share).toBeEnabled();
    await page.getByRole('button', { name: 'Lua menu' }).click();
    await page.getByRole('menuitem', { name: 'Close all tabs in group' }).click();
    await expect(share).toBeDisabled();
    await page.getByRole('button', { name: 'Lua menu' }).click();
    await expect(page.getByRole('menuitem', { name: 'Share Lua…' })).toHaveCount(0);
});

test('closing the only source tab clears it without renaming or replacing the tab', async ({ page }) => {
    await replaceEditorText(page, source);
    const sourceTab = page.getByRole('tab', { name: 'Untitled 1.j', exact: true });
    const tabId = await sourceTab.locator('xpath=..').getAttribute('data-tab-id');
    await page.getByRole('button', { name: 'Close Untitled 1.j' }).click();
    await expect(sourceTab).toBeVisible();
    expect(await sourceTab.locator('xpath=..').getAttribute('data-tab-id')).toBe(tabId);
    await expect(page.getByRole('tab', { name: 'Untitled 2.j', exact: true })).toHaveCount(0);
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).not.toContainText('function Foo');
});

test('converts full RetroFade Zinc without displaying JASS errors on the Lua', async ({ page, context }) => {
    const source = readFileSync(new URL('../benchmarks/Zinc/retrofade-full.txt', import.meta.url), 'utf8');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.evaluate((text) => navigator.clipboard.writeText(text), source);
    await editor(page).focus();
    await page.keyboard.press('Control+V');
    await expect(page.getByRole('status')).toHaveText('Converted RetroFade to Lua.');
    await expect(page.getByRole('status')).toHaveText('Converted RetroFade to Lua.');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
    await expect(page.locator('.monaco-editor .squiggly-error')).toHaveCount(0);
    await expect(page.locator('.monaco-editor .lines-content .cdr')).toHaveCount(0);
});

test('reports invalid vJASS before replacing the editor with Lua', async ({ page }) => {
    await replaceEditorText(page, [
        'globals',
        'private integer i',
        'endglobals',
    ].join('\n'));

    await convertNow(page);
    await expect(page.getByRole('status')).toContainText("'private' globals are only valid inside a library or scope");
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).toContainText('private integer i');
    await expect(page.getByTestId('jass-editor')).toHaveAttribute('data-language', 'jass');
});

test('offers a clickable line link for conversion diagnostics', async ({ page }) => {
    await replaceEditorText(page, [
        'globals',
        'private integer i',
        'endglobals',
    ].join('\n'));

    await convertNow(page);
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
    await expect(page.getByText('vJass Source', { exact: true })).toBeVisible();
    await expect(page.getByText('Lua Output', { exact: true })).toBeVisible();
    const box = await page.getByTestId('jass-editor').boundingBox();

    expect(box).not.toBeNull();
    expect(box?.width).toBeGreaterThan(400);
    expect(box?.height).toBeGreaterThanOrEqual(400);
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).toBeVisible();
});

test('auto-indents vJASS braces and outdents the closing brace', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await editor(page).focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.type('library Probe {');
    await page.keyboard.press('Enter');
    await page.keyboard.type('call Foo()');
    await page.keyboard.press('Enter');
    await page.keyboard.type('}');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');

    const copiedSource = await page.evaluate(() => navigator.clipboard.readText());
    const normalizedSource = copiedSource.replace(/\r\n?/gu, '\n');
    expect(normalizedSource).toContain('library Probe {\n    call Foo()');
    expect(normalizedSource).toContain('\n}');
});

test('highlights Warcraft API names, Blizzard helpers, types, and globals distinctly', async ({ page }) => {
    await replaceEditorText(page, `function HighlightProbe takes unit whichUnit returns boolean
    call DebugS("probe")
    call FlushChildHashtable(InitHashtable(), 0)
    call InitBlizzard()
    local real bj_PI = 3.14159
    local boolean TRUE = true
    local boolean FALSE_VALUE = false
    local integer bj_NOT_A_REAL_GLOBAL = 1
    return true
endfunction`);
    const colorOf = async (token: string) => page.locator('.monaco-editor').first().evaluate((editor, target) => {
        const element = Array.from(editor.querySelectorAll('.view-line span')).find((candidate) => !candidate.querySelector('span') && candidate.textContent?.includes(target));
        return element ? getComputedStyle(element).color : 'missing';
    }, token);
    const weightOf = async (token: string) => page.locator('.monaco-editor').first().evaluate((editor, target) => {
        const element = Array.from(editor.querySelectorAll('.view-line span')).find((candidate) => !candidate.querySelector('span') && candidate.textContent?.includes(target));
        return element ? getComputedStyle(element).fontWeight : 'missing';
    }, token);

    await expect.poll(() => colorOf('unit')).toBe(await colorOf('boolean'));
    await expect.poll(() => colorOf('DebugS')).toBe('rgb(197, 134, 192)');
    await expect.poll(() => colorOf('FlushChildHashtable')).toBe('rgb(197, 134, 192)');
    await expect.poll(() => colorOf('InitBlizzard')).toBe('rgb(209, 105, 105)');
    await expect.poll(() => colorOf('bj_PI')).toBe('rgb(86, 156, 214)');
    await expect.poll(() => colorOf('TRUE')).toBe('rgb(86, 156, 214)');
    await expect.poll(() => colorOf('bj_NOT_A_REAL_GLOBAL')).toBe('rgb(212, 212, 212)');
    await expect.poll(() => colorOf('false')).toBe('rgb(86, 156, 214)');
    await expect.poll(() => weightOf('bj_PI')).not.toBe('700');
});

test('highlights Lua globals, common natives, and Blizzard functions', async ({ page }) => {
    await replaceEditorText(page, `function HighlightLua takes nothing returns nothing
    call FlushChildHashtable(InitHashtable(), 0)
    call rawset(_G, "key", true)
    call FourCC('hfoo')
    call InitBlizzard()
endfunction`);
    const colorOf = async (token: string) => page.locator('.monaco-editor').nth(1).evaluate((editor, target) => {
        const element = Array.from(editor.querySelectorAll('.view-line span'))
            .find((candidate) => !candidate.querySelector('span') && candidate.textContent?.includes(target));
        return element ? getComputedStyle(element).color : 'missing';
    }, token);
    await expect.poll(() => colorOf('FlushChildHashtable')).toBe('rgb(197, 134, 192)');
    await expect.poll(() => colorOf('InitBlizzard')).toBe('rgb(209, 105, 105)');
    await expect.poll(() => colorOf('FourCC')).toBe('rgb(86, 156, 214)');
    await expect.poll(() => colorOf('rawset')).toBe('rgb(86, 156, 214)');
});

test('keeps mobile toolbar actions visible, readable, and centers Settings', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const buttons = page.locator('.button-row .btn:visible');
    const buttonBoxes = await buttons.evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().toJSON()),
    );
    expect(new Set(buttonBoxes.map(({ y }) => Math.round(y))).size).toBe(1);
    expect(buttonBoxes.at(-1)?.right).toBeLessThanOrEqual(390);
    const configTrigger = page.getByRole('button', { name: 'Open editor options' });
    await expect(configTrigger).toBeVisible();
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add {zinc} wrapper' })).toBeVisible();
    const compactConvert = page.locator('.conversion-mode-action');
    await expect(compactConvert).toHaveAttribute('data-mode', 'automatic');
    await expect(compactConvert).toHaveText('Convert automatically');
    expect(await page.locator('.btn-zinc .action-icon').evaluate((element) =>
        getComputedStyle(element, '::after').content)).toBe('"{}"');
    for (const width of [390, 320]) {
        await page.setViewportSize({ width, height: 844 });
        const sizing = await compactConvert.evaluate((element) => ({
            clientWidth: element.clientWidth,
            scrollWidth: element.scrollWidth,
            right: element.getBoundingClientRect().right,
        }));
        expect(sizing.scrollWidth).toBeLessThanOrEqual(sizing.clientWidth + 1);
        expect(sizing.right).toBeLessThanOrEqual(width);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Add {zinc} wrapper' })).toBeVisible();
        await expect(configTrigger).toBeVisible();
    }
    await configTrigger.click();
    const settings = page.getByRole('dialog', { name: 'Editor options' });
    await expect(settings).toBeVisible();
    for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 450 }]) {
        await page.setViewportSize(viewport);
        const box = (await settings.boundingBox())!;
        expect(Math.abs(box.y + box.height / 2 - viewport.height / 2)).toBeLessThan(2);
        expect(box.y).toBeGreaterThanOrEqual(16);
        expect(box.x + box.width).toBeLessThan(viewport.width);
        await page.screenshot({ path: testInfo.outputPath('settings-' + viewport.width + '.png') });
    }
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Include Emmy annotations' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Include conversion watermark' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Export public APIs' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Preserve assignment alignment' })).toBeChecked();
    const emmy = page.getByRole('checkbox', { name: 'Include Emmy annotations' });
    const typeAnnotation = page.getByRole('checkbox', { name: 'Use @type one-liner instead of @param/@return' });
    const [emmyBox, typeBox] = await Promise.all([emmy.boundingBox(), typeAnnotation.boundingBox()]);
    expect(typeBox!.y).toBeGreaterThan(emmyBox!.y);
    expect(typeBox!.x).toBeGreaterThan(emmyBox!.x);
    const publicApiHelp = page.getByRole('button', { name: 'More information about Export public APIs' });
    await expect(publicApiHelp).toBeVisible();
    await publicApiHelp.dispatchEvent('click');
    await expect(page.getByRole('tooltip')).toContainText('scope-prefixed _G names');
    await publicApiHelp.dispatchEvent('click');
    const alignmentHelp = page.getByRole('button', { name: 'More information about Preserve assignment alignment' });
    await alignmentHelp.dispatchEvent('click');
    await expect(page.getByRole('tooltip')).toContainText('assignment operators');
    await expect(typeAnnotation).not.toBeChecked();
    await typeAnnotation.check();
    await emmy.uncheck();
    await expect(typeAnnotation).toBeDisabled();
    await expect(typeAnnotation).not.toBeChecked();
    await expect(typeAnnotation).toHaveCSS('border-color', 'rgb(102, 116, 140)');
    const deleteComments = page.getByRole('checkbox', { name: 'Delete comments' });
    await deleteComments.check();
    await expect(page.getByRole('checkbox', { name: 'Delete debug lines' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Delete native declarations' })).toBeVisible();
    await deleteComments.uncheck();
    await expect(page.getByRole('checkbox', { name: 'Comment-out debug lines' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Comment-out native declarations' })).toBeVisible();
    await expect(page.getByText('Convert on paste')).toHaveCount(0);
    await expect(page.getByText('Copy on convert')).toHaveCount(0);
    await page.getByRole('combobox', { name: 'Spacing:' }).selectOption('8');
    await expect(page.getByRole('combobox', { name: 'Spacing:' })).toHaveValue('8');
    await expect(page.getByRole('button', { name: 'Open conversion mode menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(settings).toBeHidden();
    await expect(configTrigger).toBeFocused();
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
    expect(footerBox?.width).toBeLessThanOrEqual(320);
    expect(await footer.locator('.tab-buttons').evaluate((element) => element.scrollWidth))
        .toBeGreaterThan(await footer.locator('.tab-buttons').evaluate((element) => element.clientWidth));
    await expect(tabButtons.last()).toBeVisible();
    await expect(page.getByRole('tab', { name: 'How to use' })).toHaveAttribute('aria-selected', 'true');
    await page.getByRole('tab', { name: 'FAQs' }).click();
    await expect(page.getByRole('tab', { name: 'FAQs' })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('What does vJass2Lua convert?');
    const focusedTabStyles = await page.getByRole('tab', { name: 'FAQs' }).evaluate((element) => {
        const styles = getComputedStyle(element);
        return { outline: styles.outlineStyle, border: styles.borderBottomColor };
    });
    expect(focusedTabStyles.outline).toBe('none');
    expect(focusedTabStyles.border).toMatch(/105, 214, 187/);
});

test('shares the desktop viewport between the editor and tab panel', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    const header = await page.locator('.app-header').boundingBox();
    const title = await page.getByRole('heading', { name: 'vJass2Lua' }).boundingBox();
    const toolbar = await page.getByRole('toolbar', { name: 'Source actions' }).boundingBox();
    const editorBox = await page.getByTestId('jass-editor').boundingBox();
    const luaBox = await page.getByTestId('lua-editor').boundingBox();
    const panel = page.getByRole('tabpanel');
    const panelBox = await panel.boundingBox();

    expect(header?.height).toBeLessThan(120);
    expect(toolbar?.x).toBeGreaterThan((title?.x ?? 0) + (title?.width ?? 0));
    expect(editorBox?.height).toBeGreaterThan(500);
    expect(editorBox?.x).toBeLessThan(luaBox?.x ?? 0);
    expect(editorBox?.width).toBeCloseTo(luaBox?.width ?? 0, -1);
    expect(panelBox?.height).toBeGreaterThan(180);
    expect((panelBox?.y ?? 0) + (panelBox?.height ?? 0)).toBeLessThanOrEqual(1080);

    await page.getByRole('tab', { name: 'FAQs' }).click();
    await expect(panel).toHaveCSS('overflow-y', 'auto');
    expect((await panel.boundingBox())?.height).toBeCloseTo(panelBox?.height ?? 0, 0);

    await page.setViewportSize({ width: 1280, height: 600 });
    expect((await page.getByTestId('jass-editor').boundingBox())?.height).toBeGreaterThanOrEqual(400);

    await page.setViewportSize({ width: 932, height: 610 });
    const monaco = page.getByTestId('jass-editor').locator('.monaco-editor');
    await expect.poll(async () => (await monaco.boundingBox())?.height).toBeGreaterThanOrEqual(400);
    await replaceEditorText(page, source);
    await expect(monaco.locator('.view-lines')).toContainText('function Foo');
    const lines = await monaco.locator('.view-lines').boundingBox();
    expect(lines?.y).toBeLessThan(610);
});

test('stacks the editors on mobile while keeping toolbar actions visible', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const sourceBox = await page.getByTestId('jass-editor').boundingBox();
    const luaBox = await page.getByTestId('lua-editor').boundingBox();
    expect(luaBox?.y).toBeGreaterThan(sourceBox?.y ?? 0);
    await expect(page.getByRole('button', { name: 'Open editor options' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add {zinc} wrapper' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Share', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open conversion mode menu' })).toBeVisible();
});

test('provides a default How to use guide', async ({ page }) => {
    await expect(page.getByText('Transcompile vJASS and Zinc into Warcraft III Lua.', { exact: true })).toBeVisible();
    const guideTab = page.getByRole('tab', { name: 'How to use' });
    await expect(guideTab).toHaveAttribute('aria-selected', 'true');
    await expect(guideTab).toBeVisible();
    const guide = page.getByRole('tabpanel');
    await expect(guide.getByRole('heading', { name: 'Convert vJASS and Zinc into Lua' })).toBeVisible();
    await expect(guide).toContainText(/syntax highlighting/i);
    await expect(guide).toContainText('Lua translation as you work');
    await expect(guide).toContainText('Required libraries must be open in a source tab');
    await expect(guide.locator('img')).toHaveCount(3);
    for (const image of await guide.locator('img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
});

test('formats Examples as cards across desktop and phone layouts', async ({ page }) => {
    const examplesTab = page.getByRole('tab', { name: 'Examples' });
    await examplesTab.click();
    await expect(page.locator('.example-card')).toHaveCount(4);
    await expect(page.locator('.example-card').filter({ hasText: 'Custom Projectiles' }))
        .toContainText('requires Vector, demonstrating how dependencies join the same conversion');
    await expect(page.locator('.example-card').filter({ hasText: 'Table' }))
        .toContainText('long-standing staple in vJASS maps');
    await expect(page.locator('.example-card').filter({ hasText: 'Damage Engine' }))
        .toContainText('best-known systems');
    await expect(page.getByRole('link', { name: 'HiveWorkshop resource' })).toHaveCount(3);
    await expect(page.getByRole('link', { name: 'HiveWorkshop resource' }).nth(2))
        .toHaveAttribute('href', 'https://www.hiveworkshop.com/threads/system-custom-projectiles.162121/');
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        const bounds = await page.locator('.examples-panel').boundingBox();
        expect(bounds?.width).toBeLessThanOrEqual(viewport.width);
        await expect(page.locator('.example-card').last().getByRole('button', { name: 'Open Custom Projectiles example' })).toBeVisible();
    }
});

test('opens the first FAQ by default on phones but keeps desktop FAQs visually even', async ({ page }) => {
    await page.getByRole('tab', { name: 'FAQs' }).click();
    const firstQuestion = page.locator('.faq-card').first();
    await expect(firstQuestion).toHaveJSProperty('open', false);

    await page.setViewportSize({ width: 390, height: 844 });
    await expect.poll(() => firstQuestion.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(true);

    await page.setViewportSize({ width: 1280, height: 720 });
    await expect.poll(() => firstQuestion.evaluate((element) => (element as HTMLDetailsElement).open)).toBe(false);
    await firstQuestion.locator('summary').click();
    await expect(firstQuestion).toHaveJSProperty('open', true);
});

test('keeps Optional focused on compatibility support without obsolete workarounds', async ({ page }) => {
    await page.getByRole('tab', { name: 'Optional' }).click();
    const panel = page.getByRole('tabpanel');
    await expect(panel).toContainText('Global Variable Remapper');
    await expect(panel).not.toContainText('metatable');
});

test('wraps editable source in Zinc directives', async ({ page }) => {
    await replaceEditorText(page, source);
    await page.getByRole('button', { name: 'Add {zinc} wrapper' }).click();
    await expect(page.getByTestId('jass-editor').locator('.view-lines')).toContainText('//! zinc');
});
