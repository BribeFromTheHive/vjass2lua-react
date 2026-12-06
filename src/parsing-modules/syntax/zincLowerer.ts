import { scanSource } from './sourceScanner.ts';

export interface ZincLoweringResult {
    code: string;
    diagnostics: string[];
    changed: boolean;
}

type Block = 'library' | 'scope' | 'struct' | 'module' | 'function' | 'method' | 'if' | 'while';

const typeMap: Record<string, string> = {
    bool: 'boolean',
    int: 'integer',
    real: 'real',
    void: 'nothing',
};

const convertType = (type: string) => typeMap[type] ?? type;

const fragments = (line: string) => {
    const boundaries = scanSource(line).filter((token) =>
        token.kind === 'other' && ['{', '}', ';'].includes(token.text),
    );
    if (!boundaries.length) return [line];
    const result: string[] = [];
    let cursor = 0;
    for (const boundary of boundaries) {
        if (line.slice(cursor, boundary.start).trim()) result.push(line.slice(cursor, boundary.start));
        result.push(boundary.text);
        cursor = boundary.end;
    }
    if (line.slice(cursor).trim()) result.push(line.slice(cursor));
    return result;
};

const splitParameters = (source: string) => source
    .split(',')
    .map((parameter) => parameter.trim())
    .filter(Boolean)
    .map((parameter) => {
        const tokens = scanSource(parameter).filter((token) => token.kind === 'word').map((token) => token.text);
        const type = convertType(tokens[0] ?? 'handle');
        const name = tokens[1] ?? 'value';
        return `${type} ${name}`;
    });

const lowerFunctionHeader = (header: string, kind: 'function' | 'method') => {
    const open = header.indexOf('(');
    const close = header.lastIndexOf(')');
    if (open < 0 || close < open) return undefined;
    const before = header.slice(0, open).trim();
    const beforeTokens = scanSource(before).filter((token) => token.kind === 'word').map((token) => token.text);
    const name = beforeTokens.at(-1);
    if (!name) return undefined;
    const returnMarker = header.indexOf('->', close);
    const returnType = returnMarker >= 0 ? convertType(header.slice(returnMarker + 2).trim()) : 'nothing';
    const parameters = splitParameters(header.slice(open + 1, close));
    const visibility = beforeTokens.find((token) => token === 'public' || token === 'private');
    return `${visibility ? `${visibility} ` : ''}${kind} ${name} takes ${parameters.length ? parameters.join(', ') : 'nothing'} returns ${returnType}`;
};

const lowerExpression = (source: string) => {
    const tokens = scanSource(source);
    const replacements: Array<[number, number, string]> = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token.kind === 'operator' && token.text === '&&') replacements.push([token.start, token.end, 'and']);
        if (token.kind === 'operator' && token.text === '||') replacements.push([token.start, token.end, 'or']);
        if (token.kind === 'operator' && token.text === '!') replacements.push([token.start, token.end, 'not ']);
        if (token.kind === 'word' && token.text === 'null') replacements.push([token.start, token.end, 'null']);
    }
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

/** Lowers the common brace-based Zinc subset into JASS before AST construction. */
export const lowerZincBlocks = (source: string): ZincLoweringResult => {
    const lines = source.split(/\r?\n/u);
    const output: string[] = [];
    const stack: Block[] = [];
    const diagnostics: string[] = [];
    let inZinc = false;
    let changed = false;
    let indent = 0;
    const emit = (line: string, level = indent) => output.push(`${' '.repeat(4 * Math.max(level, 0))}${line}`);

    for (let lineNumber = 0; lineNumber < lines.length; lineNumber++) {
        const raw = lines[lineNumber];
        const trimmed = raw.trim();
        if (trimmed === '//! zinc' || trimmed === '--! zinc') {
            inZinc = true;
            changed = true;
            continue;
        }
        if (inZinc && (trimmed === '//! endzinc' || trimmed === '--! endzinc')) {
            inZinc = false;
            continue;
        }
        if (!inZinc) {
            output.push(raw);
            continue;
        }
        for (const fragment of fragments(raw)) {
            const code = fragment.trim();
            if (!code) continue;
            if (code === '}') {
                const block = stack.pop();
                indent--;
                if (!block) {
                    diagnostics.push(`Unexpected Zinc closing brace at line ${lineNumber + 1}`);
                    continue;
                }
                emit(block === 'function' ? 'endfunction' : block === 'method' ? 'endmethod' : block === 'library' ? 'endlibrary' : block === 'scope' ? 'endscope' : block === 'struct' ? 'endstruct' : block === 'module' ? 'endmodule' : block === 'while' ? 'endloop' : 'endif', indent);
                continue;
            }
            if (code === '{') {
                const previous = output.at(-1)?.trim() ?? '';
                if (previous === 'else') stack.push('if');
                continue;
            }
            if (code === ';') continue;
            if (code === 'else') {
                emit('else', Math.max(indent - 1, 0));
                continue;
            }
            const header = code.endsWith('{') ? code.slice(0, -1).trim() : code;
            const words = scanSource(header).filter((token) => token.kind === 'word').map((token) => token.text);
            const kind = words.includes('function') ? 'function' : words.includes('method') ? 'method' : undefined;
            if (kind) {
                const lowered = lowerFunctionHeader(header, kind);
                if (!lowered) {
                    diagnostics.push(`Unsupported Zinc function header at line ${lineNumber + 1}`);
                    emit(header);
                    continue;
                }
                emit(lowered);
                stack.push(kind);
                indent++;
                continue;
            }
            if (words[0] === 'library' || words[0] === 'scope' || words[0] === 'struct' || words[0] === 'module') {
                const block = words[0] as Block;
                emit(header);
                stack.push(block);
                indent++;
                continue;
            }
            if (words[0] === 'if' || words[0] === 'while') {
                const open = header.indexOf('(');
                const close = header.lastIndexOf(')');
                const condition = open >= 0 && close > open ? lowerExpression(header.slice(open + 1, close)) : 'true';
                if (words[0] === 'while') {
                    emit('loop');
                    emit(`exitwhen not (${condition})`);
                    stack.push('while');
                } else {
                    emit(`if ${condition} then`);
                    stack.push('if');
                }
                indent++;
                continue;
            }
            let statement = lowerExpression(header);
            const statementWords = scanSource(statement).filter((token) => token.kind === 'word').map((token) => token.text);
            if (['int', 'bool', 'real'].includes(statementWords[0] ?? '')) {
                statement = `local ${convertType(statementWords[0])} ${statement.slice(statementWords[0].length).trim()}`;
            }
            if (statement.endsWith(';')) statement = statement.slice(0, -1).trimEnd();
            emit(statement);
        }
    }
    if (inZinc) diagnostics.push('Unclosed Zinc block');
    return { code: output.join('\n'), diagnostics, changed };
};
