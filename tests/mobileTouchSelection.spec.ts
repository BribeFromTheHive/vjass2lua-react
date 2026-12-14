import { expect, test, type Locator, type Page } from '@playwright/test';

async function enterSource(page: Page) {
    await page.goto('/');
    const pane = page.getByTestId('jass-editor');
    const input = pane.locator('.monaco-editor textarea.inputarea');
    const sourceLines = pane.locator('.view-lines');
    await expect(sourceLines).toBeVisible();
    await input.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.keyboard.type('function foo takes nothing returns nothing');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    await page.keyboard.type('call DoNothing()');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Enter');
    await page.keyboard.type('endfunction');
    await expect(sourceLines).toContainText('function foo takes nothing returns nothing');
    await expect(sourceLines).toContainText('call DoNothing()');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function foo', { timeout: 30_000 });
    return pane;
}

async function tapAt(page: Page, x: number, y: number) {
    await page.touchscreen.tap(x, y);
}

async function dispatchLongPress(page: Page, point: { x: number; y: number }) {
    await page.evaluate(({ x, y }) => {
        const target = document.elementFromPoint(x, y);
        if (!target) throw new Error('Touch point did not hit editor text.');
        const touch = { identifier: 1, target, clientX: x, clientY: y, screenX: x, screenY: y };
        const event = new Event('touchstart', { bubbles: true, cancelable: true });
        Object.defineProperties(event, { touches: { value: [touch] }, targetTouches: { value: [touch] }, changedTouches: { value: [touch] } });
        target.dispatchEvent(event);
    }, point);
}

async function wordPoint(pane: Locator, lineText: string, word: string, edge: 'start' | 'center' | 'end' = 'center') {
    const line = pane.locator('.view-line').filter({ hasText: lineText }).first();
    await line.scrollIntoViewIfNeeded();
    return line.evaluate((line, { targetWord, edge }) => {
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            const offset = node.textContent?.indexOf(targetWord) ?? -1;
            if (offset < 0) continue;
            const range = document.createRange();
            range.setStart(node, offset);
            range.setEnd(node, offset + targetWord.length);
            const rect = range.getBoundingClientRect();
            return { x: edge === 'start' ? rect.left + 1 : edge === 'end' ? rect.right - 1 : rect.left + rect.width / 2,
                y: rect.top + rect.height / 2 };
        }
        throw new Error(`Could not find ${targetWord} in rendered source line.`);
    }, { targetWord: word, edge });
}

async function randomEditorPoint(pane: Locator, textOnly = false) {
    return pane.evaluate((shell, requireTextSurface) => {
        const editor = shell.querySelector<HTMLElement>('.monaco-editor');
        const bounds = editor?.getBoundingClientRect();
        if (!editor || !bounds || !bounds.width || !bounds.height) throw new Error('Monaco editor has no tappable area.');
        for (let attempt = 0; attempt < 100; attempt++) {
            const x = bounds.left + 4 + Math.random() * Math.max(1, bounds.width - 8);
            const y = bounds.top + 4 + Math.random() * Math.max(1, bounds.height - 8);
            const target = document.elementFromPoint(x, y);
            if (target?.closest('.monaco-editor') === editor &&
                (!requireTextSurface || Boolean(target.closest('.view-lines, .selected-text'))) &&
                !target.closest('.minimap, .scrollbar, .margin, .decorationsOverviewRuler, .suggest-widget, .monaco-editor-hover, .monaco-editor-overlaymessage')) {
                return { x, y };
            }
        }
        throw new Error('Could not find a random editable point inside the Monaco surface.');
    }, textOnly);
}

async function dragHandle(page: Page, edge: 'start' | 'end', destination: { x: number; y: number }) {
    const handle = page.getByTestId(`touch-selection-handle-${edge}`);
    const bounds = await handle.boundingBox();
    if (!bounds) throw new Error(`${edge} selection handle was not rendered.`);
    await page.evaluate(({ edge, startX, startY, endX, endY }) => {
        const element = document.querySelector<HTMLElement>(`[data-testid="touch-selection-handle-${edge}"]`);
        if (!element) throw new Error(`Missing ${edge} selection handle.`);
        const dispatch = (target: EventTarget, type: string, x: number, y: number) => target.dispatchEvent(new PointerEvent(type, {
            bubbles: true, cancelable: true, pointerId: 31, pointerType: 'touch', isPrimary: true,
            clientX: x, clientY: y, buttons: type === 'pointerup' ? 0 : 1,
        }));
        dispatch(element, 'pointerdown', startX, startY);
        dispatch(element, 'pointermove', endX, endY);
        dispatch(element, 'pointerup', endX, endY);
    }, { edge, startX: bounds.x + bounds.width / 2, startY: bounds.y + bounds.height / 2, endX: destination.x, endY: destination.y });
}

