import { expect, test, type Page, type Locator } from '@playwright/test';

const inputFor = (editor: Locator) => editor.locator('.monaco-editor textarea.inputarea');
const replaceEditorText = async (page: Page, input: Locator, text: string) => {
    await input.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText(text);
};

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('mobile emulation indents a JASS function and outdents endfunction', async ({ page }) => {
    await page.goto('/');
    const input = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await expect(page.getByTestId('jass-editor').locator('textarea.mobile-native-editor')).toHaveCount(0);
    await input.focus();
    await page.keyboard.type('function foo takes nothing returns nothing');
    await page.keyboard.press('Enter');
    await page.keyboard.type('call DoNothing()');
    await page.keyboard.press('Enter');
    await page.keyboard.type('endfunction');
    await page.waitForTimeout(300);

    const lineFor = (text: string) => page.getByTestId('jass-editor').locator('.view-line').filter({ hasText: text }).last();
    const xFor = (text: string) => lineFor(text).evaluate((line) => {
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            const index = node.textContent?.search(/\S/u) ?? -1;
            if (index < 0) continue;
            const range = document.createRange();
            range.setStart(node, index);
            range.setEnd(node, index + 1);
            return range.getBoundingClientRect().left;
        }
        return NaN;
    });
    expect(await xFor('call DoNothing')).toBeGreaterThan(await xFor('endfunction'));
    await expect(page.getByTestId('jass-editor').locator('.monaco-editor .view-lines')).toBeVisible();
});

test('mobile Monaco input renders syntax without a native overlay', async ({ page }) => {
    await page.goto('/');
    const editor = page.getByTestId('jass-editor');
    const input = inputFor(editor);
    await expect(editor.locator('textarea.mobile-native-editor')).toHaveCount(0);
    await input.focus();
    await page.keyboard.type('function foo takes nothing returns nothing');
    await expect(editor.locator('.view-lines')).toContainText('function foo takes nothing returns nothing');
    await expect(editor.locator('.view-line span')).not.toHaveCount(0);
});

test('touch editors retain stacked and side-by-side layouts with semantic scroll sync', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    const sourceText = [
        'function LongMobileExample takes nothing returns nothing',
        ...Array.from({ length: 60 }, (_, index) => `    call BJDebugMsg("row ${index}")`),
        'endfunction',
    ].join('\n');
    await replaceEditorText(page, source, sourceText);
    await expect(page.getByTestId('lua-editor').locator('.monaco-editor .view-lines')).toBeVisible({ timeout: 5000 });
    const output = page.getByTestId('lua-editor');

    const portraitSource = await page.getByTestId('jass-editor').boundingBox();
    const portraitOutput = await page.getByTestId('lua-editor').boundingBox();
    if (!portraitSource || !portraitOutput) throw new Error('Portrait editor panes are not visible.');
    expect(portraitOutput.y).toBeGreaterThan(portraitSource.y);

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(source).toBeVisible();
    await expect(output.locator('.monaco-editor .view-lines')).toBeVisible();
    const landscapeSource = await page.getByTestId('jass-editor').boundingBox();
    const landscapeOutput = await page.getByTestId('lua-editor').boundingBox();
    if (!landscapeSource || !landscapeOutput) throw new Error('Landscape editor panes are not visible.');
    expect(landscapeOutput.x).toBeGreaterThan(landscapeSource.x);

    await source.focus();
    await page.keyboard.press('Control+End');
    await expect.poll(() => output.locator('.monaco-editor .scrollbar.vertical .slider').evaluate((element) => Number.parseFloat((element as HTMLElement).style.top ?? '0'))).toBeGreaterThan(0);
});

test('semantic expansion ranges stay visible in stacked and side-by-side editor layouts', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await replaceEditorText(page, source, [
        'function Expanded takes integer count returns nothing',
        '    call DoNothing()',
        'endfunction',
        'function Plain takes nothing returns nothing',
        'endfunction',
    ].join('\n'));
    await expect.poll(() => page.getByTestId('semantic-mapping-jass').locator('.semantic-mapping-range').count()).toBe(1);
    await expect.poll(() => page.getByTestId('semantic-mapping-lua').locator('.semantic-mapping-range').count()).toBe(1);
    const sourceMarker = page.getByTestId('semantic-mapping-jass').locator('.semantic-mapping-range');
    const luaMarker = page.getByTestId('semantic-mapping-lua').locator('.semantic-mapping-range');
    await expect(sourceMarker).toHaveCSS('pointer-events', 'none');
    await expect(sourceMarker).toHaveCSS('right', '0px');
    await expect(sourceMarker).toHaveCSS('width', '3px');
    await expect(sourceMarker).toHaveCSS('border-radius', '0px');
    await expect(sourceMarker).toHaveCSS('background-color', 'rgb(182, 109, 114)');
    await expect(luaMarker).toHaveCSS('pointer-events', 'none');
    await expect(luaMarker).toHaveCSS('left', '0px');
    await expect(luaMarker).toHaveCSS('width', '3px');
    await expect(luaMarker).toHaveCSS('border-radius', '0px');
    await expect(luaMarker).toHaveCSS('background-color', 'rgb(99, 155, 121)');

    const portraitOutput = await page.getByTestId('lua-editor').boundingBox();
    const portraitSource = await page.getByTestId('jass-editor').boundingBox();
    if (!portraitSource || !portraitOutput) throw new Error('Portrait editor panes are not visible.');
    expect(portraitOutput.y).toBeGreaterThan(portraitSource.y);

    await page.setViewportSize({ width: 844, height: 390 });
    const landscapeOutput = await page.getByTestId('lua-editor').boundingBox();
    const landscapeSource = await page.getByTestId('jass-editor').boundingBox();
    if (!landscapeSource || !landscapeOutput) throw new Error('Landscape editor panes are not visible.');
    expect(landscapeOutput.x).toBeGreaterThan(landscapeSource.x);
    await expect(sourceMarker).toBeVisible();
    await expect(luaMarker).toBeVisible();
    const connector = page.locator('.semantic-mapping-connectors .semantic-mapping-connector');
    await expect.poll(() => connector.count()).toBe(1);
    await expect(connector).toHaveCSS('fill-opacity', '0.2');
    await expect(connector).toHaveCSS('stroke', 'none');
    expect(await connector.getAttribute('d')).toContain(' C ');
});

