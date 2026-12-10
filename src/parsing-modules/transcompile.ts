import type { ConfigContextType } from '../ConfigContext.ts';
import { compileSource } from './compiler.ts';
import { scanSource } from './syntax/sourceScanner.ts';

const conversionMarker = '--Conversion by vJass2Lua';

export const isGeneratedLua = (source: string) =>
    source.trimEnd().split('\n').at(-1) === conversionMarker;

export const transcompile = (
    script: string,
    { spacing, config, isConverted, prevText }: ConfigContextType,
) => {
    const result = compileSource(script, {
        spacing,
        useAlias: config.useAlias,
        commentDebug: config.commentDebug,
        deleteNatives: config.deleteNatives,
        avoidRepeatUntil: config.avoidRepeatUntil,
    });
    if (result.fatalDiagnostics?.length) {
        throw new Error(result.fatalDiagnostics.join('\n'));
    }

    let output = result.code;
    if (config.deleteComments || config.deleteEmmy) {
        output = scanSource(output, 'lua').filter((token) => {
            if (token.kind !== 'comment') return false;
            return token.text.startsWith('---@') ? config.deleteEmmy : config.deleteComments;
        }).reduceRight((code, { start, end }) => {
            while (code[start - 1] === ' ' || code[start - 1] === '\t') start--;
            return code.slice(0, start) + code.slice(end);
        }, output);
    }
    if (config.shouldDeleteLineBreaks) {
        output = output.split('\n').filter((line) => line.trim()).join('\n');
    }
    output += '\n' + conversionMarker;
    if (config.autoCopy && typeof navigator !== 'undefined' && navigator.clipboard) {
        navigator.clipboard.writeText(output).catch(console.error);
    }
    prevText.current = script;
    isConverted.current = true;
    return output;
};
