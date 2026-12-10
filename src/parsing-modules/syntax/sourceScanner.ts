export type SourceTokenKind = 'word' | 'string' | 'comment' | 'operator' | 'other';

export interface SourceToken {
    kind: SourceTokenKind;
    text: string;
    start: number;
    end: number;
}

/** Whether a statement starts with a call target, including vJASS member and indexed receivers. */
export const startsWithCall = (tokens: SourceToken[]) => {
    let index = tokens[0]?.text === '.' ? 1 : 0;
    if (tokens[index++]?.kind !== 'word') return false;
    while (index < tokens.length) {
        const next = tokens[index++].text;
        if (next === '(') return true;
        if (next === '.' || next === ':') {
            if (tokens[index++]?.kind !== 'word') return false;
        } else if (next === '[') {
            let depth = 1;
            while (index < tokens.length && depth) {
                const token = tokens[index++].text;
                if (token === '[') depth++;
                if (token === ']') depth--;
            }
            if (depth) return false;
        } else {
            return false;
        }
    }
    return false;
};

const characterEscapes: Record<string, string> = { "'": "'", '\\': '\\', n: '\n', r: '\r', t: '\t' };

export const jassCharacterLiteral = (token: SourceToken) => {
    if (token.kind !== 'string' || !token.text.startsWith("'") || !token.text.endsWith("'")) return undefined;
    let value = '';
    for (let index = 1; index < token.text.length - 1; index++) {
        const char = token.text[index];
        if (char === '\\' && ++index === token.text.length - 1) return undefined;
        const decoded = char === '\\' ? characterEscapes[token.text[index]] : char;
        if (decoded === undefined || decoded.charCodeAt(0) > 127) return undefined;
        value += decoded;
    }
    return value;
};

/** A lexical scanner for transforms that must not touch comments or literals. */
export const scanSource = (source: string, language: 'jass' | 'lua' = 'jass'): SourceToken[] => {
    const tokens: SourceToken[] = [];
    let i = 0;
    while (i < source.length) {
        const start = i;
        const char = source[i];
        if (/\s/.test(char)) { i++; continue; }
        if (language === 'lua' && source.startsWith('--[[', i)) {
            const end = source.indexOf(']]', i + 4);
            i = end < 0 ? source.length : end + 2;
            tokens.push({ kind: 'comment', text: source.slice(start, i), start, end: i });
            continue;
        }
        if (source.startsWith(language === 'lua' ? '--' : '//', i) ||
            (language === 'jass' && source.startsWith('--!', i))) {
            i += 2;
            while (i < source.length && source[i] !== '\n') i++;
            tokens.push({ kind: 'comment', text: source.slice(start, i), start, end: i });
            continue;
        }
        if (language === 'jass' && source.startsWith('/*', i)) {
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

/** Lower block comments before line-oriented parsing, without touching strings. */
export const lowerBlockComments = (source: string) => scanSource(source)
    .filter((token) => token.kind === 'comment' && token.text.startsWith('/*'))
    .reduceRight((output, token) => {
        const startOfLine = source.lastIndexOf('\n', token.start - 1) + 1;
        const endOfLine = source.indexOf('\n', token.end);
        const before = source.slice(startOfLine, token.start).trim();
        const after = source.slice(token.end, endOfLine < 0 ? undefined : endOfLine).trim();
        const lines = token.text.slice(2, -2).split('\n');
        const replacement = before && after ? ' '
            : after ? '\n'.repeat(lines.length - 1) + ' '
            : lines.map((line) => `//${line}`).join('\n');
        return output.slice(0, token.start) + replacement + output.slice(token.end);
    }, source);