test('library setup expansion and omitted globals delimiter get distinct semantic cues', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await replaceEditorText(page, source, [
        'library Demo requires optional Other',
        'globals',
        '    private constant boolean FLAG = true',
        'endglobals',
        'endlibrary',
    ].join('\n'));
    await expect.poll(() => page.getByTestId('semantic-mapping-jass').locator('.semantic-mapping-range').count()).toBe(2);
    await expect.poll(() => page.getByTestId('semantic-mapping-lua').locator('.semantic-mapping-range').count()).toBe(1);

    const sourceMarkers = page.getByTestId('semantic-mapping-jass').locator('.semantic-mapping-range');
    const luaMarker = page.getByTestId('semantic-mapping-lua').locator('.semantic-mapping-range');
    const sourceHeights = await sourceMarkers.evaluateAll((elements) => elements.map((element) => Number.parseFloat((element as HTMLElement).style.height)));
    const luaHeight = Number.parseFloat(await luaMarker.evaluate((element) => (element as HTMLElement).style.height));
    expect(sourceHeights.every((height) => height > 0)).toBe(true);
    expect(luaHeight).toBeGreaterThan(Math.min(...sourceHeights));
    expect(await sourceMarkers.evaluateAll((elements) => elements.every((element) => getComputedStyle(element).pointerEvents === 'none'))).toBe(true);
    await expect(luaMarker).toHaveCSS('pointer-events', 'none');
});

test('mobile horizontal scrolling follows typing and remains manually scrollable', async ({ page }) => {
    await page.goto('/');
    const editor = page.getByTestId('jass-editor');
    const input = inputFor(editor);
    await input.focus();
    await page.keyboard.type(`function foo takes nothing returns nothing ${'x'.repeat(160)}`);
    const scrollbar = editor.locator('.monaco-editor .scrollbar.horizontal:not(.invisible) .slider');
    await expect.poll(() => scrollbar.evaluate((element) => Number.parseFloat((element as HTMLElement).style.left ?? '0'))).toBeGreaterThan(0);
    const before = await scrollbar.evaluate((element) => (element as HTMLElement).style.left);
    const sliderBounds = await scrollbar.boundingBox();
    if (!sliderBounds) throw new Error('Monaco horizontal scrollbar is not visible.');
    await page.mouse.move(sliderBounds.x + sliderBounds.width / 2, sliderBounds.y + sliderBounds.height / 2);
    await page.mouse.down();
    await page.mouse.move(sliderBounds.x + sliderBounds.width / 2 - 35, sliderBounds.y + sliderBounds.height / 2);
    await page.mouse.up();
    await expect.poll(() => scrollbar.evaluate((element) => (element as HTMLElement).style.left)).not.toBe(before);
    const manuallyScrolled = await scrollbar.evaluate((element) => (element as HTMLElement).style.left);
    await page.waitForTimeout(100);
    expect(await scrollbar.evaluate((element) => (element as HTMLElement).style.left)).toBe(manuallyScrolled);
    await page.keyboard.type('y');
    await expect.poll(() => scrollbar.evaluate((element) => Number.parseFloat((element as HTMLElement).style.left ?? '0'))).toBeGreaterThan(0);
});

