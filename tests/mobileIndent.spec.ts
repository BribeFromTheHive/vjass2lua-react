import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('mobile emulation indents a JASS function and outdents endfunction', async ({ page }) => {
    await page.goto('/');
    const input = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    await expect(input).toHaveClass(/mobile-native-editor/u);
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

test('mobile editor keeps a native selectable textarea over Monaco syntax coloring', async ({ page }) => {
    await page.goto('/');
    const input = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    await expect(input).toHaveClass(/mobile-native-editor/u);
    await input.fill('function foo takes nothing returns nothing\nendfunction');
    await expect(page.getByTestId('jass-editor').locator('.monaco-editor .view-lines')).toBeVisible();

    const textPoint = await input.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        const style = getComputedStyle(textarea);
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d')!;
        context.font = `${style.fontSize} ${style.fontFamily}`;
        const prefixWidth = context.measureText('function ').width;
        const wordWidth = context.measureText('foo').width;
        return {
            x: Number.parseFloat(style.paddingLeft) + prefixWidth + wordWidth / 2,
            y: Number.parseFloat(style.paddingTop) + Number.parseFloat(style.lineHeight) / 2,
        };
    });
    const bounds = await input.boundingBox();
    if (!bounds) throw new Error('Mobile source editor is not visible.');
    await page.touchscreen.tap(bounds.x + textPoint.x, bounds.y + textPoint.y);
    await page.waitForTimeout(120);
    await page.touchscreen.tap(bounds.x + textPoint.x, bounds.y + textPoint.y);
    await expect.poll(() => input.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        return textarea.value.slice(textarea.selectionStart, textarea.selectionEnd);
    })).toBe('foo');

    await page.touchscreen.tap(bounds.x + textPoint.x, bounds.y + textPoint.y);
    await expect.poll(() => input.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        return textarea.value.slice(textarea.selectionStart, textarea.selectionEnd).trimEnd();
    })).toBe('function foo takes nothing returns nothing');

    await page.waitForTimeout(800);
    const output = page.getByTestId('lua-editor').locator('textarea.mobile-native-editor');
    await expect(output).toHaveJSProperty('readOnly', true);
    await output.evaluate((element) => (element as HTMLTextAreaElement).select());
    await expect.poll(() => output.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        return textarea.selectionEnd - textarea.selectionStart;
    })).toBeGreaterThan(0);
});

test('touch editors retain stacked and side-by-side layouts with semantic scroll sync', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    const sourceText = [
        'function LongMobileExample takes nothing returns nothing',
        ...Array.from({ length: 60 }, (_, index) => `    call BJDebugMsg("row ${index}")`),
        'endfunction',
    ].join('\n');
    await source.fill(sourceText);
    await expect(page.getByTestId('lua-editor').locator('textarea.mobile-native-editor')).toBeVisible({ timeout: 5000 });
    const output = page.getByTestId('lua-editor').locator('textarea.mobile-native-editor');

    const portraitSource = await page.getByTestId('jass-editor').boundingBox();
    const portraitOutput = await page.getByTestId('lua-editor').boundingBox();
    if (!portraitSource || !portraitOutput) throw new Error('Portrait editor panes are not visible.');
    expect(portraitOutput.y).toBeGreaterThan(portraitSource.y);

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(source).toBeVisible();
    await expect(output).toBeVisible();
    const landscapeSource = await page.getByTestId('jass-editor').boundingBox();
    const landscapeOutput = await page.getByTestId('lua-editor').boundingBox();
    if (!landscapeSource || !landscapeOutput) throw new Error('Landscape editor panes are not visible.');
    expect(landscapeOutput.x).toBeGreaterThan(landscapeSource.x);

    await source.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        textarea.scrollTop = textarea.scrollHeight;
        textarea.dispatchEvent(new Event('scroll'));
    });
    await expect.poll(() => output.evaluate((element) => (element as HTMLTextAreaElement).scrollTop)).toBeGreaterThan(0);
});

test('semantic expansion ranges stay visible in stacked and side-by-side editor layouts', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    await source.fill([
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
    await expect(luaMarker).toHaveCSS('pointer-events', 'none');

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
});

test('library setup expansion and omitted globals delimiter get distinct semantic cues', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    await source.fill([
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
    expect(sourceHeights).toContain(19);
    expect(luaHeight).toBeGreaterThan(19);
    expect(await sourceMarkers.evaluateAll((elements) => elements.every((element) => getComputedStyle(element).pointerEvents === 'none'))).toBe(true);
    await expect(luaMarker).toHaveCSS('pointer-events', 'none');
});

test('mobile horizontal scrolling remains at the requested offset while typing', async ({ page }) => {
    await page.goto('/');
    const source = page.getByTestId('jass-editor').locator('textarea.mobile-native-editor');
    await source.fill(`function foo takes nothing returns nothing ${'x'.repeat(160)}`);
    await source.focus();
    await source.evaluate((element) => {
        const textarea = element as HTMLTextAreaElement;
        textarea.scrollLeft = textarea.scrollWidth;
        textarea.dispatchEvent(new Event('scroll'));
    });
    await expect.poll(() => source.evaluate((element) => (element as HTMLTextAreaElement).scrollLeft)).toBeGreaterThan(0);
    await page.waitForTimeout(100);
    expect(await source.evaluate((element) => (element as HTMLTextAreaElement).scrollLeft)).toBeGreaterThan(0);
});
