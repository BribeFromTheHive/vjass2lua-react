import { describe, expect, it, vi } from 'vitest';
import { getJassBuiltinFunctionRanges, registerJassLanguage } from '../src/editor/jassLanguage.ts';
import { getLuaBuiltinRanges } from '../src/editor/luaLanguage.ts';

describe('vJASS syntax highlighting', () => {
    it('marks Warcraft API names while ignoring comments and string literals', () => {
        const source = 'call FlushChildHashtable(table, 0)\n// InitBlizzard\ncall InitBlizzard()\ncall BJDebugMsg("FlushChildHashtable")';
        const ranges = getJassBuiltinFunctionRanges(source);
        expect(ranges.map(({ kind, start, end }) => [kind, source.slice(start, end)])).toEqual([
            ['common', 'FlushChildHashtable'],
            ['blizzard', 'InitBlizzard'],
            ['blizzard', 'BJDebugMsg'],
        ]);
    });

    it('recognizes Lua globals and Warcraft APIs while ignoring comments and strings', () => {
        const source = 'rawset(_G, "key", FourCC("hfoo"))\nFlushChildHashtable(table, 0)\nInitBlizzard()\n-- rawset("comment")';
        const ranges = getLuaBuiltinRanges(source);
        expect(ranges.map(({ kind, start, end }) => [kind, source.slice(start, end)])).toEqual([
            ['lua', 'rawset'], ['lua', '_G'], ['lua', 'FourCC'],
            ['common', 'FlushChildHashtable'], ['lua', 'table'], ['blizzard', 'InitBlizzard'],
        ]);
    });

    it('recognizes interface, modifiers, and Warcraft handle types as keywords', () => {
        let provider: import('monaco-editor').languages.TokensProvider | undefined;
        let onTypeProvider: import('monaco-editor').languages.OnTypeFormattingEditProvider | undefined;
        let theme: { rules: Array<{ token: string; foreground: string }> } | undefined;
        const languages = {
            IndentAction: { Indent: 1, Outdent: 3 },
            getLanguages: () => [],
            register: vi.fn(),
            registerOnTypeFormattingEditProvider: (_id: string, value: NonNullable<typeof onTypeProvider>) => { onTypeProvider = value; return { dispose: vi.fn() }; },
            setTokensProvider: (_id: string, value: NonNullable<typeof provider>) => { provider = value; return { dispose: vi.fn() }; },
            setLanguageConfiguration: vi.fn(),
        };
        class MockRange {
            constructor(public startLineNumber: number, public startColumn: number, public endLineNumber: number, public endColumn: number) {}
        }
        const editor = { defineTheme: (_name: string, value: typeof theme) => { theme = value; }, setTheme: vi.fn() };

        registerJassLanguage({ languages, editor, Range: MockRange } as unknown as typeof import('monaco-editor'));

        const state = provider?.getInitialState();
        const tokens = provider?.tokenize('interface unit DebugS InitBlizzard bj_PI TRUE null true false endif exitwhen requires bj_NotARealGlobal', state!).tokens;
        expect(tokens?.map(({ scopes }) => scopes)).toEqual([
            'keyword', 'keyword', 'support.function', 'entity.name.function', 'keyword', 'keyword',
            'keyword', 'keyword', 'keyword', 'keyword', 'keyword', 'keyword', 'identifier',
        ]);
        expect(theme?.rules).toEqual(expect.arrayContaining([
            { token: 'blizzardFunction', foreground: 'D16969' },
            { token: 'commonNative', foreground: 'C586C0' },
        ]));

        const functionTokens = provider?.tokenize('function Custom takes nothing returns nothing\ncall Custom()\nCustom()', state!).tokens;
        expect(functionTokens?.filter(({ scopes }) => scopes === 'entity.name.function').length).toBe(3);

        const declarationTokens = provider?.tokenize('private keyword ForwardType\nprivate constant integer FLAG', state!).tokens;
        expect(declarationTokens?.map(({ scopes }) => scopes)).toEqual([
            'keyword', 'keyword', 'identifier', 'keyword', 'keyword', 'keyword', 'identifier',
        ]);

        const edits = onTypeProvider?.provideOnTypeFormattingEdits({
            getLineContent: () => '    endfunction',
            getLineFirstNonWhitespaceColumn: () => 5,
            getOptions: () => ({ insertSpaces: true, tabSize: 4 }),
        } as unknown as import('monaco-editor').editor.ITextModel, { lineNumber: 3, column: 15 } as import('monaco-editor').Position,
        'n', {} as import('monaco-editor').languages.FormattingOptions, {} as import('monaco-editor').CancellationToken);
        expect(edits).toEqual([{ range: new MockRange(3, 1, 3, 5), text: '' }]);
    });
});
