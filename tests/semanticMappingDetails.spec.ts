import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 } });

test('adjacent public globals are separated inside their semantic tissue', async ({ page }) => {
    await page.goto('/');
    const sourceInput = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText([
        'library Demo',
        'globals',
        '    public constant integer FILTER_0 = 0',
        '    public constant integer FILTER_1 = 1',
        'endglobals',
        'endlibrary',
    ].join('\n'));
    await page.keyboard.press('Control+Home');
    await expect(page.getByRole('status')).toContainText('Converted Demo to Lua.');
    const separator = page.locator('.semantic-mapping-separator[data-separates-after="global-FILTER_0-3"]');
    await expect(separator).toHaveCount(1);
    await expect(separator).toHaveCSS('stroke-width', '1.5px');
});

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
    await expect(sourceGlobal).toHaveCSS('background-color', 'rgb(182, 109, 114)');
    const sourceGlobal2 = page.getByTestId('semantic-mapping-jass').locator('[data-range-id="global-FILTER_1-4"]');
    const luaGlobal2 = page.getByTestId('semantic-mapping-lua').locator('[data-range-id="global-FILTER_1-4"]');
    await expect(sourceGlobal2).toHaveClass(/semantic-mapping-separated/u);
    await expect(luaGlobal2).toHaveClass(/semantic-mapping-separated/u);
    await expect(sourceGlobal2).toHaveCSS('border-top-width', '1px');
    await expect(luaGlobal2).toHaveCSS('border-top-width', '1px');
    const sourceMinimapIndicator = page.getByTestId('semantic-mapping-jass').locator('[data-minimap-range-id="global-FILTER_0-3"]');
    const luaMinimapIndicator = page.getByTestId('semantic-mapping-lua').locator('[data-minimap-range-id="global-FILTER_0-3"]');
    await expect(sourceMinimapIndicator).toHaveCSS('background-color', 'rgb(182, 109, 114)');
    await expect(luaMinimapIndicator).toHaveCSS('background-color', 'rgb(99, 155, 121)');
    await expect(sourceMinimapIndicator).toBeVisible();
    await expect(luaMinimapIndicator).toBeVisible();
    await page.screenshot({ path: 'test-results/semantic-mapping-1-to-2-top.png' });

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
    await page.screenshot({ path: 'test-results/semantic-mapping-1-to-2-scrolled.png' });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('.editor-workspace').screenshot({ path: 'test-results/semantic-mapping-stacked.png' });
});

test('Emmy expansion ribbons cover the whole function through its closing line', async ({ page }) => {
    await page.goto('/');
    const sourceEditor = page.getByTestId('jass-editor');
    const sourceInput = sourceEditor.locator('.monaco-editor textarea.inputarea');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText([
        ...Array.from({ length: 10 }, (_, index) => `// context ${index}`),
        'function Annotated takes integer count returns boolean',
        '    if count > 0 then',
        '        return true',
        '    endif',
        '    return false',
        'endfunction',
        'function Following takes nothing returns nothing',
        'endfunction',
    ].join('\n'));
    const scrollThumb = await sourceEditor.locator('.monaco-editor .scrollbar.vertical .slider').boundingBox();
    const editorBounds = await sourceEditor.locator('.monaco-editor').boundingBox();
    if (scrollThumb && editorBounds && scrollThumb.height < editorBounds.height) {
        const thumbX = scrollThumb.x + scrollThumb.width / 2;
        await page.mouse.move(thumbX, scrollThumb.y + scrollThumb.height / 2);
        await page.mouse.down();
        await page.mouse.move(thumbX, editorBounds.y + scrollThumb.height / 2, { steps: 8 });
        await page.mouse.up();
    }
    const annotatedSource = page.getByTestId('semantic-mapping-jass').locator('[data-range-id="function-annotated-11"]');
    const annotatedLua = page.getByTestId('semantic-mapping-lua').locator('[data-range-id="function-annotated-11"]');
    await expect(annotatedSource).toHaveCount(1);
    await expect(annotatedLua).toHaveCount(1);
    await expect(sourceEditor.locator('.view-line').filter({ hasText: 'function Annotated' })).toBeVisible();
    await expect(page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: '---@param count integer' })).toBeVisible();
    const [annotatedSourceBox, annotatedLuaBox] = await Promise.all([annotatedSource.boundingBox(), annotatedLua.boundingBox()]);
    if (!annotatedSourceBox || !annotatedLuaBox) throw new Error('Emmy expansion markers are not visible.');
    expect(annotatedLuaBox.height).toBeGreaterThan(annotatedSourceBox.height);
    const sourceEndBottoms = await sourceEditor.locator('.view-line').filter({ hasText: 'endfunction' }).evaluateAll((elements) =>
        elements.map((element) => {
            const bounds = element.getBoundingClientRect();
            return bounds.bottom;
        }),
    );
    const luaEndBottoms = await page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: /^end$/ }).evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().bottom),
    );
    expect(sourceEndBottoms.length).toBeGreaterThan(0);
    expect(luaEndBottoms.length).toBeGreaterThan(0);
    expect(Math.min(...sourceEndBottoms.map((bottom) => Math.abs(annotatedSourceBox.y + annotatedSourceBox.height - bottom)))).toBeLessThan(3);
    expect(Math.min(...luaEndBottoms.map((bottom) => Math.abs(annotatedLuaBox.y + annotatedLuaBox.height - bottom)))).toBeLessThan(3);
    await page.screenshot({ path: 'test-results/semantic-mapping-emmy-expansion.png' });
});

