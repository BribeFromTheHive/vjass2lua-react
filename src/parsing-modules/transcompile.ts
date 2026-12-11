import type { ConfigContextType } from '../ConfigContext.ts';
import { compileSources } from './compiler.ts';
import { scanSource } from './syntax/sourceScanner.ts';

const conversionMarker = '--Conversion by vJass2Lua';

export const isGeneratedLua = (source: string) =>
    source.trimEnd().split('\n').at(-1) === conversionMarker;

export const transcompile = (
    script: string,
    { spacing, config, isConverted, prevText }: ConfigContextType,
    peers: readonly string[] = [],
) => {
    const [result] = transcompileBatch([script], { spacing, config }, peers);
    if (result.fatalDiagnostics?.length) throw new Error(result.fatalDiagnostics.join('\n'));
    prevText.current = script;
    isConverted.current = true;
    return result.code;
};

export const transcompileBatch = (
    scripts: readonly string[],
    { spacing, config }: Pick<ConfigContextType, 'spacing' | 'config'>,
    peers: readonly string[] = [],
) => compileSources(scripts, {
        spacing,
        useAlias: config.useAlias,
        commentDebug: config.commentDebug,
        deleteNatives: config.deleteNatives,
        avoidRepeatUntil: config.avoidRepeatUntil,
        exportPublicApis: config.exportPublicApis,
        preserveAssignmentAlignment: config.preserveAssignmentAlignment,
        includeEmmy: config.includeEmmy,
    }, peers).map((result) => result.fatalDiagnostics?.length ? result : {
        ...result, code: formatOutput(result.code, config),
    });

const formatOutput = (code: string, config: ConfigContextType['config']) => {
    let output = code;
    if (config.deleteComments || config.includeEmmy === false) {
        output = scanSource(output, 'lua').filter((token) => {
            if (token.kind !== 'comment') return false;
            const isEmmyAnnotation = token.text.startsWith('---@') || token.text.startsWith('--[[@');
            return isEmmyAnnotation ? config.includeEmmy === false : config.deleteComments;
        }).reduceRight((code, { start, end }) => {
            while (code[start - 1] === ' ' || code[start - 1] === '\t') start--;
            return code.slice(0, start) + code.slice(end);
        }, output);
    }
    if (config.shouldDeleteLineBreaks) {
        output = output.split('\n').filter((line) => line.trim()).join('\n');
    }
    if (config.includeWatermark !== false) output += '\n' + conversionMarker;
    return output;
};
