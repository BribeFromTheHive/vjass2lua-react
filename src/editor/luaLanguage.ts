import { blizzardFunctions, commonNativeFunctions } from './jassBuiltins.ts';
import { scanSource } from '../parsing-modules/syntax/sourceScanner.ts';

let registered = false;

const luaBuiltinNames = new Set([
    '_G', '_VERSION', 'assert', 'collectgarbage', 'dofile', 'error', 'getmetatable', 'ipairs', 'load',
    'loadfile', 'next', 'pairs', 'pcall', 'print', 'rawequal', 'rawget', 'rawlen', 'rawset', 'require',
    'select', 'setmetatable', 'tonumber', 'tostring', 'type', 'warn', 'xpcall', 'FourCC',
    'coroutine', 'debug', 'io', 'math', 'os', 'package', 'string', 'table', 'utf8',
].map((name) => name.toLowerCase()));
const commonNativeNames = new Set(commonNativeFunctions.map((name) => name.toLowerCase()));
const blizzardFunctionNames = new Set(blizzardFunctions.map((name) => name.toLowerCase()));

export const getLuaBuiltinRanges = (source: string) => scanSource(source, 'lua')
    .filter((token) => token.kind === 'word' && (luaBuiltinNames.has(token.text.toLowerCase()) || commonNativeNames.has(token.text.toLowerCase()) || blizzardFunctionNames.has(token.text.toLowerCase())))
    .map((token) => ({
        start: token.start,
        end: token.end,
        kind: commonNativeNames.has(token.text.toLowerCase()) ? 'common' as const
            : blizzardFunctionNames.has(token.text.toLowerCase()) ? 'blizzard' as const : 'lua' as const,
    }));

export const registerLuaLanguage = (monaco: typeof import('monaco-editor')) => {
    if (registered || monaco.languages.getLanguages().some(({ id }) => id === 'lua')) {
        registered = true;
        return;
    }

    monaco.languages.register({ id: 'lua', extensions: ['.lua'] });
    monaco.languages.setMonarchTokensProvider('lua', {
        keywords: [
            'and', 'break', 'do', 'else', 'elseif', 'end', 'false', 'for',
            'function', 'goto', 'if', 'in', 'local', 'nil', 'not', 'or',
            'repeat', 'return', 'then', 'true', 'until', 'while',
        ],
        tokenizer: {
            root: [
                [/--\[\[/, { token: 'comment', next: '@comment' }],
                [/--.*$/, 'comment'],
                [/[a-zA-Z_][\w]*/, { cases: { '@keywords': 'keyword', '@default': 'identifier' } }],
                [/\d+(?:\.\d+)?/, 'number'],
                [/[{}()[\]]/, '@brackets'],
                [/[=<>~]=|\.\.|[+\-*%#^<>=/]/, 'operator'],
                [/[;,.:]/, 'delimiter'],
                [/'([^'\\]|\\.)*'/, 'string'],
                [/"([^"\\]|\\.)*"/, 'string'],
            ],
            comment: [
                [/\]\]/, { token: 'comment', next: '@pop' }],
                [/./, 'comment'],
            ],
        },
    });
    monaco.languages.setLanguageConfiguration('lua', {
        comments: { lineComment: '--', blockComment: ['--[[', ']]'] },
        brackets: [['{', '}'], ['[', ']'], ['(', ')']],
        autoClosingPairs: [
            { open: '(', close: ')' },
            { open: '[', close: ']' },
            { open: '{', close: '}' },
            { open: '"', close: '"' },
            { open: "'", close: "'" },
        ],
    });
    registered = true;
};
