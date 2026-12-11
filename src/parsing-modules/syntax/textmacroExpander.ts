import { scanSource } from './sourceScanner.ts';

export interface TextmacroExpansionResult {
    code: string;
    diagnostics: string[];
}

interface TextmacroDefinition {
    arguments: string[];
    body: string;
}

const directiveParts = (line: string) => {
    const trimmed = line.trim();
    const marker = trimmed.startsWith('//!') || trimmed.startsWith('--!');
    if (!marker) return undefined;
    return trimmed.slice(3).trim().split(/\s+/u).filter(Boolean);
};

const splitArguments = (source: string) => source
    .split(',')
    .map((argument) => argument.trim())
    .filter(Boolean);

const invocationArguments = (source: string) => {
    if (!source.trim()) return [];
    const values: string[] = [];
    const tokens = scanSource(source);
    let start = 0;
    let depth = 0;
    for (const token of tokens) {
        if (token.kind !== 'other') continue;
        if (['(', '[', '{'].includes(token.text)) depth++;
        if ([')', ']', '}'].includes(token.text)) depth--;
        if (token.text !== ',' || depth !== 0) continue;
        values.push(source.slice(start, token.start).trim());
        start = token.end;
    }
    values.push(source.slice(start).trim());
    return values.map((value) => {
        const [token, next] = scanSource(value);
        if (token?.kind !== 'string' || next || !value.startsWith('"') || !value.endsWith('"')) return value;
        let unquoted = '';
        for (let i = 1; i < value.length - 1; i++) {
            if (value[i] === '\\' && (value[i + 1] === '"' || value[i + 1] === '\\')) i++;
            unquoted += value[i];
        }
        return unquoted;
    });
};

const expandDefinition = (body: string, names: string[], values: string[]) => {
    names.forEach((name, index) => {
        const value = values[index] ?? '';
        body = body.split(`$${name}$`).join(value);
        body = body.split(`$${name}`).join(value);
    });
    return body;
};

/** Expands textmacros before AST construction, matching JassHelper's phase ordering. */
export const expandTextmacroBatch = (sources: readonly string[]): TextmacroExpansionResult[] => {
    const definitions = new Map<string, TextmacroDefinition>();

    function collect(input: string, errors: string[]) {
        const sourceLines = input.split(/\r?\n/u);
        const remaining: string[] = [];

        for (let index = 0; index < sourceLines.length; index++) {
            const parts = directiveParts(sourceLines[index]);
            if (!parts || parts[0] !== 'textmacro') {
                remaining.push(sourceLines[index]);
                continue;
            }
            const name = parts[1];
            if (!name) {
                errors.push(`Textmacro without a name at line ${index + 1}`);
                continue;
            }
            const takesIndex = parts.indexOf('takes');
            const argumentsList = takesIndex >= 0 ? splitArguments(parts.slice(takesIndex + 1).join(' ')) : [];
            const body: string[] = [];
            let closed = false;
            for (index++; index < sourceLines.length; index++) {
                const nestedParts = directiveParts(sourceLines[index]);
                if (nestedParts?.[0] === 'endtextmacro') {
                    closed = true;
                    break;
                }
                body.push(sourceLines[index]);
            }
            if (!closed) errors.push(`Unclosed textmacro ${name} at line ${index + 1}`);
            definitions.set(name, { arguments: argumentsList, body: body.join('\n') });
        }
        return remaining;
    }

    const collected = sources.map((source) => {
        const diagnostics: string[] = [];
        return { remaining: collect(source, diagnostics), diagnostics };
    });
    return collected.map(({ remaining, diagnostics }) => {
        let expanded = remaining.join('\n');
        for (let pass = 0; pass < 16; pass++) {
            let changed = false;
            expanded = expanded.split(/\r?\n/u).map((line) => {
                const parts = directiveParts(line);
                if (!parts || parts[0] !== 'runtextmacro') return line;
                let invocation = line.trim().slice(3).trim().slice('runtextmacro'.length).trim();
                const optional = invocation.startsWith('optional ');
                if (optional) invocation = invocation.slice('optional '.length).trim();
                const nameEnd = invocation.search(/[\s(]/u);
                const name = invocation.slice(0, nameEnd >= 0 ? nameEnd : invocation.length);
                const open = line.indexOf('(');
                const close = line.lastIndexOf(')');
                const rawArguments = open >= 0 && close > open ? line.slice(open + 1, close) : '';
                if (!name) return line;
                const definition = definitions.get(name);
                if (!definition) {
                    if (!optional) diagnostics.push(`Unresolved textmacro ${name}`);
                    const indent = line.slice(0, line.length - line.trimStart().length);
                    const suffix = rawArguments.trim() ? `, ${rawArguments.trim()}` : '';
                    return `${indent}call vJass.runtextmacro("${name}"${suffix})`;
                }
                changed = true;
                const values = invocationArguments(rawArguments);
                const indent = line.slice(0, line.length - line.trimStart().length);
                return expandDefinition(definition.body, definition.arguments, values)
                    .split('\n')
                    .map((bodyLine) => bodyLine.trim() ? indent + bodyLine : bodyLine)
                    .join('\n');
            }).join('\n');
            if (!changed) break;
        }
        return { code: expanded, diagnostics };
    });
};
