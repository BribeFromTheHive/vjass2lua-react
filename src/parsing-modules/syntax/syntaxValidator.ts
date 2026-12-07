import { scanSource } from './sourceScanner.ts';
import type { ContainerNode, ProgramNode } from './ast.ts';

const lineNumberAt = (source: string, position: number) => source.slice(0, position).split('\n').length;

const linesWithPositions = (text: string, start: number, fullSource: string) => text.split(/\r?\n/u).map((line, index) => ({
    line,
    lineNumber: lineNumberAt(fullSource, start) + index,
}));

const firstWords = (line: string) => scanSource(line)
    .filter((token) => token.kind === 'word')
    .map((token) => token.text);

const validateStatements = (node: ContainerNode, source: string) => {
    const diagnostics: string[] = [];
    for (const { line, lineNumber } of linesWithPositions(node.body, node.bodyLocation.start, source)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('//')) continue;
        const tokens = scanSource(trimmed).filter((token) => token.kind !== 'comment');
        const words = firstWords(trimmed);
        const first = words[0];
        if (!first) continue;
        const hasAssignment = tokens.some((token) => token.kind === 'operator' && token.text === '=');
        const allowedAssignmentPrefix = new Set(['set', 'local', 'if', 'elseif', 'while', 'for', 'return']);
        if (hasAssignment && !allowedAssignmentPrefix.has(first) && !['function', 'method'].includes(first)) {
            diagnostics.push(`JASS assignments must use 'set' at line ${lineNumber}`);
        }
        const firstToken = tokens[0];
        const secondToken = tokens[1];
        const isDirectCall = firstToken?.kind === 'word' && secondToken?.text === '(' &&
            !['call', 'return', 'if', 'elseif', 'while', 'for', 'set', 'local'].includes(first);
        if (isDirectCall) diagnostics.push(`JASS function calls must use 'call' at line ${lineNumber}`);
    }
    return diagnostics;
};

export const validateJassProgram = (program: ProgramNode) => {
    const diagnostics: string[] = [];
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
