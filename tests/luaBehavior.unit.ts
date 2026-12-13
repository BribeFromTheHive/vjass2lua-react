import { readFileSync } from 'node:fs';
import { lua, lauxlib, lualib, to_luastring, to_jsstring } from 'fengari';
import { expect, it } from 'vitest';
import { compileSource } from '../src/parsing-modules/compiler.ts';

const runtimePlugin = new URL('../benchmarks/fixtures/RuntimePlugin.lua', import.meta.url);
// Model only the scheduler handoff the plugin uses to allow registrations.
const scheduler = `
    function OnInit(name, callback)
        if callback then
            plugin = coroutine.create(callback)
            assert(coroutine.resume(plugin, {optionally = function() end}))
        elseif name == "Init vJass Modules and Structs" then
            coroutine.yield()
        end
    end
`;

const runLua = (...chunks: string[]) => {
    const state = lauxlib.luaL_newstate();
    lualib.luaL_openlibs(state);
    try {
        for (const chunk of chunks) {
            if (lauxlib.luaL_dostring(state, to_luastring(chunk)) !== lua.LUA_OK) {
                throw new Error(to_jsstring(lua.lua_tostring(state, -1)));
            }
        }
    } finally {
        lua.lua_close(state);
    }
};

const compile = (source: string) => {
    const result = compileSource(source);
    expect(result.processor).toBe('ast');
    expect(result.diagnostics).toEqual([]);
    return result.code;
};

it('preserves independent integer array defaults', () => {
    const code = compile(`globals
        integer array first
        integer array second
    endglobals`);
    expect(code).toContain('first = __jarray(0)');
    runLua('function __jarray(default) return setmetatable({}, {__index = function() return default end}) end', code, `
        assert(first[0] == 0 and second[0] == 0)
        first[0] = 9
        assert(first[0] == 9 and second[0] == 0 and first[1] == 0)
    `);
});

it('emits an LLS-visible nil declaration without retaining an _G key', () => {
    const result = compileSource(`globals
        integer pendingDamage
    endglobals`, { includeEmmy: true });
    expect(result.processor).toBe('ast');
    expect(result.diagnostics).toEqual([]);
    expect(result.code).toContain('pendingDamage = nil ---@type integer');

    runLua(result.code, `assert(pendingDamage == nil)
        assert(rawget(_G, 'pendingDamage') == nil)`);
});

it('injects quoted macro tokens into API names without splitting quoted commas', () => {
    const code = compile(`//! textmacro DECLARE takes NAME, EXPRESSION
    function get$NAME$ takes nothing returns integer
        return $EXPRESSION$
    endfunction
    //! endtextmacro
    //! runtextmacro DECLARE("Integer", "Pick(5, 9)")`);
    runLua('function Pick(a, b) return a + b end', code, 'assert(getInteger() == 14)');
});

