import { canCompileJassLines, compileJassLines } from './syntax/lineCompiler.ts';
import { parseProgram } from './syntax/containerParser.ts';
import { canCompileAst, compileAstProgram } from './syntax/astCompiler.ts';
import { expandTextmacros } from './syntax/textmacroExpander.ts';
import { lowerZincBlocks } from './syntax/zincLowerer.ts';

export interface CompilerOptions {
    spacing?: number;
    useAlias?: boolean;
}

export interface CompilerResult {
    code: string;
    processor: 'line' | 'ast' | 'legacy';
    diagnostics?: string[];
}

/** Pure compiler entry point. It has no React, Monaco, or clipboard dependencies. */
export const compileSource = (source: string, options: CompilerOptions = {}): CompilerResult => {
    const zincResult = lowerZincBlocks(source);
    const macroResult = expandTextmacros(zincResult.code);
    source = macroResult.code;
    const program = parseProgram(source);
    program.diagnostics.unshift(...zincResult.diagnostics, ...macroResult.diagnostics);
    if (program.diagnostics.length === 0 && canCompileAst(program) && program.children.some(({ kind }) =>
        ['library', 'scope', 'globals', 'function', 'method', 'struct', 'module', 'interface'].includes(kind),
    )) {
        const result = compileAstProgram(program, options);
        return { code: result.code, processor: 'ast', diagnostics: result.diagnostics };
    }
    if (!canCompileJassLines(source) || program.diagnostics.length > 0) {
        return { code: source, processor: 'legacy', diagnostics: program.diagnostics };
    }
    return {
        code: compileJassLines(source, options),
        processor: 'line',
    };
};
