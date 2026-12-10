import { jassCharacterLiteral, scanSource, startsWithCall } from './sourceScanner.ts';
import type { ContainerNode, ProgramNode } from './ast.ts';

const lineNumberAt = (source: string, position: number) => source.slice(0, position).split('\n').length;

const linesWithPositions = (text: string, start: number, fullSource: string) => text.split(/\r?\n/u).map((line, index) => ({
    line,
    lineNumber: lineNumberAt(fullSource, start) + index,
}));

const firstWords = (line: string) => scanSource(line)
    .filter((token) => token.kind === 'word')
    .map((token) => token.text);

const expressionStatements = new Set(['return', 'if', 'elseif', 'exitwhen', 'while', 'for', 'set', 'local']);

const validateCallsAndLiterals = (source: string) => {
    const diagnostics: string[] = [];
    let inNoVjass = false;
    for (const [index, line] of source.split(/\r?\n/u).entries()) {
        const directive = line.trim();
        if (directive === '//! novjass' || directive === '--! novjass') inNoVjass = true;
        if (directive === '//! endnovjass' || directive === '--! endnovjass') inNoVjass = false;
        if (inNoVjass) continue;

        const lineNumber = index + 1;
        const scanned = scanSource(line).filter((token) => token.kind !== 'comment');
        const tokens = scanned[0]?.text === 'debug' ? scanned.slice(1) : scanned;
        const first = tokens[0]?.text;
        if (first === 'call' && !startsWithCall(tokens.slice(1))) {
            diagnostics.push(`JASS 'call' must be followed by a function call at line ${lineNumber}`);
        } else if (first && !expressionStatements.has(first) && startsWithCall(tokens)) {
            diagnostics.push(`JASS function calls must use 'call' at line ${lineNumber}`);
        }
        for (const token of tokens) {
            if (token.kind !== 'string' || !token.text.startsWith("'")) continue;
            const length = jassCharacterLiteral(token)?.length;
            if (length !== 1 && length !== 4) {
                diagnostics.push(`JASS character literals must contain exactly 1 or 4 ASCII characters at line ${lineNumber}`);
            }
        }
    }
    return diagnostics;
};

const validateStatements = (node: ContainerNode, source: string) => {
    const diagnostics: string[] = [];
    for (const { line, lineNumber } of linesWithPositions(node.body, node.bodyLocation.start, source)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('//')) continue;
        const scanned = scanSource(trimmed).filter((token) => token.kind !== 'comment');
        const tokens = scanned[0]?.text === 'debug' ? scanned.slice(1) : scanned;
        const words = tokens.filter((token) => token.kind === 'word').map((token) => token.text);
        const first = words[0];
        if (!first) continue;
        const hasAssignment = tokens.some((token) => token.kind === 'operator' && token.text === '=');
        const allowedAssignmentPrefix = new Set(['set', 'local', 'if', 'elseif', 'while', 'for', 'return']);
        if (hasAssignment && !allowedAssignmentPrefix.has(first) && !['function', 'method'].includes(first)) {
            diagnostics.push(`JASS assignments must use 'set' at line ${lineNumber}`);
        }
    }
    return diagnostics;
};

export const validateJassProgram = (program: ProgramNode) => {
    const diagnostics = validateCallsAndLiterals(program.source);
    const visit = (node: ContainerNode, parent?: ContainerNode) => {
        if (node.kind === 'globals' && !parent) {
            for (const { line, lineNumber } of linesWithPositions(node.body, node.bodyLocation.start, program.source)) {
                const words = firstWords(line.trim());
                if (words[0] === 'private' || words[0] === 'public') {
                    diagnostics.push(`'${words[0]}' globals are only valid inside a library or scope at line ${lineNumber}`);
                }
            }
        }
        if ((node.kind === 'function' || node.kind === 'method') && node.body) {
            diagnostics.push(...validateStatements(node, program.source));
        }
        node.children.forEach((child) => visit(child, node));
    };
    program.children.forEach((node) => visit(node));
    return diagnostics;
};
