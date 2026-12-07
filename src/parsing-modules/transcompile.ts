import { parseFunctions } from './jass/parse.functions.ts';
import { parseGlobals } from './jass/parse.globalsblock.ts';
import { parseLoops } from './jass/parse.loops.ts';
import { parseContainers } from './vjass/parse_containers.ts';
import { parseClasses } from './vjass/parse.classes.ts';
import { killSimpleJASSTokens } from './jass/killSimpleJassTokens.ts';
import { ConfigContextType } from '../ConfigContext.ts';
import { parseLocals } from './vjass/parse.locals.ts';
import { encoder } from './encoding/encoder.ts';
import { decoder } from './encoding/decoder.ts';
import { zincDispatcher } from './zinc/zincDispatcher.ts';
import { parseZinc } from './zinc/parseZinc.ts';
import { parseTextmacros } from './vjass/parse.textmacros.ts';
import './regular-expressions/regex-interface.ts';
import { compileSource } from './compiler.ts';

export const isGeneratedLua = (source: string) => /(?:^|\r?\n)--Conversion by vJass2Lua\s*$/u.test(source);

/**
 * Control the logical order in which code conversion takes place.
 * This is not necessarily the only order in which to do things, but the aim is to ensure that code isn't getting
 * parsed in the wrong context.
 * */
export const transcompile = (
    script: string,
    { spacing, config, isConverted, prevText }: ConfigContextType,
) => {
    prevText.current = script;

    const pureResult = compileSource(script, { spacing, useAlias: config.useAlias });
    if (pureResult.fatalDiagnostics?.length) {
        throw new Error(pureResult.fatalDiagnostics.join('\n'));
    }
    // Advanced Zinc currently requires the compatibility compiler. Keep the
    // source intact instead of sending it through the incomplete vJASS regex
    // pipeline, which can loop on Zinc's short-form branches.
    if (pureResult.processor === 'legacy' && /^\s*\/\/!\s*zinc\b/m.test(script)) {
        isConverted.current = false;
        return script;
    }
    if (pureResult.processor === 'line' || pureResult.processor === 'ast') {
        let output = pureResult.code;
        if (config.deleteEmmy) {
            output = output.replace(/[ \t]*---@[^\r\n]*/g, '');
        }
        output += '\n--Conversion by vJass2Lua';
        if (config.autoCopy && navigator.clipboard) {
            navigator.clipboard.writeText(output).catch(console.error);
        }
        isConverted.current = true;
        return output;
    }

    const baseIndent = ' '.repeat(spacing);

    script = encoder(script, spacing, config);

    // Zinc is a source-language container and must be lowered before the JASS
    // passes run. The old call was disabled, leaving Zinc blocks unprocessed.
    script = parseZinc(script, config, baseIndent);
    script = zincDispatcher(script, config);
    script = killSimpleJASSTokens(script, config);
    script = parseLocals(script);
    script = parseContainers(script, baseIndent);
    script = parseLoops(script, config);
    script = parseGlobals(script);
    script = parseTextmacros(script);
    script = parseClasses(script, baseIndent);
    script = parseFunctions(script, config);
    script = script.replace(/\bthistype\.(end|else|elseif)\b/g, '$1');
    if (config.deleteEmmy) {
        script = script.replace(/[ \t]*---@[^\r\n]*/g, '');
    }

    script = decoder(script);

    script += '\n--Conversion by vJass2Lua';
    if (config.autoCopy && navigator.clipboard) {
        navigator.clipboard.writeText(script).catch(console.error);
    }
    isConverted.current = true;
    return script;
};
