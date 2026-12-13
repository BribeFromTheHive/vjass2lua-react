import { describe, expect, it } from 'vitest';
import { compileJassLines } from '../src/parsing-modules/syntax/lineCompiler.ts';
import { canCompileJassLines } from '../src/parsing-modules/syntax/lineCompiler.ts';
import { parseProgram } from '../src/parsing-modules/syntax/containerParser.ts';
import { compileSource, compileSources } from '../src/parsing-modules/compiler.ts';
import { transcompile } from '../src/parsing-modules/transcompile.ts';
import customProjectiles from '../benchmarks/vJass/CustomProjectiles.j?raw';

describe('line-oriented JASS compiler', () => {
    it('preserves multiline vJASS block comments, source indentation, and inline spacing', () => {
        const source = [
            'library CommentDemo',
            'function Run takes nothing returns nothing',
            '    /*',
            '      Map makers should retain this comment indent',
            '      including the second line',
            '    */',
            '    call BJDebugMsg("done") /*     Inline note',
            '        continues here',
            '    */',
            'endfunction',
            'endlibrary',
        ].join('\n');
        const result = compileSource(source);

        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('--[[\n      Map makers should retain this comment indent\n      including the second line\n    ]]');
        expect(result.code).toContain('BJDebugMsg("done") --[[   Inline note\n        continues here\n    ]]');
        expect(result.code).not.toContain('-- Map makers');
    });

    it('shares definitions across a batch while keeping errors with their source', () => {
        const [consumer, definitions, invalid] = compileSources([
            '//! runtextmacro DECLARE()',
            '//! textmacro DECLARE\nfunction Shared takes nothing returns nothing\nendfunction\n//! endtextmacro',
            'function Broken takes nothing returns nothing\nPing()\nendfunction',
        ]);
        expect(consumer.code).toContain('function Shared()');
        expect(definitions.code.trim()).toBe('');
        expect(invalid.fatalDiagnostics).toContain("JASS function calls must use 'call' at line 2");
    });
    it('folds library static branches and emits flags only for surviving references', () => {
        const source = `library Main
function Run takes nothing returns nothing
    static if LIBRARY_Dep then
        call Present()
    elseif LIBRARY_Missing then
        call Absent()
    else
        call Fallback()
    endif
endfunction
endlibrary`;
        const dependency = 'library Dep\nendlibrary';
        const result = compileSource(source, {}, [dependency]);
        expect(result.fatalDiagnostics).toEqual([]);
        expect(result.code).toContain('    Present()');
        expect(result.code).toContain('-- call Absent()');
        expect(result.code).toContain('-- call Fallback()');
        expect(result.code).not.toContain('LIBRARY_');
        expect(compileSource(source).code).toContain('-- call Present()');
        expect(compileSource(dependency, {}, [source]).code).not.toContain('LIBRARY_Dep');
        const runtimeUse = source.replace('static if', 'if');
        expect(compileSource(dependency, {}, [runtimeUse]).code).toContain('LIBRARY_Dep = true');
    });

    it('expands shared raw textmacros and resolves modules from other sources', () => {
        const source = `library Demo
struct Example
    implement Shared
endstruct
//! runtextmacro MAKE_READER("ReadPrefix")
endlibrary`;
        const peer = `module Shared
    integer value = 12
endmodule
//! textmacro MAKE_READER takes NAME
function $NAME$ takes nothing returns string
    return SCOPE_PREFIX
endfunction
//! endtextmacro`;
        const result = compileSource(source, {}, [peer]);
        expect(result.fatalDiagnostics).toEqual([]);
        expect(result.code).toContain("local SCOPE_PREFIX = 'Demo_'");
        expect(result.code).not.toContain('local SCOPE_PRIVATE');
        expect(result.code).toContain("vJass.implement('Shared', '', Example)");
        expect(result.code).toContain('function ReadPrefix()');
        expect(compileSource(source).fatalDiagnostics).toContain('Unresolved textmacro MAKE_READER');
    });

    it.each(['Ping()', 'this.ping()', '.ping()', 'items[index].ping()', 'debug this.ping()'])(
        'requires call before a standalone JASS invocation: %s', (statement) => {
            const source = `struct Demo
                method invoke takes nothing returns nothing
                    ${statement}
                endmethod
            endstruct`;
            const result = compileSource(source);
            expect(result.fatalDiagnostics).toContain("JASS function calls must use 'call' at line 3");
            expect(result.code).toBe(source);
        },
    );

    it('requires a function invocation after call', () => {
        const result = compileSource('function Demo takes nothing returns nothing\ncall value\nendfunction');
        expect(result.fatalDiagnostics).toContain("JASS 'call' must be followed by a function call at line 2");
    });

    it.each(["''", "'AB'", "'ABC'", "'ABCDE'"])('rejects invalid rawcode %s before Lua emission', (literal) => {
        const source = `globals\ninteger value = ${literal}\nendglobals`;
        const result = compileSource(source);
        expect(result.fatalDiagnostics).toContain('JASS character literals must contain exactly 1 or 4 ASCII characters at line 2');
        expect(result.code).toBe(source);
    });

    it('compiles integer locals and boolean returns', () => {
        const source = [
            'function foo takes integer i returns boolean',
            '    local integer j = i / 2',
            '    return j == 1',
            'endfunction',
        ].join('\n');

        expect(compileJassLines(source)).toBe([
            '---@param i integer',
            '---@return boolean',
            'function foo(i)',
            '    local j = i // 2',
            '    return j == 1',
            'end',
        ].join('\n'));
    });

    it('preserves whitespace before variable assignment operators when enabled', () => {
        const source = [
            'globals',
            '    integer shortName    = 1',
            '    integer longerName   = 2',
            'endglobals',
            'function values takes nothing returns nothing',
            '    local integer shortLocal   = 3',
            '    local integer longerLocal  = 4',
            'endfunction',
        ].join('\n');

        const code = compileSource(source, { preserveAssignmentAlignment: true }).code;
        const alignedGlobals = code.split('\n').filter((line) => /(?:shortName|longerName)\s+=/u.test(line));
        const alignedLocals = code.split('\n').filter((line) => /local\s+(?:shortLocal|longerLocal)\s+=/u.test(line));
        expect(new Set(alignedGlobals.map((line) => line.indexOf('='))).size).toBe(1);
        expect(new Set(alignedLocals.map((line) => line.indexOf('='))).size).toBe(1);

        const singleLocal = compileSource('function sample takes nothing returns nothing\n    local integer i = 0\nendfunction', {
            preserveAssignmentAlignment: true,
        }).code;
        expect(singleLocal).toContain('local         i = 0');
    });

    it('keeps global declarations aligned with their source indentation inside a library', () => {
        const code = compileSource([
            'library Demo',
            'globals',
            '    private constant boolean FLAG = true',
            'endglobals',
            'endlibrary',
        ].join('\n')).code;
        expect(code).toContain("OnInit('Demo', function()");
        expect(code).toContain('    local FLAG = true');
        expect(code).not.toContain('\nlocal FLAG');
    });

    it('lowers private keyword forward declarations to local Lua variables', () => {
        const code = compileSource([
            'library Example',
            'globals',
            '    private keyword ForwardType',
            'endglobals',
            'struct ForwardType extends array',
            'endstruct',
            'endlibrary',
        ].join('\n')).code;
        const declaration = code.indexOf('    local ForwardType');
        const definition = code.indexOf('ForwardType = Struct()');

        expect(declaration).toBeGreaterThanOrEqual(0);
        expect(definition).toBeGreaterThan(declaration);
        expect(code).not.toContain('local ForwardType = Struct()');
    });

    it('places Emmy type hints beside their variable assignments', () => {
        const code = compileSource(`globals
    real SETTING__timeout = 0.03
endglobals
function initialize takes nothing returns nothing
    local integer projectileCount = 2
endfunction`, {
            includeEmmy: true,
            preserveAssignmentAlignment: true,
        }).code;

        expect(code).toContain('SETTING__timeout      = 0.03 ---@type number');
        expect(code).toContain('local         projectileCount = 2 ---@type integer');
    });

    it('does not emit redundant nil assignments for uninitialized locals or private globals', () => {
        const code = compileSource(`library Example
globals
    private projectile projRef
endglobals
function use takes nothing returns nothing
    local integer count
endfunction
endlibrary`).code;
        expect(code).toContain('local projRef');
        expect(code).toContain('local count');
        expect(code).not.toContain('projRef = nil');
        expect(code).not.toContain('count = nil');
    });

    it('declares uninitialized globals for LuaLS without leaving a detached Emmy type', () => {
        const source = `globals
    integer pendingDamage
endglobals`;
        const code = compileSource(source, { includeEmmy: true }).code;
        const withoutEmmy = compileSource(source, { includeEmmy: false }).code;

        expect(code).toContain('pendingDamage = nil ---@type integer');
        expect(code).not.toMatch(/^\s*---@type integer\s*$/mu);
        expect(withoutEmmy).toContain('pendingDamage = nil');
        expect(withoutEmmy).not.toContain('---@type');
    });

    it('compiles structured conditionals without matching a whole block', () => {
        const source = [
            'function choose takes integer value returns integer',
            '    if value != 0 then',
            '        return value',
            '    else',
            '        return 1',
            '    endif',
            'endfunction',
        ].join('\n');

        expect(compileJassLines(source)).toBe([
            '---@param value integer',
            '---@return integer',
            'function choose(value)',
            '    if value ~= 0 then',
            '        return value',
            '    else',
            '        return 1',
            '    end',
            'end',
        ].join('\n'));
    });

    it('does not rewrite numeric addition as string concatenation', () => {
        const source = [
            'function add takes integer a, integer b returns integer',
            '    return a + b',
            'endfunction',
        ].join('\n');

        expect(compileJassLines(source)).toContain('---@param a integer');
        expect(compileJassLines(source)).toContain('---@param b integer');
        expect(compileJassLines(source)).toContain('---@return integer');
        expect(compileJassLines(source)).toContain('return a + b');
        expect(compileJassLines(source)).not.toContain('return a .. b');
    });

    it('rewrites string concatenation while protecting numeric addition', () => {
        const source = [
            'function text takes string value returns string',
            '    return value + "!"',
            'endfunction',
        ].join('\n');

        expect(compileJassLines(source)).toContain('---@param value string');
        expect(compileJassLines(source)).toContain('---@return string');
        expect(compileJassLines(source)).toContain('return value .. "!"');

        const arraySource = [
            'function values takes integer array values returns nothing',
            'endfunction',
        ].join('\n');
        expect(compileJassLines(arraySource)).toContain('---@param values integer[]');
    });

    it('stress-tests typed concatenation and division across locals, assignments, returns, and globals', () => {
        const source = [
            'globals',
            '    integer globalHalf = 7 / 2',
            '    real realRatio = 7 / 2',
            '    string globalText = "global:" + globalHalf',
            'endglobals',
            'function mixed takes integer i, real r, string prefix, string suffix returns string',
            '    local integer half = i / 2',
            '    local real ratio = r / 2',
            '    local string left = prefix + i',
            '    local string right = i + suffix',
            '    set half = half / 2',
            '    return left + right + "!"',
            'endfunction',
        ].join('\n');

        const output = compileJassLines(source);
        expect(output).toContain('globalHalf = 7 // 2');
        expect(output).toContain('realRatio = 7 / 2');
        expect(output).toContain('globalText = "global:" .. globalHalf');
        expect(output).toContain('local half = i // 2');
        expect(output).toContain('local ratio = r / 2');
        expect(output).toContain('local left = prefix .. i');
        expect(output).toContain('local right = i .. suffix');
        expect(output).toContain('half = half // 2');
        expect(output).toContain('return left .. right .. "!"');
    });

    it('keeps vJASS containers on the feature-specific compiler path', () => {
        expect(canCompileJassLines('library Example\nendlibrary')).toBe(false);
        expect(canCompileJassLines('function foo takes nothing returns nothing\nendfunction')).toBe(true);
    });

    it('builds a typed container tree instead of flattening all blocks into text', () => {
        const source = [
            'library Game initializer Init requires Core',
            '    scope Empty',
            '    endscope',
            '    struct UnitData',
            '        integer value',
            '    endstruct',
            '    module HasValue',
            '        method get takes nothing returns integer',
            '        endmethod',
            '    endmodule',
            '    function Init takes nothing returns nothing',
            '    endfunction',
            'endlibrary',
            '//! textmacro MakeValue takes NAME',
            'set $NAME = 1',
            '//! endtextmacro',
        ].join('\n');

        const program = parseProgram(source);
        expect(program.diagnostics).toEqual([]);
        expect(program.children.map(({ kind }) => kind)).toEqual(['library', 'textmacro']);
        expect(program.children[0].children.map(({ kind }) => kind)).toEqual([
            'scope', 'struct', 'module', 'function',
        ]);
        expect(program.children[0].children[2].children.map(({ kind }) => kind)).toEqual(['method']);
        expect(program.children[0].children[1].body).toContain('integer value');
        expect(program.children[0].children[0].body).toBe('    ');
        expect(program.children[1].header).toContain('textmacro MakeValue');
    });

    it('parses Custom Projectiles interface signatures without leaving the library open', () => {
        const program = parseProgram(customProjectiles);
        expect(program.diagnostics).not.toContain(expect.stringContaining('Unclosed library'));
        expect(program.children.map(({ kind }) => kind)).toEqual(['library']);
        expect(program.children[0].children.some(({ kind }) => kind === 'interface')).toBe(true);
    });

    it('does not close a struct on keywords inside strings or comments', () => {
        const source = [
            'struct Example',
            '    string text = "endstruct"',
            '    // endstruct is only a comment',
            'endstruct',
        ].join('\n');

        const program = parseProgram(source);
        expect(program.diagnostics).toEqual([]);
        expect(program.children).toHaveLength(1);
        expect(program.children[0].body).toContain('"endstruct"');
    });

    it('selects the structural line compiler only for a valid ordinary JASS unit', () => {
        const ordinary = compileSource('function foo takes nothing returns nothing\nendfunction');
        expect(ordinary.processor).toBe('ast');
        expect(ordinary.code).toContain('function foo()\nend');

        const vjass = compileSource('library Broken\nfunction foo takes nothing returns nothing');
        expect(vjass.processor).toBe('unsupported');
        expect(vjass.diagnostics).toEqual([
            'Unclosed library at line 1',
            'Unclosed function at line 2',
        ]);
    });

    it('rejects private globals outside a library or scope before emitting Lua', () => {
        const result = compileSource([
            'globals',
            'private integer i',
            'endglobals',
        ].join('\n'));

        expect(result.fatalDiagnostics).toContain("'private' globals are only valid inside a library or scope at line 2");
        expect(result.code).toContain('private integer i');
    });

    it('requires explicit set and call statements in JASS functions', () => {
        const result = compileSource([
            'function invalid takes nothing returns nothing',
            '    value = 1',
            '    DoThing()',
            'endfunction',
        ].join('\n'));

        expect(result.fatalDiagnostics).toContain("JASS assignments must use 'set' at line 2");
        expect(result.fatalDiagnostics).toContain("JASS function calls must use 'call' at line 3");
        expect(() => transcompile([
            'function invalid takes nothing returns nothing',
            '    value = 1',
            'endfunction',
        ].join('\n'), {
            spacing: 4,
            config: { useAlias: false },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never)).toThrow("JASS assignments must use 'set'");
    });

    it('routes AST-capable source through the public transcompile entry point', () => {
        const output = transcompile([
            'function add takes integer a, integer b returns integer',
            '    return a + b',
            'endfunction',
        ].join('\n'), {
            spacing: 4,
            config: { useAlias: false },
            isConverted: { current: false },
            prevText: { current: '' },
        } as never);

        expect(output).toContain('---@param a integer');
        expect(output).toContain('function add(a, b)');
        expect(output).toContain('return a + b');
    });

    it('recursively compiles library and scope containers through the AST', () => {
        const result = compileSource([
            'library Game initializer Init requires Core, optional Extras',
            '    private function Init takes integer value returns boolean',
            '        return value == 1',
            '    endfunction',
            'endlibrary',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.code).toContain("OnInit('Game', function()");
        expect(result.code).toContain("Require 'Core'");
        expect(result.code).toContain("Require.optional 'Extras'");
        expect(result.code).toContain('---@param value integer');
        expect(result.code).toContain('local function Init(value)');
    });

    it('compiles struct fields and methods through the AST', () => {
        const result = compileSource([
            'struct Counter',
            '    integer value',
            '    method get takes nothing returns integer',
            '        return this.value',
            '    endmethod',
            'endstruct',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.code).toContain('Counter = Struct() ---@class Counter');
        expect(result.code).toContain('---@field value integer');
        expect(result.code).toContain('---@param self Counter');
        expect(result.code).toContain('function Counter:get()');
        expect(result.code).toContain('return self.value');
        expect(result.code).not.toContain('local _ENV =');
    });

    it('rewrites implicit struct and module members to explicit self references', () => {
        const result = compileSource([
            'struct Counter',
            '    integer value',
            '    string label',
            '    method update takes integer amount returns integer',
            '        set value = value / 2',
            '        set label = label + value',
            '        return value + amount',
            '    endmethod',
            'endstruct',
            'module HasCount',
            '    integer count',
            '    method increment takes nothing returns integer',
            '        set count = count + 1',
            '        return count',
            '    endmethod',
            'endmodule',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.code).toContain('self.value = self.value // 2');
        expect(result.code).toContain('self.label = self.label .. self.value');
        expect(result.code).toContain('return self.value + amount');
        expect(result.code).toContain('self.count = self.count + 1');
        expect(result.code).toContain('return self.count');
        expect(result.code).not.toContain('local _ENV =');
    });

    it('compiles modules, implements, interfaces, and textmacro expansions through the AST', () => {
        const result = compileSource([
            'module HasValue',
            '    method get takes nothing returns integer',
            '        return 1',
            '    endmethod',
            'endmodule',
            'struct Counter',
            '    implement HasValue',
            'endstruct',
            'interface Comparable',
            'endinterface',
            '//! textmacro DECLARE takes NAME',
            'function $NAME$ takes nothing returns nothing',
            'endfunction',
            '//! endtextmacro',
            '//! runtextmacro DECLARE(Init)',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.code).toContain("vJass.module('HasValue'");
        expect(result.code).toContain("vJass.implement('HasValue'");
        expect(result.code).toContain('local Comparable = vJass.interface(true)');
        expect(result.code).toContain('function Init()');
        expect(result.code).not.toContain('textmacro DECLARE');
    });

    it('emits function interfaces as EmmyLua declarations', () => {
        const result = compileSource('function interface Callback takes integer value returns boolean');

        expect(result.processor).toBe('ast');
        expect(result.code).toContain('---@class Callback:function --');
    });

    it('emits index operators through the AST without a dynamic environment', () => {
        const result = compileSource([
            'struct Value',
            '    method operator [] takes integer index returns integer',
            '        return index',
            '    endmethod',
            'endstruct',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.fatalDiagnostics).toEqual([]);
        expect(result.code).toContain("rawset(Value, '_getindex', function(self, index)");
        expect(result.code).not.toContain('_ENV');
    });

    it('preserves the function keyword for scoped functions', () => {
        const { code } = compileSource([
            'library Demo',
            'public function RegisterFromHook takes trigger whichTrig returns nothing',
            '    call DoThing(whichTrig)',
            'endfunction',
            'endlibrary',
        ].join('\n'));

        expect(code).toContain('local function RegisterFromHook');
        expect(code).toContain("_G[SCOPE_PREFIX .. 'RegisterFromHook'] = RegisterFromHook");
    });

    it('emits standard EmmyLua parameter and return annotations for vJASS functions', () => {
        const { code: output } = compileSource([
            'function foo takes integer i, string message returns boolean',
            '    return i == 1',
            'endfunction',
        ].join('\n'), { useAlias: false });

        expect(output).toContain('---@param i integer');
        expect(output).toContain('---@param message string');
        expect(output).toContain('---@return boolean');
    });

    it('expands split textmacros before Lua syntax validation', () => {
        const { code: output, fatalDiagnostics } = compileSource([
            '--! textmacro OPEN_BLOCK',
            'if enabled then',
            '--! endtextmacro',
            '--! textmacro CLOSE_BLOCK',
            'endif',
            '--! endtextmacro',
            'function Check takes nothing returns nothing',
            '--! runtextmacro OPEN_BLOCK()',
            'call CheckSomething()',
            '--! runtextmacro CLOSE_BLOCK()',
            'endfunction',
        ].join('\n'));

        expect(fatalDiagnostics).toEqual([]);
        expect(output).toContain('if enabled then');
        expect(output).not.toContain('vJass.textmacro');
        expect(output).not.toContain('runtextmacro');
    });

    it('preserves unresolved optional textmacros for other map modules', () => {
        const { code: output } = compileSource('--! runtextmacro optional SHARED_MACRO(foo)');

        expect(output).toContain('vJass.runtextmacro("SHARED_MACRO", foo)');
    });

    it('lowers common brace-based Zinc before compiling through the AST', () => {
        const result = compileSource([
            '//! zinc',
            'function add(int a, int b) -> int {',
            '    if (a && b) {',
            '        return a + b;',
            '    }',
            '    return 0;',
            '}',
            '//! endzinc',
        ].join('\n'));

        expect(result.processor).toBe('ast');
        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('---@param a integer');
        expect(result.code).toContain('---@param b integer');
        expect(result.code).toContain('function add(a, b)');
        expect(result.code).toContain('if a and b then');
        expect(result.code).toContain('return a + b');
    });

    it('does not add compiler indentation before standalone Zinc block comments', () => {
        const source = [
            '//! zinc',
            'library RetroFade {',
            '/*',
            ' * The current fade-functional settings.',
            ' */',
            'real DURATION = 1.0;',
            '}',
            '//! endzinc',
        ].join('\n');
        const result = compileSource(source);
        expect(result.diagnostics).toEqual([]);
        expect(result.code).toContain('\n--[[\n * The current fade-functional settings.\n ]]');
        expect(result.code).not.toContain('\n    --[[');
    });
});
