import { existsSync, readFileSync } from 'node:fs';
import { lua, lauxlib, lualib, to_luastring, to_jsstring } from 'fengari';
import { expect, it } from 'vitest';
import { compileSource } from '../src/parsing-modules/compiler.ts';

const runtimePlugin = new URL('../benchmarks/Lua-Core/vJass2Lua Runtime Plugin.lua', import.meta.url);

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
    expect(code).toContain("local SCOPE_PREFIX = 'A__'");
    expect(code).toContain("local SCOPE_PREFIX = 'A__B__'");
    expect(code).toContain("local SCOPE_PREFIX = 'A__C_'");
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
    expect(code).toContain("_G['Bar_foo'] = foo");
    runLua('function OnInit(_, callback) callback() end', code, `
        assert(Bar_foo() == 5)
        assert(foo == nil and hidden == nil and value == nil and Bar_hidden == nil)
    `);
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

it.skipIf(!existsSync(runtimePlugin))('keeps private module members local without hiding struct members', () => {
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
    // Model only the scheduler handoff the plugin uses to allow registrations.
    runLua(`
        function OnInit(name, callback)
            if callback then
                plugin = coroutine.create(callback)
                assert(coroutine.resume(plugin, {optionally = function() end}))
            elseif name == "Init vJass Modules and Structs" then
                coroutine.yield()
            end
        end
    `, readFileSync(runtimePlugin, 'utf8'), code, `
        assert(coroutine.resume(plugin))
        assert(First:get() == 6 and Second:get() == 10 and First:get() == 7)
        assert(First.value == 5 and First.count == nil and First.calls == nil)
        assert(count == nil and calls == nil)
    `);
});
