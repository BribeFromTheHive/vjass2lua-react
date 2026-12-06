export type SourceTokenKind = 'word' | 'string' | 'comment' | 'operator' | 'other';

export interface SourceToken {
    kind: SourceTokenKind;
    text: string;
    start: number;
    end: number;
}

/** A lexical scanner for transforms that must not touch comments or literals. */
export const scanSource = (source: string): SourceToken[] => {
    const tokens: SourceToken[] = [];
    let i = 0;
    while (i < source.length) {
        const start = i;
        const char = source[i];
        if (/\s/.test(char)) { i++; continue; }
        if (source.startsWith('//', i)) {
            i += 2;
            while (i < source.length && source[i] !== '\n') i++;
            tokens.push({ kind: 'comment', text: source.slice(start, i), start, end: i });
            continue;
        }
        if (source.startsWith('/*', i)) {
            i += 2;
            while (i < source.length && !source.startsWith('*/', i)) i++;
            i = Math.min(source.length, i + 2);
            tokens.push({ kind: 'comment', text: source.slice(start, i), start, end: i });
            continue;
        }
        if (char === '"' || char === "'") {
            const quote = char;
            i++;
            while (i < source.length) {
                if (source[i] === '\\') i += 2;
                else if (source[i++] === quote) break;
            }
            tokens.push({ kind: 'string', text: source.slice(start, i), start, end: i });
            continue;
        }
        if (/[A-Za-z_$]/.test(char)) {
            i++;
            while (i < source.length && /[A-Za-z0-9_$]/.test(source[i])) i++;
            tokens.push({ kind: 'word', text: source.slice(start, i), start, end: i });
            continue;
        }
        if ('+-*/=<>!&|'.includes(char)) {
            i++;
            if (i < source.length && '=<>|&'.includes(source[i])) i++;
            tokens.push({ kind: 'operator', text: source.slice(start, i), start, end: i });
            continue;
        }
        i++;
        tokens.push({ kind: 'other', text: char, start, end: i });
    }
    return tokens;
};

const previousCode = (tokens: SourceToken[], index: number) => {
    for (let i = index - 1; i >= 0; i--) if (tokens[i].kind !== 'comment') return tokens[i];
    return undefined;
};

const nextCode = (tokens: SourceToken[], index: number) => {
    for (let i = index + 1; i < tokens.length; i++) if (tokens[i].kind !== 'comment') return tokens[i];
    return undefined;
};

/** Converts JASS string concatenation without changing comments or rawcodes. */
export const rewriteStringConcatenation = (source: string): string => {
    const tokens = scanSource(source);
    const stringVariables = new Set<string>();
    for (let i = 0; i + 1 < tokens.length; i++) {
        if (tokens[i].kind === 'word' && tokens[i].text === 'string') {
            const name = nextCode(tokens, i);
            if (name?.kind === 'word') stringVariables.add(name.text);
        }
    }
    const replacements: Array<[number, number, string]> = [];
    tokens.forEach((token, index) => {
        if (token.kind !== 'operator' || token.text !== '+') return;
        const left = previousCode(tokens, index);
        const right = nextCode(tokens, index);
        const isString = (value: SourceToken | undefined) =>
            (value?.kind === 'string' && value.text.startsWith('"')) ||
            (value?.kind === 'word' && stringVariables.has(value.text));
        if (isString(left) || isString(right)) replacements.push([token.start, token.end, '..']);
    });
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};