it('qualifies nested private and public scopes separately from public exports', () => {
    const code = compile(`scope A
        private scope B
            private function Hidden takes nothing returns integer
                return 3
            endfunction
            public function Read takes nothing returns integer
                return Hidden()
            endfunction
        endscope
        public scope C
            public function Read takes nothing returns integer
                return 7
            endfunction
        endscope
    endscope`);
    expect(code.match(/local SCOPE_PREFIX = /gu)).toHaveLength(2);
    expect(code.match(/_G\[SCOPE_PREFIX \.\. 'Read'\] = Read/gu)).toHaveLength(2);
    expect(code).not.toContain('local SCOPE_PRIVATE');
    expect(code.match(/local function Read\(/gu)).toHaveLength(2);
    expect(code).not.toMatch(/function A__/u);
    runLua('function OnInit(callback) callback() end', code, `
        assert(A__B_Read() == 3 and A__C_Read() == 7)
        assert(Read == nil)
        assert(Hidden == nil and A__B__Hidden == nil)
    `);
});

it('exports Bar_foo as an alias of local foo and keeps private library members local', () => {
    const code = compile(`library Bar
        globals
            private integer value = 5
        endglobals
        private function hidden takes nothing returns integer
            return value
        endfunction
        public function foo takes nothing returns integer
            return hidden()
        endfunction
    endlibrary`);
    expect(code).toContain('local function foo()');
    expect(code).toContain("_G[SCOPE_PREFIX .. 'foo'] = foo");
    expect(code.indexOf('local SCOPE_PREFIX')).toBeLessThan(code.indexOf("_G[SCOPE_PREFIX .. 'foo']"));
    runLua('function OnInit(_, callback) callback() end', code, `
        assert(Bar_foo() == 5)
        assert(foo == nil and hidden == nil and value == nil and Bar_hidden == nil)
    `);
});

it('can omit public API aliases while retaining the internal local function', () => {
    const result = compileSource(`library Quiet
        public function visible takes nothing returns nothing
        endfunction
    endlibrary`, { exportPublicApis: false });

    expect(result.code).toContain('local function visible()');
    expect(result.code).not.toContain("_G[SCOPE_PREFIX .. 'visible']");
    expect(result.code).not.toContain('local SCOPE_PREFIX');
});

it('exports public methods with scope-based names', () => {
    const result = compileSource(`library Api
        public struct Widget
            public method Read takes nothing returns integer
                return 1
            endmethod
        endstruct
    endlibrary`);

    expect(result.code).toContain("_G[SCOPE_PREFIX .. 'Widget_Read'] = Widget.Read");
    expect(result.code).toContain("_G[SCOPE_PREFIX .. 'Widget'] = Widget");
    expect(result.code).toContain("local SCOPE_PREFIX = 'Api_' ---@type string");
});

it('resolves bare and explicit struct members without changing the environment', () => {
    const code = compile(`struct Counter
        integer value = 0
        static integer step = 2
        method add takes integer amount returns integer
            set value = this.value + amount
            return value
        endmethod
        static method stride takes nothing returns integer
            return step
        endmethod
        method update takes integer value returns integer
            local integer step = 3
            call add(step)
            return this.add(value) + stride() + offset
        endmethod
    endstruct`);
    expect(code).not.toMatch(/_ENV|Struct\.environment/u);
    expect(code).toContain('self.value = self.value + amount');
    expect(code).toContain('self:add(step)');
    expect(code).toContain('self:add(value) + Counter.stride() + offset');
    runLua('function Struct() return {} end; offset = 1', code, `
        local first = setmetatable({value = 1}, {__index = Counter})
        local second = setmetatable({value = 10}, {__index = Counter})
        assert(first:update(4) == 11 and first.value == 8)
        assert(second:update(4) == 20 and second.value == 17)
        assert(Counter.value == 0 and Counter.step == 2)
    `);
});

it('keeps private module members local without hiding struct members', () => {
    const code = compile(`module HasValue
        private integer calls = 0
        private method count takes nothing returns integer
            set calls = calls + 1
            return this.value + calls
        endmethod
        method get takes nothing returns integer
            return this.count()
        endmethod
    endmodule
    struct First
        implement HasValue
        private integer value = 5
    endstruct
    struct Second
        implement HasValue
        integer value = 9
    endstruct`);
    runLua(scheduler, readFileSync(runtimePlugin, 'utf8'), code, `
        assert(coroutine.resume(plugin))
        assert(First:get() == 6 and Second:get() == 10 and First:get() == 7)
        assert(First.value == 5 and First.count == nil and First.calls == nil)
        assert(count == nil and calls == nil)
    `);
});

it('emits operator callbacks and shorthand receivers without an environment', () => {
    const code = compile(`struct OperatorDemo extends array
        static integer value = 5
        static method operator amount takes nothing returns integer
            return value
        endmethod
        static method operator amount= takes integer next returns nothing
            set value = next
        endmethod
        method operator [] takes integer index returns integer
            return .amount + index
        endmethod
        method operator []= takes integer index, integer next returns nothing
            set .amount = next - index
        endmethod
    endstruct`);
    expect(code).not.toContain('_ENV');
    runLua(scheduler, readFileSync(runtimePlugin, 'utf8'), code, `
        assert(coroutine.resume(plugin))
        assert(OperatorDemo.amount == 5)
        OperatorDemo.amount = 8
        assert(OperatorDemo.amount == 8)
        local get = rawget(OperatorDemo, '_getindex')
        local set = rawget(OperatorDemo, '_setindex')
        assert(get(OperatorDemo, 4) == 12)
        set(OperatorDemo, 3, 21)
        assert(OperatorDemo.amount == 18)
    `);
});

it('lowers a typed Zinc for loop without rewriting string contents', () => {
    const code = compile(`//! zinc
    function sum(integer limit) -> integer {
        integer value = 0;
        for (integer index = 1; index <= limit; index += 1) {
            value += index;
        }
        Tracer.write("value += index:literal && other /* keep */");
        return value;
    }
    //! endzinc`);
    runLua(`Tracer = {write = function(label) assert(label == "value += index:literal && other /* keep */") end}`, code, 'assert(sum(4) == 10)');
});

it('emits ASCII characters and FourCC while preserving calls inside expressions and strings', () => {
    const code = compile(`function FromCode takes nothing returns integer
        call Trace("leave 'hfoo' and x=y unchanged")
        return 'hfoo' + 'A'
    endfunction
    function GetCallback takes nothing returns code
        return function FromCode
    endfunction`);
    expect(code).toContain("return FourCC('hfoo') + 65");
    runLua(`
        function FourCC(rawcode)
            assert(rawcode == "hfoo")
            return 42
        end
        function Trace(value)
            assert(value == "leave 'hfoo' and x=y unchanged")
        end
    `, code, 'assert(GetCallback() == FromCode and GetCallback()() == 107)');
    const qualified = compile(`function Calls takes nothing returns integer
        call Receiver.ping()
        if (Receiver.ready()) then
            return Receiver.value()
        endif
        return 0
    endfunction`);
    runLua(`
        local called = false
        Receiver = {
            ping = function() called = true end,
            ready = function() return called end,
            value = function() return 7 end,
        }
    `, qualified, 'assert(Calls() == 7)');
});

it('uses while for a leading exit, repeat for a trailing exit, and keeps other breaks', () => {
    const source = `function Head takes integer value returns integer
        loop
            // A comment does not make this a mid-loop guard.
            exitwhen not (value < 4)
            set value = value + 1
            exitwhen value == 3
        endloop
        return value
    endfunction
    function Tail takes integer value returns integer
        loop
            set value = value + 1
            exitwhen value >= 3
        endloop
        return value
    endfunction
    function Middle takes integer value returns integer
        loop
            set value = value + 1
            exitwhen value >= 3
            set value = value + 1
        endloop
        return value
    endfunction`;
    const code = compile(source);
    expect(code).toContain('while (value < 4) do');
    expect(code).toContain('if value == 3 then break end');
    expect(code).toContain('repeat');
    expect(code).toContain('until value >= 3');
    expect(code).toContain('while true do');
    const withoutRepeat = compileSource(source, { avoidRepeatUntil: true });
    expect(withoutRepeat.fatalDiagnostics).toEqual([]);
    expect(withoutRepeat.code).not.toContain('repeat');
    for (const output of [code, withoutRepeat.code]) {
        runLua(output, 'assert(Head(1) == 3 and Head(5) == 5 and Tail(1) == 3 and Tail(5) == 6 and Middle(0) == 3)');
    }
});
