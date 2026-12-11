import { canCompileJassLines, compileJassLines } from './syntax/lineCompiler.ts';
import { parseProgram } from './syntax/containerParser.ts';
import { canCompileAst, createAstCompiler } from './syntax/astCompiler.ts';
import { expandTextmacroBatch } from './syntax/textmacroExpander.ts';
import { lowerZincBlocks, restoreZincBlockComments } from './syntax/zincLowerer.ts';
import { validateJassProgram } from './syntax/syntaxValidator.ts';
import { lowerBlockComments, restoreBlockComments, scanSource } from './syntax/sourceScanner.ts';
import { foldLibraryConditions } from './syntax/libraryConditions.ts';
import luaparse from 'luaparse';

export interface CompilerOptions {
    spacing?: number;
    useAlias?: boolean;
    commentDebug?: boolean;
    deleteNatives?: boolean;
    avoidRepeatUntil?: boolean;
    exportPublicApis?: boolean;
    preserveAssignmentAlignment?: boolean;
    includeEmmy?: boolean;
}

export interface CompilerResult {
    code: string;
    processor: 'line' | 'ast' | 'unsupported';
    diagnostics?: string[];
    fatalDiagnostics?: string[];
}

const validateGeneratedLua = (code: string) => {
    try {
        luaparse.parse(code, { luaVersion: '5.3' });
        return [];
    } catch (error) {
        const parseError = error as { line?: number; message?: string };
        return [`Lua syntax error at line ${parseError.line ?? 1}: ${parseError.message ?? 'unexpected token'}`];
    }
};

/** Pure compiler entry point. It has no React, Monaco, or clipboard dependencies. */
export const compileSources = (sources: readonly string[], options: CompilerOptions = {}, peers: readonly string[] = []): CompilerResult[] => {
    const prepared = expandTextmacroBatch([...sources, ...peers]).map((macro) => {
        const zinc = lowerZincBlocks(macro.code);
        return { code: lowerBlockComments(zinc.code), diagnostics: [...macro.diagnostics, ...zinc.diagnostics] };
    });
    const libraries = new Set<string>();
    const structure = prepared.map(({ code }) => parseProgram(code));
    for (const program of structure) {
        for (const node of program.children) {
            if (node.kind !== 'library') continue;
            const tokens = scanSource(node.header).filter((token) => token.kind !== 'comment');
            const index = tokens.findIndex(({ text }) => text === 'library');
            const name = tokens[index + 1];
            if (name?.kind === 'word') libraries.add(name.text);
        }
    }
    const folded = prepared.map(({ code }) => foldLibraryConditions(code, libraries));
    const referencedLibraryFlags = new Set(folded.flatMap((code) => scanSource(code)
        .filter(({ kind, text }) => kind === 'word' && text.startsWith('LIBRARY_'))
        .map(({ text }) => text)));
    const programs = folded.map((code, index) => code === prepared[index].code ? structure[index] : parseProgram(code));
    const emitAst = createAstCompiler(programs, { ...options, referencedLibraryFlags });
    return sources.map((original, index) => {
        const program = programs[index];
        const source = program.source;
        program.diagnostics.unshift(...prepared[index].diagnostics);
        program.diagnostics.push(...validateJassProgram(program));
        if (!canCompileAst(program) && program.diagnostics.length === 0) {
            program.diagnostics.push('Unsupported source construct; conversion was not applied.');
        }
        if (program.diagnostics.length) {
            return { code: original, processor: 'unsupported', diagnostics: program.diagnostics, fatalDiagnostics: program.diagnostics };
        }
        if (program.children.some(({ kind }) =>
            ['library', 'scope', 'globals', 'function', 'method', 'struct', 'module', 'interface', 'novjass'].includes(kind),
        )) {
            const result = emitAst(program);
            if (result.diagnostics.length > program.diagnostics.length) {
                return { code: original, processor: 'unsupported', diagnostics: result.diagnostics, fatalDiagnostics: result.diagnostics };
            }
            const code = restoreBlockComments(restoreZincBlockComments(result.code));
            const luaDiagnostics = validateGeneratedLua(code);
            return {
                code,
                processor: 'ast',
                diagnostics: [...result.diagnostics, ...luaDiagnostics],
                fatalDiagnostics: luaDiagnostics,
            };
        }
        if (!canCompileJassLines(source)) {
            const diagnostics = ['Unsupported source construct; conversion was not applied.'];
            return { code: original, processor: 'unsupported', diagnostics, fatalDiagnostics: diagnostics };
        }
        const code = restoreBlockComments(restoreZincBlockComments(compileJassLines(source, options)));
        const luaDiagnostics = validateGeneratedLua(code);
        return {
            code,
            processor: 'line',
            diagnostics: luaDiagnostics,
            fatalDiagnostics: luaDiagnostics,
        };
    });
};

export const compileSource = (source: string, options: CompilerOptions = {}, peers: readonly string[] = []) =>
    compileSources([source], options, peers)[0];