test('source-only contraction markers keep muted red styling', async ({ page }) => {
    await page.goto('/');
    const sourceInput = page.getByTestId('jass-editor').locator('.monaco-editor textarea.inputarea');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText(['//! zinc', 'library Demo {', '}', '//! endzinc'].join('\n'));
    await page.keyboard.press('Control+Home');
    const sourceDirectives = page.getByTestId('semantic-mapping-jass').locator('[data-range-id^="directive-"]');
    await expect(sourceDirectives).toHaveCount(2);
    await expect(page.getByTestId('semantic-mapping-lua').locator('[data-range-id^="directive-"]')).toHaveCount(0);
    await expect(sourceDirectives.first()).toHaveCSS('background-color', 'rgb(182, 109, 114)');
    await page.screenshot({ path: 'test-results/semantic-mapping-source-contraction.png' });
});

test('operator methods map to their Lua registration with a visible green ribbon', async ({ page }) => {
    await page.goto('/');
    const sourceEditor = page.getByTestId('jass-editor');
    const sourceInput = sourceEditor.locator('.monaco-editor textarea.inputarea');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText([
        'struct DamageTrigger extends array',
        '    method operator runChance takes nothing returns real',
        '        return 1.00',
        '    endmethod',
        'endstruct',
    ].join('\n'));
    await page.keyboard.press('Control+Home');
    const mappingId = 'method-runchance-2';
    const sourceMarker = page.getByTestId('semantic-mapping-jass').locator(`[data-range-id="${mappingId}"]`);
    const luaMarker = page.getByTestId('semantic-mapping-lua').locator(`[data-range-id="${mappingId}"]`);
    const connector = page.locator(`.semantic-mapping-connector[data-range-id="${mappingId}"]`);
    await expect(sourceMarker).toHaveCount(1);
    await expect(luaMarker).toHaveCount(1);
    await expect(connector).toHaveCount(1);
    await expect(connector).toHaveAttribute('d', /C/u);
    await expect(connector).toHaveCSS('fill-opacity', '0.2');
    const gradientColors = await page.locator('#semantic-mapping-gradient stop').evaluateAll((stops) =>
        stops.map((stop) => getComputedStyle(stop).stopColor),
    );
    expect(gradientColors).toEqual(['rgb(115, 184, 141)', 'rgb(115, 184, 141)']);
    await page.screenshot({ path: 'test-results/semantic-mapping-operator-green.png' });
});

