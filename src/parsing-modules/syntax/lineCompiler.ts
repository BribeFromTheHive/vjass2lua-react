import { scanSource, type SourceToken } from './sourceScanner.ts';
import { convertJASSTypeToLua } from '../parseHelpers.ts';

export interface LineCompilerOptions {
    publicPrefix?: string;
    spacing?: number;
    useAlias?: boolean;
    integerNames?: Iterable<string>;
    stringNames?: Iterable<string>;
}

const isWord = (token: SourceToken | undefined) => token?.kind === 'word';

export const jassArrayInitializer = (type: string) => {
    switch (type) {
        case 'integer':
        case 'real':
            return '__jarray(0)';
        case 'boolean':
            return '__jarray(false)';
        case 'string':
            return "__jarray('')";
        default:
            return '{}';
    }
};

const codeTokens = (line: string) => scanSource(line).filter((token) => token.kind !== 'comment');

const replaceTokenText = (
    source: string,
    replacements: Array<[number, number, string]>,
) => replacements.reduceRight(
    (result, [start, end, text]) => result.slice(0, start) + text + result.slice(end),
    source,
);

const expression = (
    source: string,
    integerContext: boolean,
    stringContext: boolean,
    stringNames: Set<string>,
) => {
    const normalized = source.trim();
    const tokens = scanSource(normalized).filter((token) => token.kind !== 'comment');
    const replacements: Array<[number, number, string]> = [];
    for (const token of tokens) {
        if (token.kind === 'word' && token.text === 'null') replacements.push([token.start, token.end, 'nil']);
        if (token.kind === 'operator' && token.text === '!=') replacements.push([token.start, token.end, '~=']);
        if (integerContext && token.kind === 'operator' && token.text === '/') {
            replacements.push([token.start, token.end, '//']);
        }
    }
    const result = replaceTokenText(normalized, replacements);
    const concatTokens = scanSource(result).filter((token) => token.kind !== 'comment');
    const concatReplacements: Array<[number, number, string]> = [];
    for (let i = 0; i < concatTokens.length; i++) {
        const token = concatTokens[i];
        if (token.kind !== 'operator' || token.text !== '+') continue;
        const left = concatTokens[i - 1];
        const right = concatTokens[i + 1];
        const hasStringOperand = left?.kind === 'string' || right?.kind === 'string' ||
            (left?.kind === 'word' && stringNames.has(left.text)) ||
            (right?.kind === 'word' && stringNames.has(right.text));
        if (stringContext || hasStringOperand) {
            concatReplacements.push([token.start, token.end, '..']);
        }
    }
    return replaceTokenText(result, concatReplacements).trim();
};

const parseParameters = (tokens: SourceToken[], start: number, end: number) => {
    const names: string[] = [];
    const integers = new Set<string>();
    const strings = new Set<string>();
    const annotations: Array<{ name: string; type: string }> = [];
    if (tokens[start]?.text === 'nothing') return { names, integers, strings, annotations };
    for (let i = start; i < end;) {
        if (tokens[i].text === ',') { i++; continue; }
        const type = tokens[i]?.text;
        const isArray = tokens[i + 1]?.text === 'array';
        const name = tokens[i + (isArray ? 2 : 1)]?.text;
        if (!type || !name) break;
        names.push(name);
        if (type === 'integer') integers.add(name);
        if (type === 'string') strings.add(name);
        annotations.push({
            name,
            type: `${convertJASSTypeToLua(type)}${isArray ? '[]' : ''}`,
        });
        i += isArray ? 3 : 2;
    }
    return { names, integers, strings, annotations };
};

const sourceWithoutComment = (line: string) => {
    const comment = scanSource(line).find((token) => token.kind === 'comment');
    return comment ? line.slice(0, comment.start).trimEnd() : line;
};

/**
 * Compiles the ordinary JASS subset one line at a time.
 * It deliberately consumes tokens instead of matching a whole function with a regular expression.
 */
