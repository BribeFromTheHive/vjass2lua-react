declare module 'luaparse' {
    interface ParseOptions {
        luaVersion?: '5.1' | '5.2' | '5.3' | '5.4' | 'LuaJIT';
    }

    const luaparse: {
        parse(source: string, options?: ParseOptions): unknown;
    };

    export default luaparse;
}
