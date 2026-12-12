import { expect, it } from 'vitest';
import luaparse from 'luaparse';
import { examples } from '../src/examples.ts';
import { configModel } from '../src/Components/configurables/config.model.ts';
import { isGeneratedLua, transcompile } from '../src/parsing-modules/transcompile.ts';
import { compileSource } from '../src/parsing-modules/compiler.ts';

it.each(examples)('converts the full $name example to parseable Lua', ({ source }) => {
    const structural = compileSource(source);
    expect(structural.processor).toBe('ast');
    if (structural.fatalDiagnostics?.length) {
        const message = structural.fatalDiagnostics.join('\n');
        const line = Number(message.match(/Lua syntax error at line (\d+)/u)?.[1] ?? 1);
        const excerpt = structural.code.split(/\r?\n/).slice(Math.max(0, line - 5), line + 2).join('\n');
        throw new Error(`${message}\n${excerpt}`);
    }
    const output = transcompile(source, {
        spacing: 4,
        config: { ...configModel },
        isConverted: { current: false },
        prevText: { current: '' },
    } as never);
    expect(isGeneratedLua(output)).toBe(true);
    expect(output).not.toContain('Struct.environment(');
    try {
        luaparse.parse(output, { luaVersion: '5.3' });
    } catch (error) {
        const line = Number((error as { line?: number }).line ?? 1);
        const excerpt = output.split(/\r?\n/).slice(Math.max(0, line - 6), line + 2).join('\n');
        throw new Error(`${String(error)}\n${excerpt}`);
    }
});

it('preserves the Table header documentation and places dependency Require calls after it', () => {
    const tableSource = examples.find(({ name }) => name === 'Table')!.source;
    const result = compileSource(tableSource);
    const output = result.code;
    const onInit = output.indexOf("OnInit('Table', function()");
    const commentBody = output.indexOf('One map, one hashtable, one Table struct.');
    const commentStart = output.lastIndexOf('--[', commentBody);
    const delimiter = output.slice(commentStart).match(/^--\[(=*)\[/u)?.[1] ?? '';
    const commentEnd = output.indexOf(`]${delimiter}]`, commentBody);
    const firstRequirement = output.indexOf("Require.optional 'Table5BC'");
    const secondRequirement = output.indexOf("Require.optional 'TableVBC'");

    expect(result.processor).toBe('ast');
    expect(result.fatalDiagnostics).toEqual([]);
    expect(output).toContain('local addKey');
    expect(output).toContain('local IntegerModule');
    expect(output).toContain('local HandleStruct');
    expect(onInit).toBeGreaterThanOrEqual(0);
    expect(commentStart).toBeGreaterThan(onInit);
    expect(commentBody).toBeGreaterThan(commentStart);
    expect(commentEnd).toBeGreaterThan(commentBody);
    expect(firstRequirement).toBeGreaterThan(commentEnd);
    expect(secondRequirement).toBeGreaterThan(firstRequirement);
    expect(output).not.toContain('__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__');
});
