let registered = false;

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
