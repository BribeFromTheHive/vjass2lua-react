import { canCompileJassLines, compileJassLines } from './syntax/lineCompiler.ts';
import { parseProgram } from './syntax/containerParser.ts';
import { canCompileAst, compileAstProgram } from './syntax/astCompiler.ts';
import { expandTextmacros } from './syntax/textmacroExpander.ts';
import { lowerZincBlocks } from './syntax/zincLowerer.ts';
import { validateJassProgram } from './syntax/syntaxValidator.ts';
import { lowerBlockComments } from './syntax/sourceScanner.ts';
import luaparse from 'luaparse';

export interface CompilerOptions {
    spacing?: number;
    useAlias?: boolean;
    commentDebug?: boolean;
    deleteNatives?: boolean;
    avoidRepeatUntil?: boolean;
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
export const compileSource = (source: string, options: CompilerOptions = {}): CompilerResult => {
    const original = source;
    const zincResult = lowerZincBlocks(source);
    const macroResult = expandTextmacros(lowerBlockComments(zincResult.code));
    source = macroResult.code;
    const program = parseProgram(source);
    program.diagnostics.unshift(...zincResult.diagnostics, ...macroResult.diagnostics);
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
        const result = compileAstProgram(program, options);
        const luaDiagnostics = validateGeneratedLua(result.code);
        return {
            code: result.code,
            processor: 'ast',
            diagnostics: [...result.diagnostics, ...luaDiagnostics],
            fatalDiagnostics: luaDiagnostics,
        };
    }
    if (!canCompileJassLines(source)) {
        const diagnostics = ['Unsupported source construct; conversion was not applied.'];
        return { code: original, processor: 'unsupported', diagnostics, fatalDiagnostics: diagnostics };
    }
    const code = compileJassLines(source, options);
    const luaDiagnostics = validateGeneratedLua(code);
    return {
        code,
        processor: 'line',
        diagnostics: luaDiagnostics,
        fatalDiagnostics: luaDiagnostics,
    };
};
