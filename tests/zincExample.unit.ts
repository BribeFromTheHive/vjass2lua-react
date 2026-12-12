import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import luaparse from 'luaparse';
import { compileSource } from '../src/parsing-modules/compiler.ts';
import { transcompile } from '../src/parsing-modules/transcompile.ts';
import { alignSourceLines } from '../src/editor/sourceAlignment.ts';

const sourcePath = fileURLToPath(new URL('../benchmarks/Zinc/retrofade-full.txt', import.meta.url));
const source = readFileSync(sourcePath, 'utf8');
describe('Zinc example benchmark', () => {
    it('lowers Zinc only between Zinc directives', () => {
        const mixedSource = [
            'function outside takes nothing returns nothing',
            'endfunction',
            '//! zinc',
            'function inside() {',
            '    integer value = 1;',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(mixedSource);

        expect(result.processor).toBe('ast');
        expect(result.code).toContain('function outside()');
        expect(result.code).toContain('function inside()');
        expect(result.code).not.toContain('//! zinc');
    });

    it('lowers Zinc blocks into the AST compiler', () => {
        const result = compileSource(source);

        expect(result.processor).toBe('ast');
        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('local function onInit()');
        expect(result.code).toContain('local DURATION = 2.00');
        expect(result.code).toContain('local fog = __jarray(0)');
        expect(result.code).toContain('local units = __jarray(0)');
        expect(result.code.indexOf('local fog = __jarray(0)')).toBeLessThan(result.code.indexOf('local function onInit()'));
        expect(result.code).toContain('function retrofade.handler()');
        const sourceLines = source.split(/\r?\n/u);
        const outputLines = result.code.split(/\r?\n/u);
        const structLine = sourceLines.findIndex((line) => line.includes('public struct retrofade'));
        const handlerLine = sourceLines.findIndex((line) => line.includes('private static method handler'));
        const alignment = alignSourceLines(source, result.code);
        const structRange = alignment.semanticRanges.find((range) => range.kind === 'struct' && range.name === 'retrofade');
        const handlerRange = alignment.semanticRanges.find((range) => range.kind === 'method' && range.name === 'handler');
        const camCheckLine = sourceLines.findIndex((line) => line.includes('static method CamCheck'));
        const camCheckRange = alignment.semanticRanges.find((range) => range.kind === 'method' && range.name === 'camcheck');
        expect(structRange).toMatchObject({ sourceStartLine: structLine + 1, outputEndLine: expect.any(Number) });
        expect(structRange!.outputEndLine - structRange!.outputStartLine).toBe(1);
        expect(sourceLines[structLine - 1].trim()).toBe('');
        expect(outputLines[structRange!.outputStartLine - 2]).toBe('');
        expect(outputLines[structRange!.outputStartLine - 3]).not.toBe('');
        expect(handlerRange).toMatchObject({ sourceStartLine: handlerLine + 1 });
        expect(outputLines[handlerRange!.outputStartLine - 1]).toContain('---@return boolean');
        expect(outputLines[handlerRange!.outputStartLine]).toContain('function retrofade.handler()');
        expect(handlerRange!.outputAnchorLine).toBe(handlerRange!.outputStartLine + 1);
        const moduleDeclaration = sourceLines.findIndex((line, index) => index > handlerLine && line.includes('module RetroTimerModule'));
        let handlerSourceEndIndex = moduleDeclaration - 1;
        while (handlerSourceEndIndex > handlerLine && !sourceLines[handlerSourceEndIndex].trim()) handlerSourceEndIndex -= 1;
        const handlerSourceEndLine = handlerSourceEndIndex + 1;
        const handlerLuaEndLine = outputLines.findIndex((line, index) => index > handlerRange!.outputAnchorLine! - 1 && line.includes("vJass.implement('RetroTimerModule'")) - 1;
        const handlerLuaLastEnd = outputLines.slice(handlerRange!.outputAnchorLine, handlerLuaEndLine + 1)
            .findLastIndex((line) => /^\s*end\s*$/u.test(line));
        const handlerLuaEnd = handlerRange!.outputAnchorLine + handlerLuaLastEnd + 1;
        expect(handlerRange).toMatchObject({
            sourceMarkerStartLine: handlerLine + 1,
            sourceMarkerEndLine: handlerSourceEndLine,
            outputMarkerEndLine: handlerLuaEnd,
        });
        expect(camCheckRange).toBeDefined();
        expect(camCheckRange!.sourceMarkerStartLine).toBe(camCheckLine + 1);
        expect(camCheckRange!.sourceMarkerEndLine).toBe(camCheckLine + 5);
        expect(outputLines[camCheckRange!.outputAnchorLine! - 1]).toContain('function retrofade.CamCheck');
        expect(outputLines[camCheckRange!.outputMarkerEndLine! - 1].trim()).toBe('end');
        expect(camCheckRange!.outputMarkerStartLine).toBeLessThan(camCheckRange!.outputAnchorLine!);
        expect(outputLines[structRange!.outputEndLine]).toBe('');
        expect(outputLines[structRange!.outputEndLine + 1]).toContain('---@return boolean');
        const implementLine = outputLines.findIndex((line) => line.includes("vJass.implement('RetroTimerModule'"));
        expect(implementLine).toBeGreaterThan(0);
        expect(outputLines[implementLine - 1]).toBe('');
        expect(outputLines[implementLine - 2]).not.toBe('');
        expect(outputLines[implementLine + 1]).toBe('');
        expect(outputLines[implementLine + 2]).not.toBe('');
        expect(result.code).toContain('if retrofade.CamCheck(x, y) then');
        expect(result.code).toContain("vJass.implement('RetroTimerModule', 'RetroFade_', retrofade)");
        expect(result.code).toContain("Require('Init vJass Libraries'); onInit()");
        expect(result.code).toContain('Your fog settings');
        expect(result.code).toContain('Fog type');
        expect(result.code).toContain('Z-Start');
        expect(result.code).toContain('Allowed values');
        expect(result.code).toContain('---------------------------------------------------------------------------------------');
        expect(result.code).toContain('local i  --[[  Your fog settings     Retro\'s fog settings');
        expect(result.code).toContain('\n    Fog type                     |                       |                   Allowed values');
        expect(result.code).toContain('|  Z-Start ]]    fog[0] = 3000.00   ;     fog[6] = 1250.0');
        expect(result.code).toContain('fog[6] = 1250.0    ; --[[    0.00  to  ????');
        expect(result.code).not.toContain('local thistype');
    });

    it('keeps grouped Zinc assignments without adding redundant value casts', () => {
        const groupedSource = [
            '//! zinc',
            'library GroupedValues {',
            '    private constant integer x = 1, y = 2;',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(groupedSource, { includeEmmy: true });

        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('local x, y = 1, 2');
        expect(result.code).not.toContain('--[[@as integer]]');
        expect(() => luaparse.parse(result.code, { luaVersion: '5.2' })).not.toThrow();

        const converted = transcompile(groupedSource, {
            spacing: 4,
            config: {
                commentDebug: true,
                deleteComments: true,
                includeEmmy: true,
                shouldDeleteLineBreaks: false,
                avoidRepeatUntil: false,
                deleteNatives: true,
                useAlias: false,
            },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never);
        expect(converted).not.toContain('--[[@as integer]]');
    });

    it('preserves Zinc local declaration columns after adding the Lua local keyword', () => {
        const source = [
            '//! zinc',
            'library LocalColumns {',
            '    function sample() {',
            '        integer i = 0;',
            '        unit targetUnit = null;',
            '    }',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(source, { preserveAssignmentAlignment: true });

        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('local   i = 0');
        expect(result.code).toContain('local   targetUnit = nil');
    });

    it('preserves Zinc assignment columns for ordinary assignments', () => {
        const source = [
            '//! zinc',
            'library AssignmentColumns {',
            '    function sample() {',
            '        x          = 1;',
            '        longerName = 2;',
            '    }',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(source, { preserveAssignmentAlignment: true });
        const assignments = result.code.split('\n').filter((line) => /(?:x|longerName)\s+=/u.test(line));

        expect(result.diagnostics).toEqual([]);
        expect(assignments).toHaveLength(2);
        expect(assignments).toEqual(['        x          = 1', '        longerName = 2']);
        expect(new Set(assignments.map((line) => line.indexOf('='))).size).toBe(1);
    });

    it('keeps Zinc library variables local unless explicitly exported', () => {
        const result = compileSource([
            '//! zinc',
            'library Visibility {',
            '    player owner;',
            '    private string label = "private";',
            '    public constant integer Limit = 5;',
            '    public integer Count = 1;',
            '}',
            '//! endzinc',
        ].join('\n'));

        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('local owner');
        expect(result.code).not.toContain('local owner = nil');
        expect(result.code).toContain('local label = "private"');
        expect(result.code).not.toContain("'Visibility_owner'");
        expect(result.code).toContain("_G[SCOPE_PREFIX .. 'Limit'] = Limit");
        expect(result.code).toContain("GlobalRemap(SCOPE_PREFIX .. 'Count'");
    });

    it('produces Lua without leaving Zinc syntax behind', () => {
        const result = compileSource(source);

        expect(result.code).not.toContain('//! zinc');
        expect(result.code).not.toContain('static if');
        expect(result.code).not.toContain('i:fog');
        expect(() => luaparse.parse(result.code, { luaVersion: '5.2' })).not.toThrow();
    });

    it('keeps the UI compiler entry point safe for the benchmark resource', () => {
        expect(() => compileSource(source)).not.toThrow();
        expect(() => transcompile(source, {
            spacing: 4,
            config: {
                commentDebug: true,
                deleteComments: false,
                includeEmmy: true,
                shouldDeleteLineBreaks: false,
                avoidRepeatUntil: false,
                deleteNatives: true,
                useAlias: false,
            },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never)).not.toThrow();
    });

    it('closes Zinc inline if/while blocks before following module methods', () => {
        const sourceWithModule = [
            '//! zinc',
            'library RetroFade {',
            '    public struct retrofade [] {',
            '        private static method handler() -> boolean {',
            '            if (to) while (i < 24) {',
            '                if (i:fog <= fog[i - 12]) {',
            '                    i:fog = fog[i - 12];',
            '                } else i:fog -= fog[i - 6];',
            '            }',
            '            else while (i < 24) {',
            '                i:fog += fog[i - 6];',
            '            }',
            '            return false;',
            '        }',
            '        module RetroTimerModule;',
            '        static method CamCheck(real x) -> boolean {',
            '            return x > 0;',
            '        }',
            '    }',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(sourceWithModule);

        expect(result.processor).toBe('ast');
        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain("vJass.implement('RetroTimerModule'");
        expect(result.code).toContain('function retrofade.CamCheck');
        expect(() => luaparse.parse(result.code, { luaVersion: '5.2' })).not.toThrow();
    });

    it('lowers nested anonymous Zinc functions as Lua function expressions', () => {
        const anonymousSource = [
            '//! zinc',
            'library AnonymousTest {',
            '    public struct Demo [] {',
            '        static method register() {',
            '            TriggerAddAction(t, function() {',
            '                integer value = 1;',
            '                value += 1;',
            '            });',
            '        }',
            '    }',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(anonymousSource);

        expect(result.processor).toBe('ast');
        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('TriggerAddAction(t, function()');
        expect(result.code).toContain('value = value + 1');
        expect(result.code).not.toContain('function anonymous');
        expect(() => luaparse.parse(result.code, { luaVersion: '5.2' })).not.toThrow();
    });
});
