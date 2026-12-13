import { jassCharacterLiteral, scanSource, type SourceToken } from './sourceScanner.ts';
import { convertJASSTypeToLua } from '../parseHelpers.ts';

export interface LineCompilerOptions {
    publicPrefix?: string;
    publicPrefixExpression?: string;
    preserveAssignmentAlignment?: boolean;
    includeEmmy?: boolean;
    spacing?: number;
    globalIndentOffset?: number;
    useAlias?: boolean;
    commentDebug?: boolean;
    deleteNatives?: boolean;
    avoidRepeatUntil?: boolean;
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

const splitTopLevelValues = (source: string) => {
    const values: string[] = [];
    let cursor = 0;
    let depth = 0;
    for (const token of codeTokens(source)) {
        if (['(', '[', '{'].includes(token.text)) depth++;
        if ([')', ']', '}'].includes(token.text)) depth--;
        if (token.text === ',' && depth === 0) {
            values.push(source.slice(cursor, token.start).trim());
            cursor = token.end;
        }
    }
    values.push(source.slice(cursor).trim());
    return values.filter(Boolean);
};

const withoutTrailingComment = (source: string) => {
    const comment = scanSource(source).find((token) => token.kind === 'comment');
    return comment ? source.slice(0, comment.start).trimEnd() : source.trimEnd();
};

const replaceTokenText = (
    source: string,
    replacements: Array<[number, number, string]>,
) => replacements.reduceRight(
    (result, [start, end, text]) => result.slice(0, start) + text + result.slice(end),
    source,
);

export const expression = (
    source: string,
    integerContext = false,
    stringContext = false,
    stringNames = new Set<string>(),
) => {
    const normalized = source.trim();
    const tokens = scanSource(normalized).filter((token) => token.kind !== 'comment');
    const replacements: Array<[number, number, string]> = [];
    for (const [index, token] of tokens.entries()) {
        if (token.kind === 'word' && token.text === 'null') replacements.push([token.start, token.end, 'nil']);
        if (token.kind === 'word' && token.text === 'function' && tokens[index + 1]?.kind === 'word') {
            replacements.push([token.start, tokens[index + 1].start, '']);
        }
        const literal = jassCharacterLiteral(token);
        if (literal?.length === 1) replacements.push([token.start, token.end, String(literal.charCodeAt(0))]);
        if (literal?.length === 4) replacements.push([token.start, token.end, `FourCC(${token.text})`]);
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

const findLoopGuards = (lines: string[], avoidRepeatUntil: boolean) => {
    const guards = new Map<number, { index: number; kind: 'head' | 'tail'; end: number }>();
    const stack: Array<{ start: number; first?: number }> = [];
    const keywords = lines.map((line) => codeTokens(line)[0]?.text);
    let previous: number | undefined;
    for (const [index, keyword] of keywords.entries()) {
        if (!keyword) continue;
        const loop = stack.at(-1);
        if (loop && loop.first === undefined) loop.first = index;
        if (keyword === 'loop') stack.push({ start: index });
        if (keyword === 'endloop' && loop) {
            stack.pop();
            if (loop.first !== undefined && keywords[loop.first] === 'exitwhen') {
                guards.set(loop.start, { index: loop.first, kind: 'head', end: index });
            } else if (!avoidRepeatUntil && previous !== undefined && keywords[previous] === 'exitwhen') {
                guards.set(loop.start, { index: previous, kind: 'tail', end: index });
            }
        }
        previous = index;
    }
    return guards;
};

const continuationCondition = (condition: string) => {
    const tokens = codeTokens(condition);
    if (tokens[0]?.text === 'not' && tokens[1]?.text === '(') {
        let depth = 0;
        for (const [index, token] of tokens.entries()) {
            if (token.text === '(') depth++;
            if (token.text === ')' && --depth === 0) {
                if (index === tokens.length - 1) return condition.slice(tokens[1].start);
                break;
            }
        }
    }
    return `not (${condition})`;
};

/**
 * Compiles the ordinary JASS subset one line at a time.
 * It deliberately consumes tokens instead of matching a whole function with a regular expression.
 */
export const compileJassLines = (source: string, options: LineCompilerOptions = {}) => {
    const baseIndent = ' '.repeat(options.spacing ?? 4);
    const lines = source.split(/\r\n|\n|\r/);
    const loopGuards = findLoopGuards(lines, options.avoidRepeatUntil ?? false);
    const movedExits = new Map([...loopGuards.values()].map((guard) => [guard.index, guard]));
    const repeatConditions = new Map<number, string>();
    const output: string[] = [];
    const integerNames = new Set(options.integerNames);
    const stringNames = new Set(options.stringNames);
    let indent = 0;
    let returnType = 'nothing';
    let inGlobals = false;

    const emit = (line: string, level = indent) => output.push(baseIndent.repeat(Math.max(0, level)) + line);

    for (const [lineIndex, rawLine] of lines.entries()) {
        const line = sourceWithoutComment(rawLine);
        let codeLine = line.trimStart();
        const comment = rawLine.slice(rawLine.indexOf(line) + line.length).trim();
        let tokens = codeTokens(codeLine);
        if (tokens.length === 0) {
            if (comment) emit('--' + comment.slice(2));
            else if (output.length && output.at(-1) !== '') output.push('');
            continue;
        }
        if (tokens[0].text === 'static' && tokens[1]?.text === 'if') {
            codeLine = codeLine.slice(tokens[1].start);
            tokens = codeTokens(codeLine);
        }
        if (tokens[0].text === 'debug' && tokens[1]) {
            if (options.commentDebug !== false) {
                emit('-- ' + codeLine);
                continue;
            }
            codeLine = codeLine.slice(tokens[1].start);
            tokens = codeTokens(codeLine);
        }
        const first = tokens[0].text;

        // Zinc anonymous functions are lowered to Lua function expressions.
        // They are not JASS named-function declarations and must pass through
        // without being rewritten as `function anonymous(...)`.
        if (first === 'function' && tokens[1]?.text === '(') {
            emit(expression(codeLine, false, false, stringNames));
            continue;
        }

        if (first === 'function' || (first === 'native' && options.deleteNatives === false)) {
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
            if (first === 'native') {
                emit(`function ${name}(${parameters.names.join(', ')}) end -- native stub`, 0);
                integerNames.clear();
                stringNames.clear();
                returnType = 'nothing';
                continue;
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
        if (first === 'hook' && tokens[1] && tokens[2]) {
            emit(`vJass.hook('${tokens[1].text}', ${codeLine.slice(tokens[2].start)})`);
            continue;
        }
        if (first === 'private' && tokens[1]?.text === 'keyword' && isWord(tokens[2])) {
            if (inGlobals) {
                const sourceIndent = rawLine.match(/^[ \t]*/u)?.[0].length ?? 0;
                const relativeIndent = Math.max(0, sourceIndent - (options.globalIndentOffset ?? 0));
                const globalIndent = Math.floor(relativeIndent / Math.max(1, options.spacing ?? 4));
                emit(`local ${tokens[2].text}`, globalIndent);
            } else emit(`local ${tokens[2].text}`);
            continue;
        }
        if (first === 'keyword' || tokens[1]?.text === 'keyword') continue;
        if (first === 'type' && tokens[2]?.text === 'extends') {
            emit(`---@class ${tokens[1].text}: ${convertJASSTypeToLua(tokens[3]?.text ?? 'handle')}`);
            continue;
        }
        if (inGlobals && isWord(tokens[0])) {
            // Globals are lowered to Lua locals, so retain their original
            // source columns. This keeps declarations inside a library or
            // scope aligned with their vJASS position after the container
            // syntax itself is removed.
            const sourceIndent = rawLine.match(/^[ \t]*/u)?.[0].length ?? 0;
            const relativeIndent = Math.max(0, sourceIndent - (options.globalIndentOffset ?? 0));
            const globalIndent = Math.floor(relativeIndent / Math.max(1, options.spacing ?? 4));
            const visibility = first === 'private' || first === 'public' ? first : undefined;
            const typeIndex = visibility ? 1 : 0;
            const constant = tokens[typeIndex]?.text === 'constant';
            const declarationIndex = typeIndex + Number(constant);
            const declaration = tokens[declarationIndex]?.text;
            const isArray = tokens[declarationIndex + 1]?.text === 'array';
            const nameToken = tokens[declarationIndex + (isArray ? 2 : 1)];
            const name = nameToken?.text;
            if (name) {
                const assignment = tokens.find((token) => token.text === '=');
                const declarationGroups = splitTopLevelValues(withoutTrailingComment(codeLine.slice(nameToken.start)))
                    .map((item) => {
                        const itemTokens = codeTokens(item);
                        const itemName = itemTokens[0];
                        const itemAssignment = itemTokens.find((token) => token.text === '=');
                        return {
                            name: itemName?.kind === 'word' ? itemName.text : undefined,
                            assignment: itemAssignment,
                            value: itemAssignment ? item.slice(itemAssignment.end).trim() : undefined,
                        };
                    });
                const completeGroups = declarationGroups.flatMap((item) =>
                    item.name && item.assignment && item.value ? [{ ...item, name: item.name, value: item.value }] : [],
                );
                if (completeGroups.length > 1 && completeGroups.length === declarationGroups.length) {
                    completeGroups.forEach((item) => {
                        if (declaration === 'integer') integerNames.add(item.name);
                        if (declaration === 'string') stringNames.add(item.name);
                    });
                    const leftHandSide = `${visibility ? 'local ' : ''}${completeGroups.map((item) => item.name).join(', ')}`;
                    const assignmentGap = options.preserveAssignmentAlignment
                        ? ' '.repeat(Math.max(1, (assignment?.start ?? nameToken.start) - leftHandSide.length)) : ' ';
                    const values = completeGroups.map((item) =>
                        expression(item.value, declaration === 'integer', declaration === 'string', stringNames),
                    );
                    emit(`${leftHandSide}${assignmentGap}= ${values.join(', ')}`, globalIndent);
                    if (visibility === 'public' && options.publicPrefix) {
                        for (const item of completeGroups) {
                            const key = options.publicPrefixExpression
                                ? `${options.publicPrefixExpression}${item.name}'`
                                : `'${options.publicPrefix}${item.name}'`;
                            if (constant) emit(`_G[${key}] = ${item.name}`, globalIndent);
                            else emit(`GlobalRemap(${key}, function() return ${item.name} end, function(value) ${item.name} = value end)`, globalIndent);
                        }
                    }
                    continue;
                }
                if (declaration === 'integer') integerNames.add(name);
                if (declaration === 'string') stringNames.add(name);
                const hasInitializer = Boolean(assignment) || isArray;
                const value = assignment
                    ? expression(codeLine.slice(assignment.end), declaration === 'integer', declaration === 'string', stringNames)
                    : isArray ? jassArrayInitializer(declaration) : '';
                const leftHandSide = `${visibility ? 'local ' : ''}${name}`;
                const assignmentGap = options.preserveAssignmentAlignment && assignment
                    ? ' '.repeat(Math.max(1, assignment.start - leftHandSide.length))
                    : ' ';
                const annotation = options.includeEmmy
                    ? ` ---@type ${convertJASSTypeToLua(declaration)}${isArray ? '[]' : ''}`
                    : '';
                if (hasInitializer || visibility) {
                    emit(`${leftHandSide}${hasInitializer ? `${assignmentGap}= ${value}` : ''}${annotation}`, globalIndent);
                } else {
                    // Keep an uninitialized public JASS global visible to LuaLS.
                    // Assigning nil removes the key from _G at runtime, but its
                    // annotated assignment still declares the global statically.
                    emit(`${name} = nil${annotation}`, globalIndent);
                }
                if (visibility === 'public' && options.publicPrefix) {
                    const key = options.publicPrefixExpression
                        ? `${options.publicPrefixExpression}${name}'`
                        : `'${options.publicPrefix}${name}'`;
                    if (constant || isArray) emit(`_G[${key}] = ${name}`, globalIndent);
                    else emit(`GlobalRemap(${key}, function() return ${name} end, function(value) ${name} = value end)`, globalIndent);
                }
                continue;
            }
        }
        if (first === 'local') {
            const type = tokens[1]?.text ?? 'any';
            const nameToken = tokens[2];
            const name = nameToken?.text ?? 'value';
            const assignmentToken = tokens.find((token) => token.text === '=');
            const assignment = assignmentToken?.start ?? -1;
            const zincColumnsMatch = comment.match(/__VJASS2LUA_ZINC_LOCAL_COLUMNS_(.+)__$/u);
            const zincColumns = zincColumnsMatch
                ? JSON.parse(decodeURIComponent(zincColumnsMatch[1])) as { name: number; assignment: number | null }
                : undefined;
            if (type === 'integer') integerNames.add(name);
            if (type === 'string') stringNames.add(name);
            const declarationPadding = options.preserveAssignmentAlignment
                ? Math.max(5, (nameToken?.start ?? 'local '.length) - 'local'.length - 1)
                : 0;
            const zincGap = zincColumns && options.preserveAssignmentAlignment
                ? Math.max(3, zincColumns.name - 'local'.length)
                : undefined;
            const leftHandSide = zincGap !== undefined
                ? `local${' '.repeat(zincGap)}${name}`
                : options.preserveAssignmentAlignment
                    ? `local ${' '.repeat(declarationPadding)}${name}`
                : `local ${name}`;
            const assignmentColumn = zincColumns?.assignment ?? assignment;
            const assignmentGap = options.preserveAssignmentAlignment && assignmentToken
                ? ' '.repeat(Math.max(1, assignmentColumn - leftHandSide.length))
                : ' ';
            const annotation = options.includeEmmy ? ` ---@type ${convertJASSTypeToLua(type)}` : '';
            emit(`${leftHandSide}${assignment >= 0 ? `${assignmentGap}= ${expression(codeLine.slice(assignment + 1), type === 'integer', type === 'string', stringNames)}` : ''}${annotation}`);
            continue;
        }
        if (first === 'set' || first === 'call') {
            const assignment = first === 'set' ? tokens.find((token) => token.kind === 'operator' && token.text === '=') : undefined;
            const target = codeLine.slice(first.length, assignment?.start).trim();
            if (assignment) {
                const emittedTarget = expression(target);
                const targetStart = codeLine.indexOf(target, first.length);
                const assignmentGap = options.preserveAssignmentAlignment
                    ? ' '.repeat(Math.max(1, assignment.start - targetStart - emittedTarget.length))
                    : ' ';
                emit(`${emittedTarget}${assignmentGap}= ${expression(codeLine.slice(assignment.end), integerNames.has(target), stringNames.has(target), stringNames)}`);
            } else emit(expression(target, false, false, stringNames));
            continue;
        }
        if (first === 'return') {
            const rest = codeLine.slice('return'.length).trim();
            emit(rest ? `return ${expression(rest, returnType === 'integer', returnType === 'string', stringNames)}` : 'return');
            continue;
        }
        if (first === 'if') {
            const then = tokens.find((token) => token.kind === 'word' && token.text === 'then');
            emit(`if ${expression(codeLine.slice(2, then?.start), false, false, stringNames)} then`);
            indent++;
            continue;
        }
        if (first === 'elseif') {
            indent--;
            const then = tokens.find((token) => token.kind === 'word' && token.text === 'then');
            emit(`elseif ${expression(codeLine.slice('elseif'.length, then?.start), false, false, stringNames)} then`);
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
            const condition = first === 'endloop' ? repeatConditions.get(lineIndex) : undefined;
            emit(condition === undefined ? 'end' : `until ${condition}`);
            continue;
        }
        if (first === 'loop') {
            const guard = loopGuards.get(lineIndex);
            if (guard?.kind === 'head') {
                const exit = sourceWithoutComment(lines[guard.index]).trimStart();
                const condition = expression(exit.slice('exitwhen'.length), false, false, stringNames);
                emit(`while ${continuationCondition(condition)} do`);
            } else {
                emit(guard?.kind === 'tail' ? 'repeat' : 'while true do');
            }
            indent++;
            continue;
        }
        if (first === 'exitwhen') {
            const condition = expression(codeLine.slice('exitwhen'.length), false, false, stringNames);
            const guard = movedExits.get(lineIndex);
            if (guard?.kind === 'tail') repeatConditions.set(guard.end, condition);
            if (!guard) emit(`if ${condition} then break end`);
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
