import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

test('touch dragging the editor right edge scrolls through the document instead of jumping', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto('/');
    const editor = page.getByTestId('jass-editor');
    const input = editor.locator('.monaco-editor textarea.inputarea');
    await input.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText(Array.from({ length: 80 }, (_, index) => `// row ${index}`).join('\n'));
    await page.keyboard.press('Control+Home');

    const monaco = editor.locator('.monaco-editor');
    await expect(monaco.locator('.minimap')).toBeHidden();
    const scrollbar = monaco.locator('.scrollbar.vertical.visible');
    const slider = scrollbar.locator('.slider');
    const trackBounds = await scrollbar.boundingBox();
    const thumbBounds = await slider.boundingBox();
    if (!trackBounds || !thumbBounds) throw new Error('Monaco vertical scrollbar is not visible.');

    const positions = await page.evaluate(async ({ x, trackTop, trackHeight, startY }) => {
        const target = document.elementFromPoint(x, startY);
        if (!target) throw new Error('Could not hit the editor right edge with a touch.');
        const touchAt = (y: number) => ({ identifier: 1, target, clientX: x, clientY: y, screenX: x, screenY: y });
        const dispatch = (type: string, touches: Array<{ clientX: number; clientY: number }>, changedTouches: Array<{ clientX: number; clientY: number }>, receiver: EventTarget) => {
            const event = new Event(type, { bubbles: true, cancelable: true });
            Object.defineProperties(event, {
                touches: { value: touches }, targetTouches: { value: touches }, changedTouches: { value: changedTouches },
            });
            receiver.dispatchEvent(event);
        };
        dispatch('touchstart', [touchAt(startY)], [touchAt(startY)], target);
        const thumb = document.querySelector<HTMLElement>('[data-testid="jass-editor"] .monaco-editor .scrollbar.vertical .slider');
        if (!thumb) throw new Error('Could not find Monaco’s vertical thumb.');
        const result: number[] = [];
        for (const fraction of [0.2, 0.35, 0.5]) {
            const touch = touchAt(trackTop + trackHeight * fraction);
            dispatch('touchmove', [touch], [touch], document);
            await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
            result.push(Number.parseFloat(thumb.style.top));
        }
        const last = touchAt(trackTop + trackHeight * 0.5);
        dispatch('touchend', [], [last], document);
        return result;
    }, { x: thumbBounds.x + thumbBounds.width / 2, trackTop: trackBounds.y, trackHeight: trackBounds.height,
        startY: thumbBounds.y + thumbBounds.height / 2 });

    expect(positions[0]).toBeGreaterThan(0);
    expect(positions[0]).toBeLessThan(positions[2]);
    expect(positions[2]).toBeLessThan(trackBounds.height * 0.75);
});