test.describe('mobile touch selection', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    test('tapping an empty editor surface opens the keyboard and accepts first input', async ({ page }) => {
        await page.goto('/');
        const pane = page.getByTestId('jass-editor');
        const editor = pane.locator('.monaco-editor');
        const input = editor.locator('textarea.inputarea');
        await expect(editor.locator('.view-lines')).toBeVisible();
        await expect(editor.locator('.view-lines')).not.toContainText('function');
        await input.evaluate((element) => element.blur());

        for (const character of ['a', 'b', 'c', 'd']) {
            const point = await randomEditorPoint(pane);
            await input.evaluate((element) => element.blur());
            await tapAt(page, point.x, point.y);
            await expect.poll(() => input.evaluate((element) => document.activeElement === element)).toBe(true);
            await page.keyboard.type(character);
            await expect(editor.locator('.view-lines')).toContainText(character);
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await expect(editor.locator('.view-lines')).not.toContainText(/[a-d]/iu);
        }
    });

    test('tapping editable source focuses Monaco input and accepts keyboard input', async ({ page }) => {
        const pane = await enterSource(page);
        const input = pane.locator('.monaco-editor textarea.inputarea');
        await input.evaluate((element) => element.blur());
        const point = await wordPoint(pane, 'call DoNothing()', 'DoNothing');
        await tapAt(page, point.x, point.y);

        await expect.poll(() => input.evaluate((element) => document.activeElement === element)).toBe(true);
        await page.keyboard.press('End');
        await page.keyboard.type(' // mobile keyboard input');
        await expect(pane.locator('.view-lines')).toContainText('call DoNothing() // mobile keyboard input');
    });

    test('double tap selects a word and shows draggable selection handles', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(80);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        await expect(page.getByTestId('touch-selection-handle-end')).toBeVisible();
        const start = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const end = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!start || !end) throw new Error('Selection handles did not have screen positions.');
        expect(Math.abs(end.x - start.x)).toBeGreaterThan(10);
        expect(Math.abs(end.x - start.x)).toBeLessThan(70);

        const nextWord = await wordPoint(pane, 'function foo takes nothing returns nothing', 'returns');
        await dragHandle(page, 'end', nextWord);
        const draggedEnd = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!draggedEnd) throw new Error('Dragged selection handle was not rendered.');
        expect(Math.abs(draggedEnd.x + draggedEnd.width / 2 - nextWord.x)).toBeLessThan(90);
        expect(draggedEnd.x).toBeGreaterThan(end.x + 20);

        const fooEnd = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo', 'end');
        await dragHandle(page, 'end', fooEnd);
        const reducedEnd = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!reducedEnd) throw new Error('Reduced selection end handle was not rendered.');
        expect(Math.abs(reducedEnd.x + reducedEnd.width / 2 - fooEnd.x)).toBeLessThan(90);

        const functionStart = await wordPoint(pane, 'function foo takes nothing returns nothing', 'function', 'start');
        await dragHandle(page, 'start', functionStart);
        const expandedStart = await page.getByTestId('touch-selection-handle-start').boundingBox();
        if (!expandedStart) throw new Error('Expanded selection start handle was not rendered.');
        expect(expandedStart.x).toBeLessThan(reducedEnd.x - 20);
        const fooStart = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo', 'start');
        await dragHandle(page, 'start', fooStart);
        const reducedStart = await page.getByTestId('touch-selection-handle-start').boundingBox();
        if (!reducedStart) throw new Error('Reduced selection start handle was not rendered.');
        expect(reducedStart.x).toBeGreaterThan(expandedStart.x + 20);
    });

    test('selection handles stay aligned after scrolling and selecting text outside Monaco', async ({ page }, testInfo) => {
        test.skip(testInfo.project.name === 'chromium', 'This selection-handle regression runs in the dedicated touch/mobile projects.');

        const pane = await enterSource(page);
        const source = 'function foo takes nothing returns nothing';
        const point = await wordPoint(pane, source, 'foo');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();

        await page.evaluate(() => window.scrollBy(0, 180));
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
        await page.evaluate(() => {
            const heading = document.querySelector('.app-header h1');
            const text = heading?.firstChild;
            if (!text || text.nodeType !== Node.TEXT_NODE) throw new Error('Could not find selectable text outside Monaco.');
            const range = document.createRange();
            range.setStart(text, 0);
            range.setEnd(text, Math.min(5, text.textContent?.length ?? 0));
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
        });
        await page.evaluate(() => {
            // Model scroll notification arriving just before the mobile viewport's final layout shift.
            window.dispatchEvent(new Event('scroll'));
            const pane = document.querySelector<HTMLElement>('[data-testid="jass-editor"]');
            if (!pane) throw new Error('Could not find the source editor pane.');
            pane.style.transform = 'translateY(24px)';
        });

        const startHandle = page.getByTestId('touch-selection-handle-start');
        const endHandle = page.getByTestId('touch-selection-handle-end');
        await expect(startHandle).toBeVisible();
        await expect(endHandle).toBeVisible();

        const wordBounds = await pane.locator('.view-line').filter({ hasText: source }).first().evaluate((line) => {
            const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
            while (walker.nextNode()) {
                const node = walker.currentNode as Text;
                const offset = node.textContent?.indexOf('foo') ?? -1;
                if (offset < 0) continue;
                const range = document.createRange();
                range.setStart(node, offset);
                range.setEnd(node, offset + 3);
                const rect = range.getBoundingClientRect();
                return { left: rect.left, right: rect.right, bottom: rect.bottom };
            }
            throw new Error('Could not measure selected word.');
        });
        const [startBounds, endBounds] = await Promise.all([startHandle.boundingBox(), endHandle.boundingBox()]);
        if (!startBounds || !endBounds) throw new Error('Selection handles did not have screen positions.');
        expect(Math.abs(startBounds.x + startBounds.width / 2 - wordBounds.left)).toBeLessThan(8);
        expect(Math.abs(endBounds.x + endBounds.width / 2 - wordBounds.right)).toBeLessThan(8);
        expect(Math.abs(startBounds.y + startBounds.height / 2 - (wordBounds.bottom + 17))).toBeLessThan(4);
        expect(Math.abs(endBounds.y + endBounds.height / 2 - (wordBounds.bottom + 17))).toBeLessThan(4);
    });

    test('triple tap selects a whole line', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'call DoNothing()', 'DoNothing');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        await expect.poll(async () => Boolean(
            await page.getByTestId('touch-selection-handle-start').boundingBox() &&
            await page.getByTestId('touch-selection-handle-end').boundingBox(),
        )).toBe(true);
        const start = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const end = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!start || !end) throw new Error('Line selection handles did not have screen positions.');
        expect(Math.abs(end.x - start.x)).toBeGreaterThan(100);
    });

    test('long press opens touch actions and Select all selects the document', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await dispatchLongPress(page, point);
        await expect(page.getByTestId('touch-selection-menu')).toBeVisible({ timeout: 1500 });
        await page.getByRole('button', { name: 'More actions' }).click();
        const selectAllButton = page.getByRole('menuitem', { name: 'Select all' });
        const selectAllBounds = await selectAllButton.boundingBox();
        if (!selectAllBounds) throw new Error('Select all menu item was not rendered.');
        const blankSpace = { x: selectAllBounds.x + selectAllBounds.width - 8, y: selectAllBounds.y + selectAllBounds.height / 2 };
        expect(await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('.touch-selection-menu button')?.textContent?.trim(), blankSpace))
            .toBe('Select all');
        await tapAt(page, blankSpace.x, blankSpace.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        const start = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const end = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!start || !end) throw new Error('Select all handles did not have screen positions.');
        expect(end.y).toBeGreaterThan(start.y);
    });

    test('typing dismisses a long-press menu', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await dispatchLongPress(page, point);
        await expect(page.getByTestId('touch-selection-menu')).toBeVisible({ timeout: 1500 });
        await page.keyboard.type('x');
        await expect(page.getByTestId('touch-selection-menu')).toHaveCount(0);
        await expect(pane.locator('.view-lines')).toContainText('function x takes nothing returns nothing');
    });

    test('selection menu stays compact and exposes overflow actions without a dismiss row', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await dispatchLongPress(page, point);
        const menu = page.getByTestId('touch-selection-menu');
        await expect(menu).toBeVisible({ timeout: 1500 });
        const bounds = await menu.boundingBox();
        if (!bounds) throw new Error('Selection menu was not positioned.');
        expect(bounds.width).toBeLessThan(390);
        expect(bounds.height).toBeLessThanOrEqual(56);
        const appearance = await menu.evaluate((element) => ({
            background: getComputedStyle(element).backgroundColor,
            blur: getComputedStyle(element).backdropFilter,
            actionHeight: getComputedStyle(element.querySelector('.touch-selection-menu-items button') as HTMLElement).minHeight,
            navWidth: getComputedStyle(element.querySelector('.touch-selection-menu-nav') as HTMLElement).width,
        }));
        expect(appearance.background).toMatch(/rgba\([^)]*,\s*0?\.\d+\)/u);
        expect(appearance.blur).toContain('blur');
        expect(Number.parseFloat(appearance.actionHeight)).toBeGreaterThanOrEqual(44);
        expect(Number.parseFloat(appearance.navWidth)).toBeGreaterThanOrEqual(44);
        await expect(menu.getByRole('menuitem', { name: 'Dismiss' })).toHaveCount(0);
        await expect(menu.getByRole('button', { name: 'More actions' })).toBeVisible();
        await expect(menu.getByRole('menuitem', { name: 'Select all' })).toHaveCount(0);
        await expect(menu).toHaveScreenshot('mobile-selection-menu.png', { animations: 'disabled' });
        await menu.getByRole('button', { name: 'More actions' }).click();
        await expect(menu.getByRole('menuitem', { name: 'Select all' })).toBeVisible();
        await expect(menu.getByRole('menuitem', { name: 'Copy' })).toBeVisible();
        await menu.getByRole('button', { name: 'More actions' }).click();
        const paste = menu.getByRole('menuitem', { name: 'Paste' });
        await expect(paste).toBeVisible();
        await expect.poll(async () => {
            const bounds = await paste.boundingBox();
            if (!bounds) return false;
            return page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('[role="menuitem"]')?.textContent?.trim() === 'Paste',
                { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 });
        }).toBe(true);
    });

    test('collapsing a selection removes its handles', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        await pane.locator('.monaco-editor textarea.inputarea').press('ArrowRight');
        await expect(page.getByTestId('touch-selection-handle-start')).toHaveCount(0);
    });

    test('switching editors clears the inactive editor selection handles', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        await page.getByTestId('lua-editor').locator('.monaco-editor textarea.inputarea').evaluate((element) => (element as HTMLTextAreaElement).focus());
        await expect(page.getByTestId('touch-selection-handle-start')).toHaveCount(0);
        await expect(page.getByTestId('touch-selection-handle-end')).toHaveCount(0);
    });

    test('opening the menu on an existing selection preserves its range', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await tapAt(page, point.x, point.y);
        await page.waitForTimeout(70);
        await tapAt(page, point.x, point.y);
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        const initialStart = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const initialEnd = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!initialStart || !initialEnd) throw new Error('Selected word handles were not rendered.');
        await expect(page.getByTestId('touch-selection-menu')).toBeVisible({ timeout: 1000 });

        await dispatchLongPress(page, point);
        await expect(page.getByTestId('touch-selection-menu')).toHaveCount(0);
        await expect(page.getByTestId('touch-selection-menu')).toBeVisible({ timeout: 1500 });
        const retainedStart = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const retainedEnd = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!retainedStart || !retainedEnd) throw new Error('Existing selection handles disappeared.');
        expect(Math.abs(retainedStart.x - initialStart.x)).toBeLessThan(3);
        expect(Math.abs(retainedEnd.x - initialEnd.x)).toBeLessThan(3);
    });
});

