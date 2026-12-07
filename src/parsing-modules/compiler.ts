import { canCompileJassLines, compileJassLines } from './syntax/lineCompiler.ts';
import { parseProgram } from './syntax/containerParser.ts';
import { canCompileAst, compileAstProgram } from './syntax/astCompiler.ts';
import { expandTextmacros } from './syntax/textmacroExpander.ts';
import { lowerZincBlocks } from './syntax/zincLowerer.ts';
import { validateJassProgram } from './syntax/syntaxValidator.ts';
import luaparse from 'luaparse';

export interface CompilerOptions {
    spacing?: number;
    useAlias?: boolean;
}

export interface CompilerResult {
    code: string;
    processor: 'line' | 'ast' | 'legacy';
    diagnostics?: string[];
    fatalDiagnostics?: string[];
}

const validateGeneratedLua = (code: string) => {
    try {
        luaparse.parse(code, { luaVersion: '5.2' });
        return [];
    } catch (error) {
        const parseError = error as { line?: number; message?: string };
        return [`Lua syntax error at line ${parseError.line ?? 1}: ${parseError.message ?? 'unexpected token'}`];
    }
};

/** Pure compiler entry point. It has no React, Monaco, or clipboard dependencies. */
export const compileSource = (source: string, options: CompilerOptions = {}): CompilerResult => {
    const zincResult = lowerZincBlocks(source);
    const macroResult = expandTextmacros(zincResult.code);
    source = macroResult.code;
    if (!zincResult.astEligible) {
        return { code: source, processor: 'legacy', diagnostics: macroResult.diagnostics };
    }
    const program = parseProgram(source);
    program.diagnostics.unshift(...zincResult.diagnostics, ...macroResult.diagnostics);
    program.diagnostics.push(...validateJassProgram(program));
    const astCapable = canCompileAst(program);
    const fatalDiagnostics = astCapable ? program.diagnostics : program.diagnostics.filter((diagnostic) =>
        diagnostic.startsWith('JASS ') || diagnostic.startsWith("'private'") || diagnostic.startsWith("'public'"));
    if (zincResult.astEligible && program.diagnostics.length === 0 && astCapable && program.children.some(({ kind }) =>
        ['library', 'scope', 'globals', 'function', 'method', 'struct', 'module', 'interface'].includes(kind),
    )) {
        const result = compileAstProgram(program, options);
        const luaDiagnostics = validateGeneratedLua(result.code);
        return {
            code: result.code,
            processor: 'ast',
            diagnostics: [...result.diagnostics, ...luaDiagnostics],
            fatalDiagnostics: luaDiagnostics,
        };
    }
    if (!canCompileJassLines(source) || program.diagnostics.length > 0) {
        return { code: source, processor: 'legacy', diagnostics: program.diagnostics, fatalDiagnostics };
    }
    const code = compileJassLines(source, options);
    const luaDiagnostics = validateGeneratedLua(code);
    return {
        code,
        processor: 'line',
        diagnostics: luaDiagnostics,
        fatalDiagnostics: [...(fatalDiagnostics ?? []), ...luaDiagnostics],
    };
};