test('mobile vertical scrollbar thumb can be dragged through the document smoothly', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto('/');
    const editor = page.getByTestId('jass-editor');
    await replaceEditorText(page, inputFor(editor), [
        'function LongMobileExample takes nothing returns nothing',
        ...Array.from({ length: 100 }, (_, index) => `    call BJDebugMsg("row ${index}")`),
        'endfunction',
    ].join('\n'));
    await page.keyboard.press('Control+Home');
    const monaco = editor.locator('.monaco-editor');
    const slider = monaco.locator('.scrollbar.vertical .slider');
    const scrollbar = monaco.locator('.scrollbar.vertical');
    await expect(monaco.locator('.view-line').filter({ hasText: 'row 99' })).toHaveCount(0);
    const trackBounds = await scrollbar.boundingBox();
    const thumbBounds = await slider.boundingBox();
    if (!trackBounds || !thumbBounds) throw new Error('Monaco vertical scrollbar is not visible.');
    const cdp = await page.context().newCDPSession(page);
    const x = thumbBounds.x + thumbBounds.width / 2;
    let y = thumbBounds.y + thumbBounds.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
    const positions: number[] = [];
    for (const fraction of [0.2, 0.35, 0.5]) {
        y = trackBounds.y + trackBounds.height * fraction;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y, id: 1 }] });
        await page.waitForTimeout(80);
        positions.push(Number.parseFloat(await slider.evaluate((element) => (element as HTMLElement).style.top)));
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    expect(positions[0]).toBeGreaterThan(0);
    expect(positions[0]).toBeLessThan(positions[2]);
    expect(positions[2]).toBeLessThan(trackBounds.height * 0.75);
});

test('removed Zinc directives receive source-only gutter indicators', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await replaceEditorText(page, source, ['//! zinc', 'library Demo {', '}', '//! endzinc'].join('\n'));
    const directives = page.getByTestId('semantic-mapping-jass').locator('[data-range-id^="directive-"]');
    await expect(directives).toHaveCount(2);
    const ids = await directives.evaluateAll((elements) => elements.map((element) => (element as HTMLElement).dataset.rangeId));
    for (const id of ids) await expect(page.getByTestId('semantic-mapping-lua').locator(`[data-range-id="${id}"]`)).toHaveCount(0);
});

test('retrofade struct and method indicators start on their semantic anchors', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await replaceEditorText(page, source, [
        '//! zinc',
        'library Demo {',
        '    public struct retrofade [] {',
        '',
        '        private static method handler()-> boolean {',
        '            if (!want && paused) {',
        '                return false;',
        '            }',
        '            return true;',
        '        }',
        '    }',
        '}',
        '//! endzinc',
    ].join('\n'));
    const sourceStructMarker = page.getByTestId('semantic-mapping-jass').locator('[data-range-id^="struct-retrofade"]');
    const luaStructMarker = page.getByTestId('semantic-mapping-lua').locator('[data-range-id^="struct-retrofade"]');
    const sourceMethodMarker = page.getByTestId('semantic-mapping-jass').locator('[data-range-id^="method-handler"]');
    const luaMethodMarker = page.getByTestId('semantic-mapping-lua').locator('[data-range-id^="method-handler"]');
    await expect(sourceStructMarker).toHaveCount(1);
    await expect(sourceMethodMarker).toHaveCount(1);
    await expect(luaStructMarker).toHaveCount(1);
    await expect(luaMethodMarker).toHaveCount(1);
    const sourceStructLine = page.getByTestId('jass-editor').locator('.view-line').filter({ hasText: 'public struct retrofade' }).first();
    const luaStructLine = page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: 'retrofade = Struct()' }).first();
    const sourceMethodLine = page.getByTestId('jass-editor').locator('.view-line').filter({ hasText: 'private static method handler' }).first();
    const luaMethodAnnotationLine = page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: '---@return boolean' }).first();
    const luaMethodLine = page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: 'function retrofade.handler' }).first();
    const [sourceStructBox, sourceStructMark, luaStructBox, luaStructMark, sourceMethodBox, sourceMethodMark, luaMethodAnnotationBox, luaMethodBox, luaMethodMark] = await Promise.all([
        sourceStructLine.boundingBox(), sourceStructMarker.boundingBox(), luaStructLine.boundingBox(), luaStructMarker.boundingBox(),
        sourceMethodLine.boundingBox(), sourceMethodMarker.boundingBox(), luaMethodAnnotationLine.boundingBox(), luaMethodLine.boundingBox(), luaMethodMarker.boundingBox(),
    ]);
    if (![sourceStructBox, sourceStructMark, luaStructBox, luaStructMark, sourceMethodBox, sourceMethodMark, luaMethodAnnotationBox, luaMethodBox, luaMethodMark].every(Boolean)) {
        throw new Error('Retrofade semantic anchors are not visible.');
    }
    expect(Math.abs(sourceStructMark!.y - sourceStructBox!.y)).toBeLessThan(3);
    expect(Math.abs(luaStructMark!.y - luaStructBox!.y)).toBeLessThan(3);
    expect(Math.abs(sourceMethodMark!.y - sourceMethodBox!.y)).toBeLessThan(3);
    expect(Math.abs(luaMethodMark!.y - luaMethodAnnotationBox!.y)).toBeLessThan(3);
    expect(sourceMethodMark!.height).toBeGreaterThan(sourceMethodBox!.height * 3);
    expect(luaMethodMark!.height).toBeGreaterThan(luaMethodBox!.height * 3);
    await expect(sourceMethodMarker).toHaveCSS('background-color', 'rgb(182, 109, 114)');
    await expect(luaMethodMarker).toHaveCSS('left', '0px');
    await expect(luaMethodMarker).toHaveCSS('width', '3px');
});