test.describe('desktop selection stays native to Monaco', () => {
    test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

    test('random mouse clicks in blank source keep keyboard typing available', async ({ page }) => {
        await page.goto('/');
        const pane = page.getByTestId('jass-editor');
        const editor = pane.locator('.monaco-editor');
        const input = editor.locator('textarea.inputarea');
        await expect(editor.locator('.view-lines')).toBeVisible();
        for (const character of ['m', 'n', 'o', 'p']) {
            const point = await randomEditorPoint(pane, true);
            await input.evaluate((element) => element.blur());
            await page.mouse.click(point.x, point.y);
            await expect.poll(() => input.evaluate((element) => document.activeElement === element)).toBe(true);
            await page.keyboard.type(character);
            await expect(editor.locator('.view-lines')).toContainText(character);
            await page.keyboard.press('Control+A');
            await page.keyboard.press('Backspace');
            await expect(editor.locator('.view-lines')).not.toContainText(/[m-p]/iu);
        }
    });

    test('mouse double click still selects a word without touch UI', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await page.mouse.dblclick(point.x, point.y);
        const selected = await pane.locator('.selected-text').evaluateAll((elements) => elements.some((element) => {
            const bounds = element.getBoundingClientRect();
            return bounds.width > 0 && bounds.height > 0;
        }));
        expect(selected).toBe(true);
        await expect(page.getByTestId('touch-selection-menu')).toHaveCount(0);
        await expect(page.getByTestId('touch-selection-handle-start')).toHaveCount(0);
    });
});

test('shows the latest build time in the browser local time zone', async ({ page }) => {
    await page.goto('/');
    const time = page.locator('.build-timestamp time');
    await expect(time).toBeVisible();
    const timestamp = await time.getAttribute('datetime');
    expect(timestamp).not.toBeNull();
    expect(new Date(timestamp as string).toISOString()).toBe(timestamp);
    await expect(time).toContainText(/\d{1,2}:\d{2}/u);
});
