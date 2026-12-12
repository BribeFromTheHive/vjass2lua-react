import { expect, test, type Locator, type Page } from '@playwright/test';

const sourceText = 'function foo takes nothing returns nothing\n    call DoNothing()\nendfunction';

async function enterSource(page: Page) {
    await page.goto('/');
    const pane = page.getByTestId('jass-editor');
    const input = pane.locator('.monaco-editor textarea.inputarea');
    await expect(pane.locator('.view-lines')).toBeVisible();
    await input.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.keyboard.type(sourceText);
    await expect(pane.locator('.view-lines')).toContainText('function foo takes nothing returns nothing');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function foo', { timeout: 30_000 });
    return pane;
}

async function tapAt(page: Page, x: number, y: number) {
    await page.touchscreen.tap(x, y);
}

async function wordPoint(pane: Locator, lineText: string, word: string) {
    const line = pane.locator('.view-line').filter({ hasText: lineText }).first();
    await line.scrollIntoViewIfNeeded();
    return line.evaluate((line, targetWord) => {
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            const offset = node.textContent?.indexOf(targetWord) ?? -1;
            if (offset < 0) continue;
            const range = document.createRange();
            range.setStart(node, offset);
            range.setEnd(node, offset + targetWord.length);
            const rect = range.getBoundingClientRect();
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }
        throw new Error(`Could not find ${targetWord} in rendered source line.`);
    }, word);
}

test.describe('mobile touch selection', () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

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
        await page.evaluate(({ x, y, targetX, targetY }) => {
            const handle = document.querySelector<HTMLElement>('[data-testid="touch-selection-handle-end"]');
            if (!handle) throw new Error('Selection end handle was not rendered.');
            const pointer = (type: string, clientX: number, clientY: number) => handle.dispatchEvent(new PointerEvent(type, {
                bubbles: true, cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true,
                clientX, clientY, buttons: type === 'pointerup' ? 0 : 1,
            }));
            pointer('pointerdown', x, y);
            pointer('pointermove', targetX, targetY);
            pointer('pointerup', targetX, targetY);
        }, { x: end.x + end.width / 2, y: end.y + end.height / 2, targetX: nextWord.x, targetY: nextWord.y });
        const draggedEnd = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!draggedEnd) throw new Error('Dragged selection handle was not rendered.');
        expect(Math.abs(draggedEnd.x + draggedEnd.width / 2 - nextWord.x)).toBeLessThan(90);
        expect(draggedEnd.x).toBeGreaterThan(end.x + 20);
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
        const start = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const end = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!start || !end) throw new Error('Line selection handles did not have screen positions.');
        expect(Math.abs(end.x - start.x)).toBeGreaterThan(100);
    });

    test('long press opens touch actions and Select all selects the document', async ({ page }) => {
        const pane = await enterSource(page);
        const point = await wordPoint(pane, 'function foo takes nothing returns nothing', 'foo');
        await page.evaluate(({ x, y }) => {
            const target = document.elementFromPoint(x, y);
            if (!target) throw new Error('Touch point did not hit editor text.');
            const touch = { identifier: 1, target, clientX: x, clientY: y, screenX: x, screenY: y };
            const event = new Event('touchstart', { bubbles: true, cancelable: true });
            Object.defineProperties(event, { touches: { value: [touch] }, targetTouches: { value: [touch] }, changedTouches: { value: [touch] } });
            target.dispatchEvent(event);
        }, point);
        await expect(page.getByTestId('touch-selection-menu')).toBeVisible({ timeout: 1500 });
        await page.getByRole('menuitem', { name: 'Select all' }).click();
        await expect(page.getByTestId('touch-selection-handle-start')).toBeVisible();
        const start = await page.getByTestId('touch-selection-handle-start').boundingBox();
        const end = await page.getByTestId('touch-selection-handle-end').boundingBox();
        if (!start || !end) throw new Error('Select all handles did not have screen positions.');
        expect(end.y).toBeGreaterThan(start.y);
    });
});

test.describe('desktop selection stays native to Monaco', () => {
    test.use({ viewport: { width: 1280, height: 800 }, isMobile: false, hasTouch: false });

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
