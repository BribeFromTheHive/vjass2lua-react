import { blizzardFunctions, blizzardGlobals, commonJassGlobals, commonJassTypes, commonNativeFunctions } from './jassBuiltins.ts';
import { scanSource } from '../parsing-modules/syntax/sourceScanner.ts';

let registered = false;
const nativeFunctionNames = new Set(commonNativeFunctions.map((name) => name.toLowerCase()));
const blizzardFunctionNames = new Set(blizzardFunctions.map((name) => name.toLowerCase()));
const jassGlobalNames = new Set([...commonJassGlobals, ...blizzardGlobals].map((name) => name.toLowerCase()));
const closingBlockPattern = /^\s*(?:end(?:function|method|struct|module|interface|library|scope|globals|loop)|endif)\s*$/iu;

export const getJassClosingKeywordOutdentEdit = (
    monaco: typeof import('monaco-editor'),
    model: import('monaco-editor').editor.ITextModel,
    lineNumber: number,
): import('monaco-editor').languages.TextEdit | undefined => {
    const line = model.getLineContent(lineNumber);
    if (!closingBlockPattern.test(line)) return undefined;
    const firstContentColumn = model.getLineFirstNonWhitespaceColumn(lineNumber);
    if (firstContentColumn <= 1) return undefined;
    const indentation = line.slice(0, firstContentColumn - 1);
    const { insertSpaces, tabSize } = model.getOptions();
    const indentUnit = insertSpaces ? ' '.repeat(tabSize) : '\t';
    const nextIndentation = indentation.endsWith(indentUnit)
        ? indentation.slice(0, -indentUnit.length)
        : indentation.replace(/[ \t]{1,4}$/u, '');
    return {
        range: new monaco.Range(lineNumber, 1, lineNumber, firstContentColumn),
        text: nextIndentation,
    };
};

export const getJassBuiltinFunctionRanges = (source: string) => scanSource(source)
    .filter((token) => token.kind === 'word' && (nativeFunctionNames.has(token.text.toLowerCase()) || blizzardFunctionNames.has(token.text.toLowerCase())))
    .map((token) => ({
        start: token.start,
        end: token.end,
        kind: nativeFunctionNames.has(token.text.toLowerCase()) ? 'common' as const : 'blizzard' as const,
    }));
const keywordSet = new Set([
    'and', 'array', 'call', 'constant', 'debug', 'defaults', 'else', 'elseif', 'endif', 'endfunction', 'endglobals',
    'endinterface', 'endloop', 'endlibrary', 'endmethod', 'endmodule', 'endscope', 'endstruct', 'extends',
    'function', 'globals', 'if', 'implement', 'implements', 'initializer', 'interface', 'library', 'local',
    'loop', 'method', 'module', 'native', 'not', 'nothing', 'operator', 'optional', 'or', 'private', 'public',
    'readonly', 'return', 'returns', 'scope', 'set', 'static', 'struct', 'takes', 'textmacro', 'then', 'thistype',
    'this', 'type', 'until', 'uses', 'while', 'runtextmacro', 'endtextmacro', 'exitwhen', 'requires', 'null', 'true', 'false',
]);

type JassState = import('monaco-editor').languages.IState & { inBlockComment: boolean };
const simpleState = (inBlockComment = false): JassState => ({
    inBlockComment,
    clone() { return simpleState(inBlockComment); },
    equals(other) { return (other as typeof this).inBlockComment === inBlockComment; },
});

