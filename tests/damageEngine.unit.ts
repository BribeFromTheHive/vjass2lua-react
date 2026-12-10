import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import luaparse from 'luaparse';
import { transcompile } from '../src/parsing-modules/transcompile.ts';

const benchmarkPath = fileURLToPath(new URL('../benchmarks/fixtures/DamageEngine.j', import.meta.url));
const referenceLuaPath = fileURLToPath(new URL('../benchmarks/fixtures/DamageEngine.lua', import.meta.url));
const config = {
    autoConvert: false,
    autoCopy: false,
    commentDebug: true,
    deleteComments: false,
    deleteEmmy: false,
    shouldDeleteLineBreaks: false,
    avoidRepeatUntil: false,
    deleteNatives: true,
    useAlias: true,
};

describe('DamageEngine benchmark', () => {
    it('accepts the checked-in Lua reference output', () => {
        const referenceLua = readFileSync(referenceLuaPath, 'utf8');
        expect(() => luaparse.parse(referenceLua, { luaVersion: '5.2' })).not.toThrow();
    });

    it('emits syntactically valid Lua from the vJASS benchmark', () => {
        const source = readFileSync(benchmarkPath, 'utf8');
        const context = {
            spacing: 4,
            config,
            isConverted: { current: false },
            prevText: { current: '' },
        } as never;

        let output = '';
        expect(() => {
            output = transcompile(source, context);
        }).not.toThrow();
        expect(output).not.toContain('#str#');
        expect(output).not.toContain('#cmt#');
        expect(output).toMatch(/---@type fun\(/);
        expect(output).toContain('---@type number');
        expect(output).toContain('---@class DamageTrigger');
        try {
            luaparse.parse(output, { luaVersion: '5.2' });
        } catch (error) {
            const line = Number((error as { line?: number }).line ?? 1);
            const lines = output.split(/\r?\n/);
            throw new Error(`${String(error)}\n${lines.slice(Math.max(0, line - 8), line + 3).join('\n')}`);
        }

        const withoutEmmy = transcompile(source, {
            spacing: 4,
            config: { ...config, deleteEmmy: true },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never);
        expect(withoutEmmy).not.toContain('---@');
    });
});
