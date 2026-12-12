import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { alignSourceLines } from '../src/editor/sourceAlignment.ts';
import { compileSource } from '../src/parsing-modules/compiler.ts';

describe('source and output line alignment', () => {
    it('marks Emmy-expanded functions as one semantic range and leaves one-to-one functions clear', () => {
        const alignment = alignSourceLines(
            'function Expanded takes integer count returns nothing\n    call Ping()\nendfunction\nfunction Plain takes nothing returns nothing\nendfunction',
            '---@param count integer\n---@return nothing\nfunction Expanded(count)\n    Ping()\nend\nfunction Plain()\nend',
        );
        expect(alignment.semanticRanges).toHaveLength(1);
        expect(alignment.semanticRanges[0]).toMatchObject({
            kind: 'function', name: 'expanded', sourceStartLine: 1, sourceEndLine: 3,
            outputStartLine: 1, outputEndLine: 5,
            sourceMarkerStartLine: 1, sourceMarkerEndLine: 3,
            outputMarkerStartLine: 1, outputMarkerEndLine: 5,
        });
        expect(alignment.semanticAnchors).toContainEqual({ id: 'function-expanded-1', kind: 'function', sourceLine: 1, outputLine: 3 });
        expect(alignment.semanticAnchors).toContainEqual({ id: 'function-plain-4', kind: 'function', sourceLine: 4, outputLine: 6 });
    });

    it('anchors a Zinc module implementation to its Lua call and methods to their function headers', () => {
        const source = [
            'struct retrofade {',
            '    module RetroTimerModule;',
            '    static method CamCheck(real x) -> boolean {',
            '        return true;',
            '    }',
            '}',
        ].join('\n');
        const output = [
            'retrofade = Struct()',
            "vJass.implement('RetroTimerModule', '', retrofade)",
            '---@return boolean',
            'function retrofade.CamCheck(x)',
            '    return true',
            'end',
        ].join('\n');
        const alignment = alignSourceLines(source, output);
        const moduleRange = alignment.semanticRanges.find((range) => range.kind === 'module');
        const methodRange = alignment.semanticRanges.find((range) => range.kind === 'method' && range.name === 'camcheck');

        expect(moduleRange).toMatchObject({ sourceStartLine: 2, outputStartLine: 2, sourceAnchorLine: 2, outputAnchorLine: 2 });
        expect(alignment.sourceToOutput[1]).toBe(2);
        expect(methodRange).toMatchObject({
            sourceStartLine: 3, outputStartLine: 3, outputAnchorLine: 4, outputEndLine: 6,
            sourceMarkerStartLine: 3, sourceMarkerEndLine: 5,
            outputMarkerStartLine: 3, outputMarkerEndLine: 6,
        });
        expect(alignment.semanticAnchors).toContainEqual({ id: 'method-camcheck-3', kind: 'method', sourceLine: 3, outputLine: 4 });
    });

    it('keeps long function body scroll mappings progressing through emitted lines', () => {
        const source = [
            'function LongExample takes nothing returns nothing',
            ...Array.from({ length: 60 }, (_, index) => `    call BJDebugMsg("row ${index}")`),
            'endfunction',
        ].join('\n');
        const output = [
            'function LongExample()',
            ...Array.from({ length: 60 }, (_, index) => `    BJDebugMsg("row ${index}")`),
            'end',
        ].join('\n');
        const alignment = alignSourceLines(source, output);

        expect(alignment.sourceToOutput[59]).toBe(60);
        expect(alignment.sourceToOutput[61]).toBe(62);
    });

    it('maps generated library setup and marks the omitted globals delimiter on the source side', () => {
        const output = "OnInit('Demo', function()\n    Require.optional 'Other'\n    local SCOPE_PREFIX = 'Demo__'\n    local FLAG = true\nend)";
        const alignment = alignSourceLines(
            'library Demo requires optional Other\nglobals\n    private constant boolean FLAG = true\nendglobals\nendlibrary',
            output,
        );
        expect(alignment.semanticRanges).toContainEqual(expect.objectContaining({
            kind: 'library', sourceStartLine: 1, sourceEndLine: 1, outputStartLine: 1, outputEndLine: 3,
        }));
        expect(alignment.semanticRanges).toContainEqual(expect.objectContaining({
            kind: 'globals', sourceStartLine: 2, sourceEndLine: 2, sourceMarker: true, outputMarker: false,
        }));
        const libraryAnchor = alignment.semanticAnchors.find((anchor) => anchor.kind === 'library');
        expect(output.split('\n')[libraryAnchor!.outputLine - 1]).toContain("OnInit('Demo'");
    });

    it('maps public global aliases as one source declaration to two Lua lines', () => {
        const source = [
            'library Demo',
            'globals',
            '    public constant integer FILTER_ATTACK = 1',
            'endglobals',
            '    public struct retrofade',
            '    endstruct',
            'endlibrary',
        ].join('\n');
        const output = [
            "OnInit('Demo', function()",
            'local FILTER_ATTACK = 1',
            "_G[SCOPE_PREFIX .. 'FILTER_ATTACK'] = FILTER_ATTACK",
            'retrofade = Struct()',
            "_G[SCOPE_PREFIX .. 'retrofade'] = retrofade",
            'end)',
        ].join('\n');
        const alignment = alignSourceLines(source, output);
        const range = alignment.semanticRanges.find((item) => item.kind === 'global' && item.name === 'filter_attack');
        const structAnchor = alignment.semanticAnchors.find((item) => item.kind === 'struct' && item.id.startsWith('struct-retrofade-'));

        expect(range).toMatchObject({
            sourceStartLine: 3, sourceEndLine: 3,
            outputStartLine: 2, outputEndLine: 3,
            sourceMarkerStartLine: 3, sourceMarkerEndLine: 3,
            outputMarkerStartLine: 2, outputMarkerEndLine: 3,
        });
        expect(alignment.sourceToOutput[2]).toBe(2);
        expect(alignment.outputToSource[1]).toBe(3);
        expect(alignment.outputToSource[2]).toBe(3);
        expect(structAnchor?.outputLine).toBe(4);
        expect(alignment.sourceToOutput[4]).toBe(structAnchor?.outputLine);
    });

    it('marks removed Zinc boundary directives as source-only anchors', () => {
        const alignment = alignSourceLines('//! zinc\nlibrary Demo {\n}\n//! endzinc', 'OnInit(\'Demo\', function()\nend)');
        expect(alignment.semanticRanges.filter((range) => range.kind === 'directive').map((range) => range.name)).toEqual(['//! zinc', '//! endzinc']);
        expect(alignment.semanticRanges.filter((range) => range.kind === 'directive').every((range) => range.sourceMarker && range.outputMarker === false)).toBe(true);
    });

    it('anchors corresponding lines inside preserved vJASS block comments', () => {
        const source = [
            'function Run takes nothing returns nothing',
            '    /*',
            '      Map makers should retain this comment indent',
            '    */',
            '    call BJDebugMsg("done")',
            'endfunction',
        ].join('\n');
        const output = [
            'function Run()',
            '    --[[',
            '      Map makers should retain this comment indent',
            '    ]]',
            '    BJDebugMsg("done")',
            'end',
        ].join('\n');
        const alignment = alignSourceLines(source, output);

        expect(alignment.sourceToOutput[2]).toBe(3);
        expect(alignment.outputToSource[2]).toBe(3);
    });

    it('treats novjass regions as documentation on both sides of the alignment', () => {
        const alignment = alignSourceLines(
            [
                '//! novjass',
                'struct DamageTrigger extends array',
                '    method operator filter= takes integer filter returns nothing',
                '    endmethod',
                '//! endnovjass',
                'struct DamageTrigger extends array',
                '    method getStrIndex takes nothing returns integer',
                '    endmethod',
                'endstruct',
            ].join('\n'),
            [
                '-- //! novjass',
                '-- struct DamageTrigger extends array',
                '--     method operator filter= takes integer filter returns nothing',
                '--     endmethod',
                '-- //! endnovjass',
                'DamageTrigger = Struct()',
                'function DamageTrigger:getStrIndex()',
                'end',
            ].join('\n'),
        );

        expect(alignment.sourceToOutput[6]).toBe(7);
    });

    it('matches equivalent code after generated annotations shift output lines', () => {
        const source = `library Demo
function Run takes nothing returns nothing
    call Ping()
endfunction
endlibrary`;
        const output = `LIBRARY_Demo = true
---@type fun()
function Run()
    Ping()
end
--Conversion by vJass2Lua`;
        const alignment = alignSourceLines(source, output);

        expect(alignment.sourceToOutput[1]).toBe(3);
        expect(alignment.sourceToOutput[2]).toBe(4);
        expect(alignment.outputToSource[3]).toBe(3);
    });

    it('keeps the mapping monotonic when source-only lines are removed', () => {
        const alignment = alignSourceLines(
            'library Demo\nfunction Run takes nothing returns nothing\n    call Ping()\nendfunction\nendlibrary',
            'function Run()\n    Ping()\nend',
        );

        expect(alignment.sourceToOutput[2]).toBe(2);
        expect(alignment.sourceToOutput[3]).toBe(3);
        expect(alignment.sourceToOutput[4]).toBe(3);
    });

    it('anchors an interface declaration to its generated Lua binding', () => {
        const alignment = alignSourceLines(
            'interface projectileinterface\nendinterface',
            '---@class projectileinterface:function --\nlocal projectileinterface = vJass.interface(true) ---@class projectileinterface',
        );

        expect(alignment.sourceToOutput[0]).toBe(2);
        expect(alignment.outputToSource[1]).toBe(1);
    });

    it('keeps scrolling aligned through methods inside an emitted interface comment', () => {
        const alignment = alignSourceLines(
            [
                'interface projectileinterface',
                '// documentation',
                '    method onStart takes nothing returns nothing defaults nothing',
                '    method onFinish takes nothing returns nothing defaults nothing',
                'endinterface',
            ].join('\n'),
            [
                'local projectileinterface = vJass.interface(true) ---@class projectileinterface',
                '--[[// documentation',
                '    method onStart takes nothing returns nothing defaults nothing',
                '    method onFinish takes nothing returns nothing defaults nothing',
                ']]',
            ].join('\n'),
        );

        expect(alignment.semanticAnchors).toContainEqual(expect.objectContaining({
            kind: 'interface', sourceLine: 1, outputLine: 1,
        }));
        expect(alignment.semanticAnchors).toContainEqual(expect.objectContaining({
            kind: 'method', sourceLine: 3, outputLine: 3,
        }));
        expect(alignment.semanticAnchors).toContainEqual(expect.objectContaining({
            kind: 'method', sourceLine: 4, outputLine: 4,
        }));
    });

    it('anchors a struct declaration to its generated Struct binding', () => {
        const alignment = alignSourceLines(
            'struct projectile extends projectilegroup\n    method launch takes nothing returns nothing\n    endmethod\nendstruct',
            '---@class projectile: projectilegroup\nprojectile = Struct(projectilegroup) ---@class projectile\nfunction projectile:launch()\nend',
        );

        expect(alignment.sourceToOutput[0]).toBe(2);
        expect(alignment.sourceToOutput[1]).toBe(3);
    });

    it('matches local declarations after vJASS types are removed', () => {
        const alignment = alignSourceLines(
            'function Run takes nothing returns nothing\n    local integer indexOfLast = 0\n    set indexOfLast = indexOfLast + 1\nendfunction',
            'function Run()\n    local indexOfLast = 0 ---@type integer\n    indexOfLast = indexOfLast + 1\nend',
        );

        expect(alignment.sourceToOutput[1]).toBe(2);
        expect(alignment.sourceToOutput[2]).toBe(3);
    });

    it('anchors same-named methods to the struct they belong to', () => {
        const alignment = alignSourceLines(
            'struct first\n    method remove takes nothing returns nothing\n    endmethod\nendstruct\nstruct projectilegroup\n    method remove takes nothing returns nothing\n        local integer indexOfLast = 0\n    endmethod\nendstruct',
            'first = Struct()\nfunction first:remove()\nend\nprojectilegroup = Struct()\nfunction projectilegroup:remove()\nlocal indexOfLast = 0 ---@type integer\nend',
        );

        expect(alignment.sourceToOutput[5]).toBe(5);
        expect(alignment.sourceToOutput[6]).toBe(6);
    });

    it('keeps Custom Projectiles remove-body lines aligned with generated Lua', () => {
        const source = readFileSync('benchmarks/vJass/CustomProjectiles.j', 'utf8');
        const vector = readFileSync('benchmarks/vJass/dependencies/vector.j', 'utf8');
        const result = compileSource(source, { includeEmmy: true, preserveAssignmentAlignment: true, useAlias: true }, [vector]);
        const sourceLines = source.split(/\r?\n/u);
        const outputLines = result.code.split(/\r?\n/u);
        const alignment = alignSourceLines(source, result.code);
        const sourceMethod = sourceLines.findIndex((line) => /method\s+remove\b/iu.test(line));
        const outputMethod = outputLines.findIndex((line) => /^function\s+projectilegroup:remove\b/u.test(line.trim()));
        const sourceCondition = sourceLines.findIndex((line) => /if\s+indexOfLast\s*<\s*1\s+then/iu.test(line));
        const outputCondition = outputLines.findIndex((line) => /^if\s+indexOfLast\s*<\s*1\s+then/iu.test(line.trim()));

        expect(sourceMethod).toBeGreaterThanOrEqual(0);
        expect(outputMethod).toBeGreaterThanOrEqual(0);
        expect(sourceCondition).toBeGreaterThanOrEqual(0);
        expect(outputCondition).toBeGreaterThanOrEqual(0);
        expect(alignment.sourceToOutput[sourceMethod]).toBe(outputMethod + 1);
        expect(alignment.sourceToOutput[sourceCondition]).toBe(outputCondition + 1);
    });
});