const createTokenizer = (): import('monaco-editor').languages.TokensProvider => {
    const types = new Set([...commonJassTypes, 'boolean', 'integer', 'real', 'string', 'code', 'nothing', 'handle']
        .map((name) => name.toLowerCase()));
    const natives = new Set(commonNativeFunctions.map((name) => name.toLowerCase()));
    const blizzard = new Set(blizzardFunctions.map((name) => name.toLowerCase()));
    return {
        getInitialState: () => simpleState(),
        tokenize(line, state) {
            let inBlockComment = (state as typeof state & { inBlockComment?: boolean }).inBlockComment ?? false;
            const tokens: import('monaco-editor').languages.IToken[] = [];
            let previousWord = '';
            const push = (startIndex: number, scopes: string) => tokens.push({ startIndex, scopes });
            let index = 0;
            while (index < line.length) {
                if (inBlockComment) {
                    const end = line.indexOf('*/', index);
                    if (end < 0) { push(index, 'comment'); index = line.length; break; }
                    push(index, 'comment'); index = end + 2; inBlockComment = false; continue;
                }
                if (line.startsWith('//', index)) { push(index, line.startsWith('//!', index) ? 'annotation' : 'comment'); break; }
                if (line.startsWith('/*', index)) { inBlockComment = true; continue; }
                const char = line[index];
                if (char === '"' || char === "'") {
                    const start = index++;
                    while (index < line.length && line[index] !== char) index += line[index] === '\\' ? 2 : 1;
                    if (index < line.length) index++;
                    push(start, 'string'); continue;
                }
                const word = line.slice(index).match(/^[A-Za-z_$][\w$]*/)?.[0];
                if (word) {
                    const lower = word.toLowerCase();
                    const followingText = line.slice(index + word.length);
                    const isFunctionName = ['function', 'method', 'native', 'call'].includes(previousWord) || /^\s*\(/u.test(followingText);
                    const scope = types.has(lower) ? 'keyword' : natives.has(lower) ? 'support.function'
                        : blizzard.has(lower) ? 'entity.name.function' : keywordSet.has(lower) ? 'keyword'
                            : jassGlobalNames.has(lower) ? 'keyword' : isFunctionName ? 'entity.name.function' : 'identifier';
                    push(index, scope);
                    previousWord = lower;
                    index += word.length; continue;
                }
                if (/\d/.test(char)) {
                    const number = line.slice(index).match(/^\d+(?:\.\d+)?/)?.[0] ?? char;
                    push(index, 'number'); index += number.length; continue;
                }
                if (!/\s/u.test(char)) previousWord = '';
                index++;
            }
            if (!tokens.length || tokens[0].startIndex > 0) tokens.unshift({ startIndex: 0, scopes: 'source' });
            return { tokens, endState: simpleState(inBlockComment) };
        },
    };
};

/** Registers JASS/vJASS with the same Monaco instance used by the React editor. */
export const registerJassLanguage = (monaco: typeof import('monaco-editor')) => {
    monaco.editor.defineTheme('vjass-dark', {
        base: 'vs-dark',
        inherit: true,
        rules: [
            { token: 'keyword', foreground: '569CD6' },
            { token: 'keyword.jass', foreground: '569CD6' },
            { token: 'type', foreground: '569CD6', fontStyle: 'bold' },
            { token: 'type.jass', foreground: '569CD6', fontStyle: 'bold' },
            { token: 'blizzardFunction', foreground: 'D16969' },
            { token: 'blizzardFunction.jass', foreground: 'D16969' },
            { token: 'commonNative', foreground: 'C586C0' },
            { token: 'commonNative.jass', foreground: 'C586C0' },
            { token: 'entity.name.function', foreground: 'D16969' },
            { token: 'support.function', foreground: 'C586C0' },
            { token: 'warcraftGlobal', foreground: '569CD6' },
        ],
        colors: {},
    });
    monaco.editor.setTheme('vjass-dark');
    if (registered) {
        registered = true;
        return;
    }

    if (!monaco.languages.getLanguages().some(({ id }) => id === 'jass')) {
        monaco.languages.register({ id: 'jass', extensions: ['.j', '.jass', '.vjass'] });
    }
    monaco.languages.setTokensProvider('jass', createTokenizer());
    monaco.languages.setLanguageConfiguration('jass', {
        comments: { lineComment: '//', blockComment: ['/*', '*/'] },
        brackets: [['{', '}'], ['(', ')'], ['[', ']']],
        autoClosingPairs: [
            { open: '(', close: ')' },
            { open: '[', close: ']' },
            { open: '"', close: '"' },
        ],
        surroundingPairs: [
            { open: '(', close: ')' },
            { open: '[', close: ']' },
            { open: '{', close: '}' },
            { open: '"', close: '"' },
        ],
        indentationRules: {
            increaseIndentPattern: /^\s*(?:.*\{\s*|(?:library|scope|struct|module|interface|globals|function|method|loop)\b.*|if\b.*\bthen\s*|else\b.*|elseif\b.*\bthen\s*)$/i,
            decreaseIndentPattern: /^\s*(?:\}|end(?:function|method|struct|module|interface|library|scope|globals|loop)|endif|else|elseif\b).*$/i,
        },
        onEnterRules: [
            {
                beforeText: /^.*\{\s*$/,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
            {
                beforeText: /^\s*(?:function|method)\b.*$/i,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
            {
                beforeText: /^\s*(?:loop|globals|library|scope|struct|module|interface)\b.*$/i,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
            {
                beforeText: /^\s*if\b.*\bthen\s*$/i,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
            {
                beforeText: /^\s*(?:else|elseif\b.*\bthen)\s*$/i,
                action: { indentAction: monaco.languages.IndentAction.Indent },
            },
            {
                beforeText: /^\s*(?:endfunction|endmethod|endstruct|endmodule|endinterface|endlibrary|endscope|endglobals|endloop|endif|else|elseif\b).*$/i,
                action: { indentAction: monaco.languages.IndentAction.Outdent },
            },
        ],
    });
    monaco.languages.registerOnTypeFormattingEditProvider('jass', {
        autoFormatTriggerCharacters: ['n', 'd', 't', 'e', 'y', 's', 'p', 'f'],
        provideOnTypeFormattingEdits(model, position, _character) {
            const edit = getJassClosingKeywordOutdentEdit(monaco, model, position.lineNumber);
            return edit ? [edit] : [];
        },
    });
    registered = true;
};