test('public hook functions connect their multiline declaration to the local Lua function', async ({ page }) => {
    await page.goto('/');
    const sourceEditor = page.getByTestId('jass-editor');
    const sourceInput = sourceEditor.locator('.monaco-editor textarea.inputarea');
    await sourceInput.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.insertText([
        ...Array.from({ length: 10 }, (_, index) => `// context ${index}`),
        'public function RegisterFromHook takes /*',
        '    */ trigger whichTrig, /*',
        '    */ string var, /*',
        '    */ limitop op, /*',
        '    */ real value /*',
        '*/ returns nothing',
        '    call DamageTrigger.registerVerbose(whichTrig, var, value, true, GetHandleId(op))',
        'endfunction',
        'hook TriggerRegisterVariableEvent RegisterFromHook',
    ].join('\n'));
    await page.keyboard.press('Control+Home');

    const mappingId = 'function-registerfromhook-11';
    const sourceMarker = page.getByTestId('semantic-mapping-jass').locator(`[data-range-id="${mappingId}"]`);
    const luaMarker = page.getByTestId('semantic-mapping-lua').locator(`[data-range-id="${mappingId}"]`);
    const connector = page.locator(`.semantic-mapping-connector[data-range-id="${mappingId}"]`);
    const sourceHeader = sourceEditor.locator('.view-line').filter({ hasText: 'public function RegisterFromHook' }).first();
    const luaHeader = page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: 'RegisterFromHook(' }).first();
    await expect(sourceMarker).toHaveCount(1);
    await expect(luaMarker).toHaveCount(1);
    await expect(connector).toHaveCount(1);
    await expect(page.getByTestId('lua-editor').locator('.view-line').filter({ hasText: '---@param whichTrig trigger' })).toBeVisible();

    const sourceBounds = await sourceEditor.boundingBox();
    if (!sourceBounds) throw new Error('The vJass editor is not visible.');
    await page.mouse.move(sourceBounds.x + 150, sourceBounds.y + 120);
    await page.mouse.wheel(0, 40);
    await expect.poll(async () => {
        const [sourceBox, luaBox] = await Promise.all([sourceHeader.boundingBox(), luaHeader.boundingBox()]);
        return sourceBox && luaBox ? Math.abs(sourceBox.y - luaBox.y) : Infinity;
    }).toBeLessThan(6);
    await page.screenshot({ path: 'test-results/semantic-mapping-register-from-hook.png' });
});

test('RetroFade method ribbons reach the handler and CamCheck closing lines', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'Examples' }).click();
    await page.getByRole('button', { name: 'Open RetroFade example', exact: true }).click();
    const sourceEditor = page.getByTestId('jass-editor').locator('.monaco-editor');
    const luaEditor = page.getByTestId('lua-editor').locator('.monaco-editor');
    const sourceInput = sourceEditor.locator('textarea.inputarea');

    for (const method of [
        { name: 'handler', source: 'private static method handler', output: 'function retrofade.handler', lines: 31 },
        { name: 'camcheck', source: 'static method CamCheck', output: 'function retrofade.CamCheck', lines: 5 },
    ]) {
        const sourceHeader = sourceEditor.locator('.view-line').filter({ hasText: method.source }).first();
        const luaHeader = luaEditor.locator('.view-line').filter({ hasText: method.output }).first();
        await sourceInput.focus();
        await page.keyboard.press('Control+f');
        await page.keyboard.insertText(method.source);
        await page.keyboard.press('Escape');
        await expect(sourceHeader).toBeVisible();
        await expect(luaHeader).toBeVisible();

        const sourceRange = page.getByTestId('semantic-mapping-jass').locator(`[title="${method.name} semantic mapping"]`);
        const luaRange = page.getByTestId('semantic-mapping-lua').locator(`[title="${method.name} semantic mapping"]`);
        await expect(sourceRange).toHaveCount(1);
        await expect(luaRange).toHaveCount(1);
        const rangeId = await sourceRange.getAttribute('data-range-id');
        if (!rangeId) throw new Error(`Missing ${method.name} mapping id.`);
        const connector = page.locator(`.semantic-mapping-connector[data-range-id="${rangeId}"]`);
        await expect(connector).toHaveCount(1);

        const [sourceRangeBox, sourceHeaderBox] = await Promise.all([sourceRange.boundingBox(), sourceHeader.boundingBox()]);
        if (!sourceRangeBox || !sourceHeaderBox) throw new Error(`Missing ${method.name} range geometry.`);
        const lineHeight = Number.parseFloat(await sourceHeader.evaluate((element) => getComputedStyle(element).lineHeight));
        expect(Math.abs(sourceRangeBox.height - lineHeight * method.lines)).toBeLessThan(2);
        expect(Math.abs(sourceRangeBox.y - sourceHeaderBox.y)).toBeLessThan(3);

        const [sourceHeaderBoxAfter, luaHeaderBoxAfter] = await Promise.all([sourceHeader.boundingBox(), luaHeader.boundingBox()]);
        if (!sourceHeaderBoxAfter || !luaHeaderBoxAfter) throw new Error(`${method.name} headers are not rendered.`);
        expect(Math.abs(sourceHeaderBoxAfter.y - luaHeaderBoxAfter.y)).toBeLessThan(6);
        await page.screenshot({ path: `test-results/semantic-mapping-retrofade-${method.name}.png` });
    }
});
