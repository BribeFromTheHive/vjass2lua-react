import { parseProgram } from './syntax/containerParser.ts';
import { scanSource, lowerBlockComments } from './syntax/sourceScanner.ts';
import { lowerZincBlocks } from './syntax/zincLowerer.ts';

export interface LibraryDependency { library: string; required: string[]; optional: string[]; }

export const detectResourceName = (source: string) => {
    const { children } = parseProgram(lowerBlockComments(lowerZincBlocks(source).code));
    for (const kind of ['library', 'struct', 'scope'] as const) {
        for (const node of children) {
            if (node.kind !== kind) continue;
            const tokens = scanSource(node.header).filter(({ kind }) => kind !== 'comment');
            const name = tokens[tokens.findIndex(({ text }) => text === kind) + 1];
            if (name?.kind === 'word') return name.text;
        }
    }
};

export const readLibraryDependencies = (source: string): LibraryDependency[] => {
    const result: LibraryDependency[] = [];
    const program = parseProgram(lowerBlockComments(lowerZincBlocks(source).code));
    for (const { header: line, kind } of program.children) {
        if (kind !== 'library') continue;
        const header = line.match(/^\s*(?:private\s+|public\s+)?library\s+([A-Za-z_]\w*)(.*)$/i);
        if (!header) continue;
        const clause = header[2].match(/\b(?:requires|needs|uses)\s+(.+?)(?=\s+initializer\b|\s+onInit\b|$)/i)?.[1];
        const required: string[] = [];
        const optional: string[] = [];
        if (clause) {
            for (const part of clause.split(',')) {
                const dependency = part.trim().match(/^(optional\s+)?([A-Za-z_]\w*)/i);
                if (!dependency) continue;
                const target = dependency[1] ? optional : required;
                if (!target.includes(dependency[2])) target.push(dependency[2]);
            }
        }
        result.push({ library: header[1], required, optional });
    }
    return result;
};

export const findMissingDependencies = (sources: string[], convertedSources: string[] = []) => {
    const declarations = sources.flatMap(readLibraryDependencies);
    const supplied = new Set([...declarations, ...convertedSources.flatMap(readLibraryDependencies)]
        .map(({ library }) => library));
    const missingRequired = new Set<string>();
    const skippedOptional = new Set<string>();
    for (const declaration of declarations) {
        declaration.required.forEach((name) => { if (!supplied.has(name)) missingRequired.add(name); });
        declaration.optional.forEach((name) => { if (!supplied.has(name)) skippedOptional.add(name); });
    }
    return { missingRequired: [...missingRequired], skippedOptional: [...skippedOptional] };
};
