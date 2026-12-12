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
        if (language === 'lua' && source.startsWith('--[', i)) {
            const opener = source.slice(i).match(/^--\[(=*)\[/u)?.[0];
            if (opener) {
                const close = `]${'='.repeat(opener.length - 4)}]`;
                const end = source.indexOf(close, i + opener.length);
                i = end < 0 ? source.length : end + close.length;
                tokens.push({ kind: 'comment', text: source.slice(start, i), start, end: i });
                continue;
            }
        }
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

/** Preserve JASS block comments through line-oriented parsing using internal comment markers. */
export const lowerBlockComments = (source: string) => scanSource(source)
    .filter((token) => token.kind === 'comment' && token.text.startsWith('/*'))
    .reduceRight((output, token) => {
        const startOfLine = source.lastIndexOf('\n', token.start - 1) + 1;
        const endOfLine = source.indexOf('\n', token.end);
        const lineEnd = endOfLine < 0 ? source.length : endOfLine;
        const prefix = source.slice(startOfLine, token.start);
        const suffix = source.slice(token.end, lineEnd);
        const before = prefix.trim();
        const after = suffix.trim();
        const libraryHeader = before && after &&
            /^\s*(?:(?:private|public)\s+)?(?:library|scope)\s+\w+\s*$/iu.test(prefix) &&
            /^(?:requires|needs|uses)\b/iu.test(after);
        // A comment embedded between expression tokens is stripped for parsing;
        // inserting marker lines there would split a single expression.
        if (before && after && !libraryHeader) return output.slice(0, token.start) + ' ' + output.slice(token.end);

        const body = token.text.slice(2, token.text.endsWith('*/') ? -2 : undefined);
        const bodyLines = body.split(/\r\n|\n|\r/u);
        const bodyStartsNewLine = body.length > 0 && bodyLines[0] === '';
        if (bodyStartsNewLine) bodyLines.shift();
        const hasSeparateCloseLine = bodyLines.length > 0 && bodyLines.at(-1)?.trim() === '' && /(?:\r?\n)[ \t]*$/u.test(body);
        const closeIndent = hasSeparateCloseLine ? bodyLines.pop() ?? '' : '';
        const indent = prefix.match(/^[ \t]*/u)?.[0] ?? '';
        const inlineGap = prefix.match(/[ \t]*$/u)?.[0] || ' ';
        const suffixGap = suffix.match(/^[ \t]*/u)?.[0] ?? '';
        const encodedMetadata = (metadata: unknown) => encodeURIComponent(JSON.stringify(metadata));
        const equals = blockCommentEquals(body);
        if (before && !bodyStartsNewLine && (bodyLines[0].match(/^[ \t]*/u)?.[0].length ?? 0) >= 2) {
            bodyLines[0] = bodyLines[0].replace(/^[ \t]{2}/u, '');
        }
        const markers = [
            before && !libraryHeader
                ? `//__VJASS2LUA_BLOCK_OPEN_INLINE__${encodedMetadata({ gap: inlineGap, equals, bodyStartsNewLine })}`
                : `//__VJASS2LUA_BLOCK_OPEN_STANDALONE__${encodedMetadata({ indent, equals, bodyStartsNewLine })}`,
            ...bodyLines.map((line) => `//__VJASS2LUA_BLOCK_LINE__${encodeURIComponent(line)}`),
            `//__VJASS2LUA_BLOCK_CLOSE__${encodedMetadata({ separate: hasSeparateCloseLine, indent: closeIndent })}`,
            ...(after && !libraryHeader ? [`//__VJASS2LUA_BLOCK_SUFFIX__${encodedMetadata({ gap: suffixGap })}`] : []),
        ].join('\n');
        if (libraryHeader) {
            const requirementGap = '//__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__';
            const replacementEnd = lineEnd < 0 ? source.length : lineEnd;
            return output.slice(0, token.start) + suffix + '\n' + markers + '\n' + requirementGap + output.slice(replacementEnd);
        }
        const replacement = (before ? '\n' : '') + markers + (after ? '\n' : '');
        return output.slice(0, token.start) + replacement + output.slice(token.end);
    }, source);

const blockCommentEquals = (body: string) => {
    let equals = '';
    while (body.includes(`]${equals}]`)) equals += '=';
    return equals;
};

/** Restore preserved JASS block comments after Lua has been emitted. */
export const restoreBlockComments = (source: string) => {
    const lines = source.split('\n');
    const output: string[] = [];
    let inlineFirstLine = false;
    let closeDelimiter = ']]';
    for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        const trimmed = line.trimStart();
        const indentation = line.slice(0, line.length - trimmed.length);
        const inlineMarker = '--__VJASS2LUA_BLOCK_OPEN_INLINE__';
        const standaloneMarker = '--__VJASS2LUA_BLOCK_OPEN_STANDALONE__';
        if (trimmed.startsWith(inlineMarker)) {
            const metadata = JSON.parse(decodeURIComponent(trimmed.slice(inlineMarker.length))) as {
                gap: string; equals: string; bodyStartsNewLine: boolean;
            };
            closeDelimiter = `]${metadata.equals}]`;
            const previous = output.pop() ?? indentation;
            const annotation = previous.match(/^(.*?)(\s+---@type\s+.+)$/u);
            if (annotation) {
                output.push(indentation + annotation[2].trimStart());
                output.push(annotation[1] + metadata.gap + `--[${metadata.equals}[`);
            } else output.push(previous + metadata.gap + `--[${metadata.equals}[`);
            inlineFirstLine = !metadata.bodyStartsNewLine;
            continue;
        }
        if (trimmed.startsWith(standaloneMarker)) {
            const metadata = JSON.parse(decodeURIComponent(trimmed.slice(standaloneMarker.length))) as {
                indent: string; equals: string; bodyStartsNewLine: boolean;
            };
            closeDelimiter = `]${metadata.equals}]`;
            output.push(metadata.indent + `--[${metadata.equals}[`);
            inlineFirstLine = false;
            continue;
        }
        const lineMarker = '--__VJASS2LUA_BLOCK_LINE__';
        if (trimmed.startsWith(lineMarker)) {
            const content = decodeURIComponent(trimmed.slice(lineMarker.length));
            if (inlineFirstLine && output.length) output[output.length - 1] += content;
            else output.push(content);
            inlineFirstLine = false;
            continue;
        }
        const closeMarker = '--__VJASS2LUA_BLOCK_CLOSE__';
        if (trimmed.startsWith(closeMarker)) {
            const metadata = JSON.parse(decodeURIComponent(trimmed.slice(closeMarker.length))) as { separate: boolean; indent: string };
            if (metadata.separate) output.push(metadata.indent + closeDelimiter);
            else if (output.length) output[output.length - 1] += closeDelimiter;
            else output.push(`--[[]${closeDelimiter}`);
            continue;
        }
        const suffixMarker = '--__VJASS2LUA_BLOCK_SUFFIX__';
        if (trimmed.startsWith(suffixMarker)) {
            const metadata = JSON.parse(decodeURIComponent(trimmed.slice(suffixMarker.length))) as { gap: string };
            const suffix = lines[++index]?.trimStart() ?? '';
            if (output.length && suffix) output[output.length - 1] += metadata.gap + suffix;
            continue;
        }
        output.push(line);
    }
    return output.join('\n');
};