export const compileJassLines = (source: string, options: LineCompilerOptions = {}) => {
    const baseIndent = ' '.repeat(options.spacing ?? 4);
    const lines = source.split(/\r\n|\n|\r/);
    const output: string[] = [];
    const integerNames = new Set(options.integerNames);
    const stringNames = new Set(options.stringNames);
    let indent = 0;
    let returnType = 'nothing';
    let inGlobals = false;

    const emit = (line: string, level = indent) => output.push(baseIndent.repeat(Math.max(0, level)) + line);

    for (const rawLine of lines) {
        const line = sourceWithoutComment(rawLine);
        const codeLine = line.trimStart();
        const comment = rawLine.slice(rawLine.indexOf(line) + line.length).trim();
        const tokens = codeTokens(codeLine);
        if (tokens.length === 0) {
            if (comment) emit('--' + comment.slice(2));
            else if (output.length && output.at(-1) !== '') output.push('');
            continue;
        }
        const first = tokens[0].text;

        // Zinc anonymous functions are lowered to Lua function expressions.
        // They are not JASS named-function declarations and must pass through
        // without being rewritten as `function anonymous(...)`.
        if (first === 'function' && tokens[1]?.text === '(') {
            emit(expression(codeLine, false, false, stringNames));
            continue;
        }

        if (first === 'function') {
            const takes = tokens.findIndex((token) => token.text === 'takes');
            const returns = tokens.findIndex((token) => token.text === 'returns');
            const name = tokens[1]?.text ?? 'anonymous';
            const parameters = parseParameters(tokens, takes + 1, returns);
            returnType = tokens[returns + 1]?.text ?? 'nothing';
            parameters.integers.forEach((name) => integerNames.add(name));
            parameters.strings.forEach((name) => stringNames.add(name));
            if (options.useAlias) {
                const args = parameters.annotations
                    .map(({ name, type }) => `${name}: ${type}`)
                    .join(', ');
                const result = returnType === 'nothing'
                    ? ''
                    : `:${convertJASSTypeToLua(returnType)}`;
                if (args || result) emit(`---@type fun(${args})${result}`, 0);
            } else {
                parameters.annotations.forEach(({ name, type }) => emit(`---@param ${name} ${type}`, 0));
                if (returnType !== 'nothing') emit(`---@return ${convertJASSTypeToLua(returnType)}`, 0);
            }
            emit(`function ${name}(${parameters.names.join(', ')})`, 0);
            indent = 1;
            continue;
        }
        if (first === 'endfunction') {
            indent = 0;
            emit('end', 0);
            integerNames.clear();
            stringNames.clear();
            returnType = 'nothing';
            continue;
        }
        if (first === 'globals') {
            inGlobals = true;
            continue;
        }
        if (first === 'endglobals') {
            inGlobals = false;
            continue;
        }
        if (first === 'native') {
            emit('-- ' + line);
            continue;
        }
        if (inGlobals && isWord(tokens[0])) {
            const visibility = first === 'private' || first === 'public' ? first : undefined;
            const typeIndex = visibility ? 1 : 0;
            const constant = tokens[typeIndex]?.text === 'constant';
            const declarationIndex = typeIndex + Number(constant);
            const declaration = tokens[declarationIndex]?.text;
            const isArray = tokens[declarationIndex + 1]?.text === 'array';
            const name = tokens[declarationIndex + (isArray ? 2 : 1)]?.text;
            if (name) {
                const assignment = tokens.find((token) => token.text === '=');
                if (declaration === 'integer') integerNames.add(name);
                if (declaration === 'string') stringNames.add(name);
                const value = assignment
                    ? expression(codeLine.slice(assignment.end), declaration === 'integer', declaration === 'string', stringNames)
                    : isArray ? jassArrayInitializer(declaration) : 'nil';
                emit(`${visibility ? 'local ' : ''}${name} = ${value}`, 0);
                if (visibility === 'public' && options.publicPrefix) {
                    const key = `'${options.publicPrefix}${name}'`;
                    if (constant || isArray) emit(`_G[${key}] = ${name}`, 0);
                    else emit(`GlobalRemap(${key}, function() return ${name} end, function(value) ${name} = value end)`, 0);
                }
                continue;
            }
        }
        if (first === 'local') {
            const type = tokens[1]?.text ?? 'any';
            const name = tokens[2]?.text ?? 'value';
            const assignment = codeLine.indexOf('=');
            if (type === 'integer') integerNames.add(name);
            if (type === 'string') stringNames.add(name);
            emit(`local ${name}${assignment >= 0 ? ` = ${expression(codeLine.slice(assignment + 1), type === 'integer', type === 'string', stringNames)}` : ''}`);
            continue;
        }
        if (first === 'set' || first === 'call') {
            const rest = codeLine.slice(first.length).trim();
            const assignment = rest.indexOf('=');
            const target = assignment >= 0 ? rest.slice(0, assignment).trim() : '';
            emit(assignment >= 0
                ? `${target} = ${expression(rest.slice(assignment + 1), integerNames.has(target), stringNames.has(target), stringNames)}`
                : expression(rest, false, false, stringNames));
            continue;
        }
        if (first === 'return') {
            const rest = codeLine.slice('return'.length).trim();
            emit(rest ? `return ${expression(rest, returnType === 'integer', returnType === 'string', stringNames)}` : 'return');
            continue;
        }
        if (first === 'if') {
            const then = codeLine.lastIndexOf('then');
            emit(`if ${expression(codeLine.slice(2, then >= 0 ? then : undefined), false, false, stringNames)} then`);
            indent++;
            continue;
        }
        if (first === 'elseif') {
            indent--;
            emit(`elseif ${expression(codeLine.slice('elseif'.length), false, false, stringNames)} then`);
            indent++;
            continue;
        }
        if (first === 'else') {
            indent--;
            emit('else');
            indent++;
            continue;
        }
        if (first === 'endif' || first === 'endloop') {
            indent--;
            emit('end');
            continue;
        }
        if (first === 'loop') {
            emit('while true do');
            indent++;
            continue;
        }
        if (first === 'exitwhen') {
            emit(`if ${expression(codeLine.slice('exitwhen'.length), false, false, stringNames)} then break end`);
            continue;
        }
        emit(expression(codeLine, false, false, stringNames));
    }
    while (output.at(-1) === '') output.pop();
    return output.join('\n');
};

export const canCompileJassLines = (source: string) => {
    const unsupported = new Set(['library', 'endlibrary', 'scope', 'endscope', 'struct', 'endstruct', 'module', 'endmodule', '//!', 'textmacro', 'zinc']);
    return !source.includes('//!') &&
        !scanSource(source).some((token) => token.kind === 'word' && unsupported.has(token.text));
};
