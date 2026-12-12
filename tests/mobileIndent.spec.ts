import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test('mobile emulation indents a JASS function and outdents endfunction', async ({ page }) => {
    await page.goto('/');
    const input = page.getByTestId('jass-editor').locator('.monaco-editor textarea');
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
});
