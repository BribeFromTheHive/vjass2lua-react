import { scanSource, type SourceToken } from './sourceScanner.ts';
import type { ContainerKind, ContainerNode, ProgramNode } from './ast.ts';

interface OpenContainer {
    node: ContainerNode;
    closeWords: string[];
}

const closeWords: Partial<Record<ContainerKind, string[]>> = {
    globals: ['endglobals'],
    function: ['endfunction'],
    method: ['endmethod', 'endfunction'],
    library: ['endlibrary'],
    scope: ['endscope'],
    struct: ['endstruct'],
    module: ['endmodule'],
    interface: ['endinterface'],
    textmacro: ['endtextmacro'],
    zinc: ['endzinc'],
    novjass: ['endnovjass'],
};

const starts = new Set<ContainerKind>([
    'globals', 'function', 'method', 'library', 'scope', 'struct', 'module',
    'interface', 'textmacro', 'zinc', 'novjass',
]);

const lineStart = (source: string, position: number) => {
    const newline = source.lastIndexOf('\n', position - 1);
    return newline < 0 ? 0 : newline + 1;
};

const lineEnd = (source: string, position: number) => {
    const newline = source.indexOf('\n', position);
    return newline < 0 ? source.length : newline;
};

const lineNumber = (source: string, position: number) =>
    source.slice(0, position).split('\n').length;

const firstWordsOnLine = (source: string, token: SourceToken) => {
    const start = lineStart(source, token.start);
    const end = lineEnd(source, token.start);
    return scanSource(source.slice(start, end)).filter((item) => item.kind !== 'comment');
};

const directive = (token: SourceToken) => {
    if (token.kind !== 'comment') return undefined;
    const text = token.text.trim();
    if (!text.startsWith('//!') && !text.startsWith('--!')) return undefined;
    const words = text.slice(3).trim().split(' ').filter(Boolean);
    return { command: words[0] ?? '', words };
};

const kindForStart = (words: SourceToken[], directiveName?: string): ContainerKind | undefined => {
    if (directiveName === 'textmacro') return 'textmacro';
    if (directiveName === 'zinc') return 'zinc';
    if (directiveName === 'novjass') return 'novjass';
    const values = words.map((word) => word.text);
    if (values[0] === 'globals') return 'globals';
    const functionIndex = values.indexOf('function');
    const functionPrefix = values.slice(0, Math.max(functionIndex, 0));
    const isFunctionHeader = functionIndex >= 0 && (
        functionIndex === 0 || functionPrefix.every((value) => ['private', 'public', 'stub', 'constant'].includes(value))
    );
    if (isFunctionHeader) {
        return values[functionIndex + 1] === 'interface' ? 'interface' : 'function';
    }
    if (values.includes('method')) return 'method';
    if (values[0] === 'library' || values[1] === 'library') return 'library';
    if (values[0] === 'scope' || values[1] === 'scope') return 'scope';
    if (values[0] === 'struct' || values[1] === 'struct') return 'struct';
    if (values[0] === 'module' || values[1] === 'module') return 'module';
    if (values[0] === 'interface' || values[1] === 'interface') return 'interface';
    return undefined;
};

const closeForWord = (word: string): ContainerKind | undefined => {
    for (const [kind, words] of Object.entries(closeWords)) {
        if (words?.includes(word)) return kind as ContainerKind;
    }
    return undefined;
};

const makeNode = (
    kind: ContainerKind,
    source: string,
    start: number,
    headerEnd: number,
): ContainerNode => ({
    kind,
    header: source.slice(start, headerEnd).trimEnd(),
    body: '',
    children: [],
    location: { start, end: headerEnd, line: lineNumber(source, start) },
    bodyLocation: { start: headerEnd, end: headerEnd, line: lineNumber(source, headerEnd) },
});

/**
 * Parses container boundaries while preserving the original source ranges.
 * Comments and strings are tokenized, so words such as `endstruct` inside them do not close a node.
 */
export const parseProgram = (source: string): ProgramNode => {
    const program: ProgramNode = { kind: 'program', source, children: [], diagnostics: [] };
    const stack: OpenContainer[] = [];
    const tokens = scanSource(source);

    const append = (node: ContainerNode) => {
        const parent = stack.at(-1)?.node;
        if (parent) parent.children.push(node);
        else program.children.push(node);
    };

    for (const token of tokens) {
        const startsAtLine = token.start === lineStart(source, token.start) ||
            source.slice(lineStart(source, token.start), token.start).trim() === '';
        if (!startsAtLine) continue;

        const tokenDirective = directive(token);
        if (stack.at(-1)?.node.kind === 'novjass' && tokenDirective?.command !== 'endnovjass') continue;
        if (tokenDirective) {
            if (tokenDirective.command === 'endzinc' || tokenDirective.command === 'endnovjass' || tokenDirective.command === 'endtextmacro') {
                closeNode(tokenDirective.command.slice(3) as ContainerKind, token);
            } else if (starts.has(tokenDirective.command as ContainerKind)) {
                openNode(tokenDirective.command as ContainerKind, token.start, token.end);
            }
            continue;
        }
        if (token.kind !== 'word') continue;
        const word = token.text;
        const closingKind = closeForWord(word);
        if (closingKind) {
            closeNode(closingKind, token);
            continue;
        }
        const lineWords = firstWordsOnLine(source, token);
        const kind = kindForStart(lineWords);
        if (kind) {
            // Interface method entries are signatures (often with `defaults`), not
            // method bodies. They have no endmethod token in vJASS.
            if (kind === 'method' && stack.at(-1)?.node.kind === 'interface') continue;
            const isFunctionInterface = kind === 'interface' && lineWords.some((item) => item.text === 'function') && lineWords.some((item) => item.text === 'interface');
            if (isFunctionInterface) {
                append(makeNode(kind, source, lineStart(source, token.start), lineEnd(source, token.start)));
            } else {
                openNode(kind, lineStart(source, token.start), lineEnd(source, token.start));
            }
        }
    }

    for (const open of stack) {
        program.diagnostics.push(`Unclosed ${open.node.kind} at line ${open.node.location.line}`);
        open.node.body = source.slice(open.node.bodyLocation.start);
        open.node.location.end = source.length;
        open.node.bodyLocation.end = source.length;
    }
    return program;

    function openNode(kind: ContainerKind, start: number, headerEnd: number) {
        const node = makeNode(kind, source, start, headerEnd);
        node.bodyLocation.start = Math.min(source.length, headerEnd + (source[headerEnd] === '\n' ? 1 : 0));
        append(node);
        stack.push({ node, closeWords: closeWords[kind] ?? [] });
    }

    function closeNode(expected: ContainerKind, token: SourceToken) {
        const open = stack.at(-1);
        if (!open) {
            program.diagnostics.push(`Unexpected ${token.text} at line ${lineNumber(source, token.start)}`);
            return;
        }
        if (!open.closeWords.includes(token.text) && expected !== open.node.kind) {
            program.diagnostics.push(`Expected ${open.closeWords.join(' or ')} but found ${token.text} at line ${lineNumber(source, token.start)}`);
            return;
        }
        stack.pop();
        const end = token.end;
        open.node.body = source.slice(open.node.bodyLocation.start, token.start);
        open.node.location.end = end;
        open.node.bodyLocation.end = token.start;
    }
};
