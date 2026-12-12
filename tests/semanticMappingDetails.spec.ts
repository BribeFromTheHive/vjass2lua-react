import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 } });

test('public global aliases map one-to-two and preserve struct scroll headroom', async ({ page }) => {
    await page.goto('/');
    const sourceEditor = page.getByTestId('jass-editor');
    const sourceInput = sourceEditor.locator('.monaco-editor textarea.inputarea');
    const globals = Array.from({ length: 14 }, (_, index) =>
        `    public constant integer FILTER_${index} = ${index}`,
    );
    const source = [
        'library Demo',
        'globals',
        ...globals,
        'endglobals',
        '',
        'public struct retrofade extends array',
        'endstruct',
        'function After takes nothing returns nothing',
        ...Array.from({ length: 60 }, (_, index) => `    call BJDebugMsg("row ${index}")`),
        'endfunction',
        'endlibrary',
    ].join('\n');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText(source);
    await page.keyboard.press('Control+Home');

    const globalId = 'global-FILTER_0-3';
    const sourceGlobal = page.getByTestId('semantic-mapping-jass').locator(`[data-range-id="${globalId}"]`);
    const luaGlobal = page.getByTestId('semantic-mapping-lua').locator(`[data-range-id="${globalId}"]`);
    await expect(sourceGlobal).toHaveCount(1);
    await expect(luaGlobal).toHaveCount(1);
    const [sourceGlobalBox, luaGlobalBox] = await Promise.all([sourceGlobal.boundingBox(), luaGlobal.boundingBox()]);
    if (!sourceGlobalBox || !luaGlobalBox) throw new Error('Public global mapping markers are not visible.');
    expect(luaGlobalBox.height).toBeGreaterThan(sourceGlobalBox.height * 1.7);
    await expect(sourceGlobal).toHaveCSS('background-color', 'rgb(85, 201, 139)');

    const sourceStruct = sourceEditor.locator('.view-line').filter({ hasText: 'public struct retrofade' }).first();
    const luaStruct = page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: 'retrofade = Struct()' }).first();
    await expect(sourceStruct).toBeVisible();
    await expect(luaStruct).toBeVisible();
    await page.mouse.move((await sourceEditor.boundingBox())!.x + 100, (await sourceEditor.boundingBox())!.y + 400);
    await page.mouse.wheel(0, 180);
    await expect.poll(async () => {
        const [sourceBox, luaBox] = await Promise.all([sourceStruct.boundingBox(), luaStruct.boundingBox()]);
        return sourceBox && luaBox ? Math.abs(sourceBox.y - luaBox.y) : Infinity;
    }).toBeLessThan(3);
});
