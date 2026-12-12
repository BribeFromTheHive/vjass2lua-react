import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import luaparse from 'luaparse';
import { transcompile } from '../src/parsing-modules/transcompile.ts';
import { alignSourceLines } from '../src/editor/sourceAlignment.ts';

const benchmarkPath = fileURLToPath(new URL('../benchmarks/vJass/DamageEngine.j', import.meta.url));
const referenceLuaPath = fileURLToPath(new URL('../benchmarks/fixtures/DamageEngine.lua', import.meta.url));
const config = {
    commentDebug: true,
    deleteComments: false,
    includeEmmy: true,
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
        expect(output).toContain('--[[');
        expect(output).toContain('Map makers should probably');
        const sourceLines = source.split(/\r?\n/u);
        const outputLines = output.split(/\r?\n/u);
        const damageLibraryIndex = sourceLines.findIndex((line) => /^library DamageEngine\b/u.test(line.trim()));
        const damageGlobalsIndex = sourceLines.findIndex((line, index) => index > damageLibraryIndex && /^globals\s*$/u.test(line.trim()));
        const sourceGuiIndex = sourceLines.findIndex((line) => line.includes('private constant boolean USE_GUI'));
        const outputInitIndex = outputLines.findIndex((line) => line.includes("OnInit('DamageEngine'"));
        const outputScopePrefixIndex = outputLines.findIndex((line, index) => index > outputInitIndex && line.includes('local SCOPE_PREFIX'));
        const outputGuiIndex = outputLines.findIndex((line) => /local USE_GUI\b/u.test(line));
        expect(outputLines[outputGuiIndex].match(/^\s*/u)?.[0].length)
            .toBe(sourceLines[sourceGuiIndex].match(/^\s*/u)?.[0].length);
        const alignment = alignSourceLines(source, output);
        expect(alignment.semanticRanges.some((range) => range.kind === 'method' && range.sourceStartLine < 166 && range.sourceEndLine >= 166)).toBe(false);
        expect(alignment.semanticRanges).toContainEqual(expect.objectContaining({
            kind: 'library', sourceStartLine: damageLibraryIndex + 1,
            outputStartLine: outputInitIndex + 1, outputEndLine: outputScopePrefixIndex + 1,
        }));
        expect(alignment.semanticRanges).toContainEqual(expect.objectContaining({
            kind: 'globals', sourceStartLine: damageGlobalsIndex + 1, sourceMarker: true, outputMarker: false,
        }));
        const hookSourceHeader = sourceLines.findIndex((line) => /^public function RegisterFromHook takes\b/u.test(line.trim()));
        const hookOutputHeader = outputLines.findIndex((line) => /^local function RegisterFromHook\(/u.test(line.trim()));
        const hookRange = alignment.semanticRanges.find((range) => range.id === `function-registerfromhook-${hookSourceHeader + 1}`);
        expect(hookSourceHeader).toBeGreaterThanOrEqual(0);
        expect(hookOutputHeader).toBeGreaterThanOrEqual(0);
        expect(alignment.semanticAnchors).toContainEqual(expect.objectContaining({
            id: `function-registerfromhook-${hookSourceHeader + 1}`,
            sourceLine: hookSourceHeader + 1,
            outputLine: hookOutputHeader + 1,
        }));
        expect(hookRange).toMatchObject({
            sourceMarkerStartLine: hookSourceHeader + 1,
            sourceMarkerEndLine: expect.any(Number),
            outputMarkerStartLine: expect.any(Number),
            outputMarkerEndLine: expect.any(Number),
        });
        expect(hookRange!.outputMarkerStartLine).toBeLessThan(hookOutputHeader + 1);
        expect(hookRange!.outputMarkerEndLine).toBeGreaterThan(hookOutputHeader + 1);
        for (const [operator, registration] of [
            ['runChance', "DamageTrigger:_operatorget('runChance'"],
            ['runChance=', "DamageTrigger:_operatorset('runChance'"],
        ] as const) {
            const sourceOperatorHeader = sourceLines.findIndex((line) => line.includes(`method operator ${operator} takes`));
            const outputOperatorHeader = outputLines.findIndex((line) => line.includes(registration));
            const operatorRange = alignment.semanticRanges.find((range) => range.id === `method-${operator.toLowerCase()}-${sourceOperatorHeader + 1}`);
            expect(sourceOperatorHeader).toBeGreaterThanOrEqual(0);
            expect(outputOperatorHeader).toBeGreaterThanOrEqual(0);
            expect(alignment.semanticAnchors).toContainEqual(expect.objectContaining({
                id: `method-${operator.toLowerCase()}-${sourceOperatorHeader + 1}`,
                sourceLine: sourceOperatorHeader + 1,
                outputLine: outputOperatorHeader + 1,
            }));
            expect(operatorRange).toMatchObject({
                sourceStartLine: sourceOperatorHeader + 1,
                sourceMarkerStartLine: sourceOperatorHeader + 1,
                sourceMarkerEndLine: expect.any(Number),
                outputMarkerStartLine: expect.any(Number),
                outputMarkerEndLine: expect.any(Number),
            });
            expect(operatorRange!.outputMarkerStartLine).toBeLessThan(outputOperatorHeader + 1);
            expect(operatorRange!.outputMarkerEndLine).toBeGreaterThan(outputOperatorHeader + 1);
        }
        for (const name of ['FILTER_ATTACK', 'FILTER_MELEE']) {
            const sourceDeclaration = sourceLines.findIndex((line) => new RegExp(`^\\s*public constant integer ${name}\\b`, 'u').test(line));
            const outputDeclaration = outputLines.findIndex((line) => new RegExp(`^\\s*local ${name}\\b`, 'u').test(line));
            const range = alignment.semanticRanges.find((item) => item.kind === 'global' && item.name === name.toLowerCase());
            expect(sourceDeclaration).toBeGreaterThanOrEqual(0);
            expect(outputDeclaration).toBeGreaterThanOrEqual(0);
            expect(range).toMatchObject({
                sourceStartLine: sourceDeclaration + 1, sourceEndLine: sourceDeclaration + 1,
                outputStartLine: outputDeclaration + 1, outputEndLine: outputDeclaration + 2,
            });
            expect(outputLines[outputDeclaration + 1]).toContain(`'${name}'`);
        }
        const sourceCommentLine = sourceLines.findIndex((line) => line.includes('Map makers should probably'));
        const outputCommentLine = outputLines.findIndex((line) => line.includes('Map makers should probably'));
        expect(outputCommentLine).toBeGreaterThanOrEqual(0);
        const sourceCondition = sourceLines.findIndex((line) => line.includes('if this.sourceType'));
        const outputCondition = outputLines.findIndex((line) => line.includes('if self.sourceType'));
        expect(alignment.sourceToOutput[sourceCondition]).toBe(outputCondition + 1);
        expect(alignment.sourceToOutput[sourceCommentLine]).toBe(outputCommentLine + 1);
        expect(alignment.sourceToOutput[sourceCommentLine - 1]).toBe(outputCommentLine);
        expect(alignment.sourceToOutput[sourceCommentLine - 2]).toBe(outputCommentLine - 1);
        expect(outputLines[outputCondition].match(/^\s*/u)?.[0].length)
            .toBe(sourceLines[sourceCondition].match(/^\s*/u)?.[0].length);
        const sourceStructSync = sourceLines.findIndex((line) => line.includes('static method setStructFromGUI takes'));
        const outputStructSync = outputLines.findIndex((line) => line.includes('function DamageTrigger.setStructFromGUI('));
        expect(alignment.sourceToOutput[sourceStructSync]).toBe(outputStructSync + 1);
        const sourceStructAssignment = sourceLines.findIndex((line) => line.includes('set Damage.index.damage     ='));
        const outputStructAssignment = outputLines.findIndex((line) => /Damage\.index\.damage\s*=/u.test(line));
        expect(alignment.sourceToOutput[sourceStructAssignment]).toBe(outputStructAssignment + 1);
        const sourceFilterAssignment = sourceLines.findIndex((line) => line.includes('set udg_DamageFilterSourceA ='));
        const outputFilterAssignment = outputLines.findIndex((line) => line.includes('udg_DamageFilterSourceA = 0'));
        expect(alignment.sourceToOutput[sourceFilterAssignment]).toBe(outputFilterAssignment + 1);
        const sourceToggle = sourceLines.findIndex((line) => line.includes('private method toggleAllFilters takes'));
        const outputToggle = outputLines.findIndex((line) => line.includes('function DamageTrigger:toggleAllFilters('));
        expect(alignment.sourceToOutput[sourceToggle]).toBe(outputToggle + 1);
        const sourceConfigure = alignment.semanticAnchors.find((anchor) => anchor.kind === 'method' && anchor.id.includes('-configure-'))!.sourceLine - 1;
        const outputConfigure = outputLines.findIndex((line) => /function DamageTrigger:configure\(/u.test(line));
        expect(alignment.sourceToOutput[sourceConfigure]).toBe(outputConfigure + 1);
        const sourceOperator = sourceLines.findIndex((line, index) => index > sourceToggle && line.includes('method operator filter= takes'));
        const outputOperator = outputLines.findIndex((line) => line.includes("DamageTrigger:_operatorset('filter'"));
        expect(alignment.sourceToOutput[sourceOperator]).toBe(outputOperator + 1);
        const sourceOperatorCall = sourceLines.findIndex((line, index) => index > sourceOperator && line.includes('call this.toggleAllFilters(true)'));
        const outputOperatorCall = outputLines.findIndex((line) => line.includes('self:toggleAllFilters(true)'));
        expect(alignment.sourceToOutput[sourceOperatorCall]).toBe(outputOperatorCall + 1);
        const sourceRegister = sourceLines.findIndex((line, index) => index > sourceOperator && line.includes('static method registerVerbose takes'));
        const outputRegister = outputLines.findIndex((line) => line.includes('function DamageTrigger.registerVerbose('));
        expect(alignment.sourceToOutput[sourceRegister]).toBe(outputRegister + 1);
        const sourceGetIndex = sourceLines.findIndex((line) => line.includes('method getStrIndex takes'));
        const outputGetIndex = outputLines.findIndex((line) => line.includes('function DamageTrigger.getStrIndex('));
        expect(alignment.sourceToOutput[sourceGetIndex]).toBe(outputGetIndex + 1);
        const sourceDamageStruct = sourceLines.findIndex((line, index) => index > 800 && line.trim() === 'struct Damage extends array');
        const sourceRangedField = sourceLines.findIndex((line, index) => index > sourceDamageStruct && line.includes('readonly boolean isRanged'));
        const outputRangedField = outputLines.findIndex((line) => line.includes('---@field isRanged boolean'));
        expect(alignment.sourceToOutput[sourceRangedField]).toBe(outputRangedField + 1);
        const sourceArmorGate = sourceLines.findIndex((line, index) => index > sourceRangedField && line.includes('static if USE_ARMOR_MOD then'));
        const outputArmorPierced = outputLines.findIndex((line, index) => index > outputRangedField && line.includes('---@field armorPierced number'));
        const outputArmorGate = outputLines.findIndex((line, index) => index > outputRangedField && line.trim() === 'if USE_ARMOR_MOD then');
        expect(alignment.sourceToOutput[sourceArmorGate]).toBe(outputArmorGate + 1);
        const sourceArmorPierced = sourceLines.findIndex((line, index) => index > sourceArmorGate && line.includes('real    armorPierced'));
        expect(alignment.sourceToOutput[sourceArmorPierced]).toBe(outputArmorPierced + 1);
        for (let line = 1; line < alignment.sourceToOutput.length; line += 1) {
            expect(alignment.sourceToOutput[line]).toBeGreaterThanOrEqual(alignment.sourceToOutput[line - 1]);
        }
        try {
            luaparse.parse(output, { luaVersion: '5.2' });
        } catch (error) {
            const line = Number((error as { line?: number }).line ?? 1);
            const lines = output.split(/\r?\n/);
            throw new Error(`${String(error)}\n${lines.slice(Math.max(0, line - 8), line + 3).join('\n')}`);
        }

        const withoutEmmy = transcompile(source, {
            spacing: 4,
            config: { ...config, includeEmmy: false },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never);
        expect(withoutEmmy).not.toContain('---@');
    });
});
