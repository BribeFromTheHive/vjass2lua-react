import { expect, it } from 'vitest';
import luaparse from 'luaparse';
import { examples } from '../src/examples.ts';
import { configModel } from '../src/Components/configurables/config.model.ts';
import { isGeneratedLua, transcompile } from '../src/parsing-modules/transcompile.ts';

it.each(examples)('converts the full $name example to parseable Lua', ({ source }) => {
    const output = transcompile(source, {
        spacing: 4,
        config: { ...configModel, autoCopy: false },
        isConverted: { current: false },
        prevText: { current: '' },
    } as never);
    expect(isGeneratedLua(output)).toBe(true);
    try {
        luaparse.parse(output, { luaVersion: '5.3' });
    } catch (error) {
        const line = Number((error as { line?: number }).line ?? 1);
        const excerpt = output.split(/\r?\n/).slice(Math.max(0, line - 6), line + 2).join('\n');
        throw new Error(`${String(error)}\n${excerpt}`);
    }
});
