import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('touch dragging either editor minimap scrolls both panes continuously', async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto('/');
    await page.getByRole('tab', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Open RetroFade example' }).click();
    await expect(page.getByRole('status')).toContainText('Converted RetroFade to Lua.', { timeout: 30_000 });
    await expect(page.getByTestId('jass-editor').locator('.monaco-editor .view-lines')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByTestId('lua-editor').locator('.monaco-editor .view-lines')).toBeVisible({ timeout: 15_000 });

    for (const language of ['jass', 'lua'] as const) {
        const testId = language === 'jass' ? 'jass-editor' : 'lua-editor';
        const peerTestId = language === 'jass' ? 'lua-editor' : 'jass-editor';
        const pane = page.getByTestId(testId);
        const peer = page.getByTestId(peerTestId);
        const minimap = pane.locator('.monaco-editor .minimap');
        await expect(minimap).toBeVisible();
        await minimap.scrollIntoViewIfNeeded();
        const minimapBounds = await minimap.boundingBox();
        const minimapThumb = minimap.locator('.minimap-slider');
        const thumbBounds = await minimapThumb.boundingBox();
        const scrollbar = pane.locator('.monaco-editor .scrollbar.vertical.visible');
        const scrollbarBounds = await scrollbar.boundingBox();
        const peerScrollbarThumb = peer.locator('.monaco-editor .scrollbar.vertical .slider').first();
        if (!minimapBounds || !thumbBounds || !scrollbarBounds) throw new Error(`${language} minimap or scrollbar is not visible.`);

        const peerBefore = Number.parseFloat(await peerScrollbarThumb.evaluate((element) => (element as HTMLElement).style.top));
        const startX = thumbBounds.x + thumbBounds.width / 2;
        const startY = thumbBounds.y + thumbBounds.height / 2;
        const result = await page.evaluate(async ({ testId, x, startY, trackHeight }) => {
            const target = document.elementFromPoint(x, startY);
            if (!target) throw new Error('Could not hit the minimap thumb.');
            const touchAt = (y: number) => ({ identifier: 1, target, clientX: x, clientY: y, screenX: x, screenY: y });
            const dispatch = (type: string, touches: Array<{ clientX: number; clientY: number }>, receiver: EventTarget) => {
                const event = new Event(type, { bubbles: true, cancelable: true });
                Object.defineProperties(event, { touches: { value: touches }, targetTouches: { value: touches }, changedTouches: { value: touches } });
                receiver.dispatchEvent(event);
                return event.defaultPrevented;
            };
            const startPrevented = dispatch('touchstart', [touchAt(startY)], target);
            const slider = document.querySelector<HTMLElement>(`[data-testid="${testId}"] .monaco-editor .scrollbar.vertical.visible .slider`);
            if (!slider) throw new Error(`Could not find ${testId} vertical scrollbar thumb.`);
            const baseline = Number.parseFloat(slider.style.top);
            const positions: number[] = [];
            for (const fraction of [0.1, 0.2, 0.3]) {
                const touch = touchAt(startY + trackHeight * fraction);
                dispatch('touchmove', [touch], document);
                await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
                positions.push(Number.parseFloat(slider.style.top));
            }
            dispatch('touchend', [], document);
            return { baseline, positions, startPrevented, inMinimap: Boolean(target.closest('.minimap')),
                targetPane: target.closest('.editor-shell')?.getAttribute('data-testid') };
        }, { testId, x: startX, startY, trackHeight: minimapBounds.height });

        await expect(pane, JSON.stringify(result)).toHaveAttribute('data-minimap-zoomed', 'true');
        expect(result.inMinimap).toBe(true);
        expect(result.targetPane).toBe(testId);
        // iOS enlarges the minimap after touchstart, which can move the native
        // scrollbar thumb slightly before the drag begins. Check sustained
        // movement after that initial layout adjustment.
        expect(result.positions[2]).toBeGreaterThan(result.baseline);
        expect(result.positions[2]).toBeGreaterThan(result.positions[0]);
        expect(result.positions[2]).toBeLessThan(scrollbarBounds.height * 0.9);
        await expect.poll(() => peerScrollbarThumb.evaluate((element) => Number.parseFloat((element as HTMLElement).style.top)))
            .not.toBe(peerBefore);
        await expect(pane).toHaveAttribute('data-minimap-zoomed', 'false', { timeout: 2500 });
    }
});
