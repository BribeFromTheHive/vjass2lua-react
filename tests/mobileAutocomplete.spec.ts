import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('mobile editor opens Monaco word suggestions while typing', async ({ page }) => {
    await page.goto('/');
    const pane = page.getByTestId('jass-editor');
    const input = pane.locator('.monaco-editor textarea.inputarea');
    await expect(pane.locator('.view-lines')).toBeVisible();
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
    await expect(pane.locator('.view-lines')).toContainText('function foo');
    await expect(pane.locator('.view-lines')).toContainText('call DoNothing()');
    await expect(page.getByTestId('lua-editor').locator('.view-lines')).toContainText('function foo', { timeout: 30_000 });

    const callLine = pane.locator('.view-line').filter({ hasText: 'call DoNothing()' }).first();
    await callLine.scrollIntoViewIfNeeded();
    const point = await callLine.evaluate((line) => {
        const range = document.createRange();
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode as Text;
            const offset = node.textContent?.indexOf('DoNothing') ?? -1;
            if (offset >= 0) {
                range.setStart(node, offset);
                range.setEnd(node, offset + 'DoNothing'.length);
                const rect = range.getBoundingClientRect();
                return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
            }
        }
        throw new Error('Could not locate DoNothing in the rendered source line.');
    });
    await page.touchscreen.tap(point.x, point.y);
    await expect.poll(() => input.evaluate((element) => document.activeElement === element)).toBe(true);
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    await page.keyboard.type('D');
    const widget = page.locator('.suggest-widget');
    await expect(widget).toBeVisible({ timeout: 5000 });
    await page.keyboard.type('oN');
    await expect(pane.locator('.view-lines')).toContainText('DoN');
    await expect(widget).toContainText('DoNothing');
    await expect(widget).not.toContainText('endfunction');
    const widgetBounds = await widget.boundingBox();
    if (!widgetBounds) throw new Error('Monaco did not position the suggestion widget.');
    const viewport = await page.evaluate(() => ({
        left: window.visualViewport?.offsetLeft ?? 0,
        top: window.visualViewport?.offsetTop ?? 0,
        right: (window.visualViewport?.offsetLeft ?? 0) + (window.visualViewport?.width ?? window.innerWidth),
        bottom: (window.visualViewport?.offsetTop ?? 0) + (window.visualViewport?.height ?? window.innerHeight),
    }));
    expect(widgetBounds.x).toBeGreaterThanOrEqual(viewport.left);
    expect(widgetBounds.y).toBeGreaterThanOrEqual(viewport.top);
    expect(widgetBounds.x + widgetBounds.width).toBeLessThanOrEqual(viewport.right);
    expect(widgetBounds.y + widgetBounds.height).toBeLessThanOrEqual(viewport.bottom);
    const completion = widget.locator('.monaco-list-row').filter({ hasText: 'DoNothing' }).first();
    await expect(completion).toBeVisible();
    const bounds = await completion.boundingBox();
    if (!bounds) throw new Error('Monaco did not position the completion row.');
    await page.touchscreen.tap(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
    await expect(pane.locator('.view-lines')).toContainText(/^.*DoNothing.*$/m);
    await page.keyboard.type('()');
    const completedCall = pane.locator('.view-line').filter({ hasText: 'DoNothing()' });
    await expect(completedCall).toHaveCount(2);
    await page.keyboard.press('Control+Z');
    if (await completedCall.count() !== 1) await page.keyboard.press('Meta+Z');
    await expect(completedCall).toHaveCount(1);
    await page.keyboard.press('Control+Shift+Z');
    if (await completedCall.count() !== 2) await page.keyboard.press('Meta+Shift+Z');
    await expect(completedCall).toHaveCount(2);
});
