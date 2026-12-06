let registered = false;

/** Registers JASS/vJASS with the same Monaco instance used by the React editor. */
export const registerJassLanguage = (monaco: typeof import('monaco-editor')) => {
    if (registered || monaco.languages.getLanguages().some(({ id }) => id === 'jass')) {
        registered = true;
        return;
    }

    monaco.languages.register({ id: 'jass', extensions: ['.j', '.jass', '.vjass'] });
    monaco.languages.setMonarchTokensProvider('jass', {
        defaultToken: '',
        tokenPostfix: '.jass',
        keywords: [
            'and', 'array', 'call', 'constant', 'debug', 'else', 'elseif', 'endfunction',
            'endif', 'endloop', 'endmethod', 'endstruct', 'endglobals', 'endlibrary',
            'endscope', 'extends', 'function', 'globals', 'if', 'implements', 'initializer',
            'integer', 'library', 'loop', 'method', 'module', 'native', 'not', 'nothing',
            'or', 'private', 'public', 'return', 'scope', 'set', 'static', 'struct',
            'takes', 'then', 'type', 'until', 'uses', 'while', 'returns', 'local',
        ],
        operators: ['=', '==', '!=', '<', '>', '<=', '>=', '+', '-', '*', '/', 'and', 'or', 'not'],
        tokenizer: {
            root: [
                [/\/\/!.*/, 'annotation'],
                [/\/\/.*/, 'comment'],
                [/\/\*/, 'comment', '@comment'],
                [/[{}()[\]]/, '@brackets'],
                [/[;,.]/, 'delimiter'],
                [/[0-9]+(\.[0-9]+)?/, 'number'],
                [/[a-zA-Z_$][\w$]*/, { cases: { '@keywords': 'keyword', '@default': 'identifier' } }],
                [/[=><!+*/-]/, { cases: { '@operators': 'operator', '@default': '' } }],
                [/["']([^"'\\]|\\.)*["']/, 'string'],
                [/\s+/, 'white'],
            ],
            comment: [
                [/[^*/]+/, 'comment'],
                [/\*\//, 'comment', '@pop'],
                [new RegExp('[*/]'), 'comment'],
            ],
        },
    });
    monaco.languages.setLanguageConfiguration('jass', {
        comments: { lineComment: '//', blockComment: ['/*', '*/'] },
        brackets: [['{', '}'], ['(', ')'], ['[', ']']],
        autoClosingPairs: [
            { open: '(', close: ')' },
            { open: '[', close: ']' },
            { open: '"', close: '"' },
        ],
    });
    registered = true;
};
