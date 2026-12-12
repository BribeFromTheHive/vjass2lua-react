import { scanSource, startsWithCall } from './sourceScanner.ts';

export interface ZincLoweringResult {
    code: string;
    diagnostics: string[];
    changed: boolean;
}

type Block = 'library' | 'scope' | 'struct' | 'module' | 'function' | 'method' | 'anonymous' | 'if' | 'inline-if' | 'while';

const typeMap: Record<string, string> = {
    bool: 'boolean',
    int: 'integer',
    real: 'real',
    void: 'nothing',
};

const convertType = (type: string) => typeMap[type] ?? type;

const fragments = (line: string) => {
    let parenthesisDepth = 0;
    const boundaries = scanSource(line).filter((token) => {
        if (token.text === '(') parenthesisDepth++;
        if (token.text === ')') parenthesisDepth--;
        return token.kind === 'other' && ['{', '}', ';'].includes(token.text) &&
            (token.text !== ';' || parenthesisDepth === 0);
    });
    if (!boundaries.length) return [line];
    const result: string[] = [];
    let cursor = 0;
    for (const boundary of boundaries) {
        if (line.slice(cursor, boundary.start).trim()) result.push(line.slice(cursor, boundary.start));
        result.push(boundary.text);
        cursor = boundary.end;
    }
    if (line.slice(cursor).trim()) result.push(line.slice(cursor));
    return result;
};

const splitParameters = (source: string) => source
    .split(',')
    .map((parameter) => parameter.trim())
    .filter(Boolean)
    .map((parameter) => {
        const tokens = scanSource(parameter).filter((token) => token.kind === 'word').map((token) => token.text);
        const type = convertType(tokens[0] ?? 'handle');
        const name = tokens[1] ?? 'value';
        return `${type} ${name}`;
    });

const lowerFunctionHeader = (header: string, kind: 'function' | 'method') => {
    const open = header.indexOf('(');
    const close = header.lastIndexOf(')');
    if (open < 0 || close < open) return undefined;
    const before = header.slice(0, open).trim();
    const beforeTokens = scanSource(before).filter((token) => token.kind === 'word').map((token) => token.text);
    const name = beforeTokens.at(-1);
    if (!name) return undefined;
    const returnMarker = header.indexOf('->', close);
    const returnType = returnMarker >= 0 ? convertType(header.slice(returnMarker + 2).trim()) : 'nothing';
    const parameters = splitParameters(header.slice(open + 1, close));
    const modifiers = beforeTokens.filter((token) => ['public', 'private', 'static'].includes(token));
    return `${modifiers.length ? modifiers.join(' ') + ' ' : ''}${kind} ${name} takes ${parameters.length ? parameters.join(', ') : 'nothing'} returns ${returnType}`;
};

const isAnonymousFunctionHeader = (source: string) => {
    const tokens = scanSource(source).filter((token) => token.kind !== 'comment');
    return tokens.some((token, index) => token.kind === 'word' && token.text === 'function' && tokens[index + 1]?.text === '(');
};

const lowerExpression = (source: string) => {
    const tokens = scanSource(source);
    const replacements: Array<[number, number, string]> = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token.kind === 'operator' && ['&&', '||'].includes(token.text)) {
            replacements.push([tokens[i - 1]?.end ?? token.start, tokens[i + 1]?.start ?? token.end,
                token.text === '&&' ? ' and ' : ' or ']);
        }
        if (token.kind === 'operator' && token.text === '!') replacements.push([token.start, token.end, 'not ']);
        if (token.text === ':' && tokens[i - 1]?.kind === 'word' && tokens[i + 1]?.kind === 'word') {
            const index = tokens[i - 1];
            const array = tokens[i + 1];
            replacements.push([index.start, array.end, `${array.text}[${index.text}]`]);
            i++;
        }
        if (token.kind === 'operator' && ['+=', '-=', '*=', '/='].includes(token.text) && tokens[0]?.kind === 'word') {
            const target = lowerExpression(source.slice(0, token.start)).trim();
            replacements.push([tokens[i - 1].end, tokens[i + 1]?.start ?? token.end, ` = ${target} ${token.text[0]} `]);
        }
    }
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

const isArrayDeclarator = (tokens: ReturnType<typeof scanSource>, index: number) =>
    tokens[index]?.kind === 'word' && tokens[index + 1]?.text === '[' && tokens[index + 2]?.text === ']';

const primitiveTypes = new Set(['int', 'bool', 'real', 'integer', 'boolean']);

const conditionClose = (source: string, open: number) => {
    const tokens = scanSource(source.slice(open));
    let depth = 0;
    for (const token of tokens) {
        if (token.text === '(') depth++;
        if (token.text === ')') {
            depth--;
            if (depth === 0) return open + token.start;
        }
    }
    return -1;
};

const lowerStatement = (source: string) => {
    const statement = lowerExpression(source).trim();
    const tokens = scanSource(statement).filter((token) => token.kind !== 'comment');
    const first = tokens[0]?.text ?? '';
    if (tokens.some((token) => token.kind === 'operator' && token.text === '=') && !['local', 'set', 'return', 'call', 'if', 'while', 'for', 'constant', 'integer', 'boolean', 'real', 'int', 'bool'].includes(first)) {
        return `set ${statement}`;
    }
    if (first !== 'return' && startsWithCall(tokens)) return `call ${statement}`;
    return statement;
};

const splitTopLevel = (source: string) => {
    const result: string[] = [];
    let cursor = 0;
    let depth = 0;
    for (const token of scanSource(source)) {
        if (token.text === '(' || token.text === '[') depth++;
        if (token.text === ')' || token.text === ']') depth--;
        if (token.text === ',' && depth === 0) {
            result.push(source.slice(cursor, token.start).trim());
            cursor = token.end;
        }
    }
    result.push(source.slice(cursor).trim());
    return result.filter(Boolean);
};

const preserveZincBlockComments = (source: string) => {
    let inZinc = false;
    const replacements: Array<{ start: number; end: number; text: string }> = [];
    for (const token of scanSource(source)) {
        if (token.kind !== 'comment') continue;
        const text = token.text.trim();
        if (text === '//! zinc' || text === '--! zinc') { inZinc = true; continue; }
        if (text === '//! endzinc' || text === '--! endzinc') { inZinc = false; continue; }
        if (!inZinc || !token.text.startsWith('/*')) continue;

        // Carry Zinc block comments through the JASS parser as tagged line
        // comments, then restore them as Lua block comments after emission.
        // This keeps source code after */ available to the lowerer while the
        // restored closing delimiter can share its original row with that code.
        const newline = source.indexOf('\n', token.end);
        const lineEnd = newline < 0 ? source.length : newline;
        const lineStart = source.lastIndexOf('\n', token.start - 1) + 1;
        const prefix = source.slice(lineStart, token.start);
        const suffix = source.slice(token.end, lineEnd);
        const nextComment = scanSource(suffix).find((item) => item.kind === 'comment');
        const suffixCode = nextComment ? suffix.slice(0, nextComment.start) : suffix;
        const commentLines = token.text.slice(2, token.text.endsWith('*/') ? -2 : undefined).split(/\r\n|\n|\r/u);
        if (commentLines[0] === '') commentLines.shift();
        const separateClose = commentLines.length > 0 && commentLines.at(-1)?.trim() === '';
        const closeIndent = separateClose ? commentLines.pop() ?? '' : '';
        const suffixWhitespace = suffix.match(/^\s*/u)?.[0] ?? '';
        const preservedCommentLines = [...commentLines];
        if (prefix.trim() && (preservedCommentLines[0].match(/^[ \t]*/u)?.[0].length ?? 0) >= 2) {
            preservedCommentLines[0] = preservedCommentLines[0].replace(/^[ \t]{2}/u, '');
        }
        const prefixWhitespace = prefix.match(/[ \t]*$/u)?.[0] ?? '';
        const sourceIndent = prefix.match(/^[ \t]*/u)?.[0] ?? '';
        const prefixSemicolons = scanSource(prefix).filter((item) => item.kind === 'other' && item.text === ';');
        const semicolonWhitespace = prefix.match(/[ \t]*;[ \t]*$/u)?.[0] ?? '';
        const openerMetadata = encodeURIComponent(JSON.stringify({
            whitespace: prefixWhitespace,
            indent: sourceIndent,
            preserveSemicolon: prefixSemicolons.length > 1,
            semicolonWhitespace,
        }));
        const sourceFragments = fragments(suffixCode);
        const suffixStatements = sourceFragments.filter((part) => part.trim() && part.trim() !== ';');
        const semicolons = scanSource(suffixCode).filter((item) => item.kind === 'other' && item.text === ';');
        const suffixSeparators = semicolons.slice(0, Math.max(0, suffixStatements.length - 1)).map((semicolon) => {
            const before = suffixCode.slice(0, semicolon.start).match(/[ \t]*$/u)?.[0] ?? '';
            const after = suffixCode.slice(semicolon.end).match(/^[ \t]*/u)?.[0] ?? '';
            return `${before};${after}`;
        });
        const markers = [
            prefix.trim()
                ? `//__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__${openerMetadata}`
                : `//__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__${encodeURIComponent(JSON.stringify({ indent: sourceIndent }))}`,
            ...preservedCommentLines.map((line) => `//__VJASS2LUA_ZINC_BLOCK_LINE__${encodeURIComponent(line)}`),
            `//__VJASS2LUA_ZINC_BLOCK_CLOSE__${encodeURIComponent(JSON.stringify({ separateClose, closeIndent }))}`,
            ...(suffixCode.trim() ? [`//__VJASS2LUA_ZINC_BLOCK_SUFFIX__${encodeURIComponent(JSON.stringify({
                whitespace: suffixWhitespace,
                statementCount: suffixStatements.length,
                separators: suffixSeparators,
            }))}`] : []),
        ].join('\n');
        replacements.push({
            start: token.start,
            end: token.end,
            text: (prefix.trim() ? '\n' : '') + markers + (suffixCode.trim() ? '\n' : ''),
        });
    }
    return replacements.reduceRight((result, replacement) =>
        result.slice(0, replacement.start) + replacement.text + result.slice(replacement.end), source);
};

/** Restores tagged Zinc comments as Lua block comments after code emission. */
export const restoreZincBlockComments = (source: string) => {
    const lines = source.split('\n');
    const output: string[] = [];
    let appendInlineFirstLine = false;
    for (let index = 0; index < lines.length; index += 1) {
        const line = lines[index];
        const trimmed = line.trimStart();
        const indentation = line.slice(0, line.length - trimmed.length);
        if (trimmed.startsWith('--__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__')) {
            const metadataText = trimmed.slice('--__VJASS2LUA_ZINC_BLOCK_OPEN_INLINE__'.length);
            const metadata = metadataText
                ? JSON.parse(decodeURIComponent(metadataText)) as {
                    whitespace: string;
                    indent: string;
                    preserveSemicolon: boolean;
                    semicolonWhitespace: string;
                }
                : { whitespace: ' ', indent: '', preserveSemicolon: false, semicolonWhitespace: '' };
            const previous = output.pop();
            const inlineGap = metadata.whitespace || ' ';
            const codeTerminator = metadata.preserveSemicolon
                ? metadata.semicolonWhitespace.replace(/;[ \t]*$/u, '') + ';'
                : '';
            if (previous !== undefined) {
                const annotation = previous.match(/^(.*?)(\s+---@type\s+.+)$/u);
                if (annotation) {
                    output.push(indentation + annotation[2].trimStart());
                    output.push(annotation[1] + codeTerminator + inlineGap + '--[[');
                } else output.push(previous + codeTerminator + inlineGap + '--[[');
            } else output.push(indentation + codeTerminator + inlineGap + '--[[');
            appendInlineFirstLine = true;
            continue;
        }
        if (trimmed.startsWith('--__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__')) {
            const metadataText = trimmed.slice('--__VJASS2LUA_ZINC_BLOCK_OPEN_STANDALONE__'.length);
            const metadata = metadataText
                ? JSON.parse(decodeURIComponent(metadataText)) as { indent: string }
                : { indent: '' };
            output.push(metadata.indent + '--[[');
            appendInlineFirstLine = false;
            continue;
        }
        if (trimmed.startsWith('--__VJASS2LUA_ZINC_BLOCK_LINE__')) {
            const content = decodeURIComponent(trimmed.slice('--__VJASS2LUA_ZINC_BLOCK_LINE__'.length));
            if (appendInlineFirstLine && output.length) output[output.length - 1] += content;
            else output.push(content);
            appendInlineFirstLine = false;
            continue;
        }
        if (trimmed.startsWith('--__VJASS2LUA_ZINC_BLOCK_CLOSE__')) {
            const metadataText = trimmed.slice('--__VJASS2LUA_ZINC_BLOCK_CLOSE__'.length);
            const metadata = metadataText
                ? JSON.parse(decodeURIComponent(metadataText)) as { separateClose: boolean; closeIndent: string }
                : { separateClose: false, closeIndent: '' };
            if (metadata.separateClose) output.push(metadata.closeIndent + ']]');
            else if (output.length) output[output.length - 1] += ']]';
            else output.push(indentation + '--[[]]');
            continue;
        }
        if (trimmed.startsWith('--__VJASS2LUA_ZINC_BLOCK_SUFFIX__')) {
            const suffixData = JSON.parse(decodeURIComponent(trimmed.slice('--__VJASS2LUA_ZINC_BLOCK_SUFFIX__'.length))) as {
                whitespace: string;
                statementCount: number;
                separators: string[];
            };
            const statements = lines.slice(index + 1, index + 1 + suffixData.statementCount)
                .map((statement) => statement.trim());
            index += statements.length;
            if (output.length && statements.length) {
                const suffix = statements.slice(1).reduce((joined, statement, statementIndex) =>
                    joined + (suffixData.separators[statementIndex] ?? '; ') + statement,
                statements[0]);
                output[output.length - 1] += suffixData.whitespace + suffix;
            }
            continue;
        }
        output.push(line);
    }
    return output.join('\n');
};

/** Lowers the common brace-based Zinc subset into JASS before AST construction. */
export const lowerZincBlocks = (source: string): ZincLoweringResult => {
    const rawLines = preserveZincBlockComments(source).split(/\r?\n/u);
    const lines: string[] = [];
    for (let index = 0; index < rawLines.length; index += 1) {
        let line = rawLines[index];
        const trimmed = line.trim();
        const controlTokens = scanSource(trimmed);
        let shortControl = controlTokens[0]?.text === 'if' || controlTokens[0]?.text === 'elseif';
        let depth = 0;
        let closingParen = -1;
        for (const token of controlTokens) {
            if (token.text === '(') depth++;
            if (token.text === ')') {
                depth--;
                if (depth === 0) closingParen = token.end;
            }
        }
        shortControl = shortControl && closingParen >= 0 && !trimmed.slice(closingParen).trim();
        if (shortControl) {
            const next = rawLines[index + 1];
            if (next && next.trim() && !next.trim().startsWith('{')) {
                line = `${line} ${next.trim()}`;
                index += 1;
            }
        }
        if (lines.at(-1)?.trim().endsWith('&&') || lines.at(-1)?.trim().endsWith('||')) {
            lines[lines.length - 1] += ` ${line.trim()}`;
        } else {
            lines.push(line);
        }
    }
    const output: string[] = [];
    const stack: Block[] = [];
    const libraryHeaders = new Map<number, number>();
    const loopSteps = new Map<number, string>();
    const diagnostics: string[] = [];
    let inZinc = false;
    let changed = false;
    let indent = 0;
    let pendingIfElse = false;
    let closeInlineIfAfterWhile = false;
    let pendingDeclarationType: string | undefined;
    const emit = (line: string, level = indent) => output.push(`${' '.repeat(4 * Math.max(level, 0))}${line}`);

    for (let lineNumber = 0; lineNumber < lines.length; lineNumber++) {
        const raw = lines[lineNumber];
        let codeLine = raw;
        const trimmed = codeLine.trim();
        if (trimmed === '//! zinc' || trimmed === '--! zinc') {
            inZinc = true;
            changed = true;
            continue;
        }
        if (inZinc && (trimmed === '//! endzinc' || trimmed === '--! endzinc')) {
            while (stack.length) {
                const block = stack.pop();
                indent--;
                emit(block === 'function' ? 'endfunction' : block === 'method' ? 'endmethod' : block === 'anonymous' ? 'end' : block === 'library' ? 'endlibrary' : block === 'scope' ? 'endscope' : block === 'struct' ? 'endstruct' : block === 'module' ? 'endmodule' : block === 'while' ? 'endloop' : 'endif', indent);
            }
            inZinc = false;
            continue;
        }
        if (!inZinc) {
            output.push(raw);
            continue;
        }
        if (!trimmed) {
            output.push('');
            continue;
        }
        if (/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(trimmed)) {
            pendingDeclarationType = trimmed;
            continue;
        }
        if (pendingDeclarationType && !trimmed.startsWith('//')) {
            codeLine = `${pendingDeclarationType} ${trimmed}`;
            if (trimmed.endsWith(';')) pendingDeclarationType = undefined;
        }
        // Preserve Zinc block context while lowering short forms into JASS.
        const lineFragments = fragments(codeLine);
        for (let fragmentIndex = 0; fragmentIndex < lineFragments.length; fragmentIndex += 1) {
            const fragment = lineFragments[fragmentIndex];
            const code = fragment.trim();
            if (!code) continue;
            if (code === ';') continue;
            if (pendingIfElse && !/^else\b/u.test(code)) {
                emit('endif', indent);
                pendingIfElse = false;
            }
            if (code === '}') {
                const step = loopSteps.get(stack.length);
                if (step) {
                    emit(step);
                    loopSteps.delete(stack.length);
                }
                const block = stack.pop();
                indent--;
                if (!block) {
                    diagnostics.push(`Unexpected Zinc closing brace at line ${lineNumber + 1}`);
                    continue;
                }
                const next = lineFragments[fragmentIndex + 1]?.trim() ?? '';
                if (block === 'anonymous') {
                    const suffix = next.startsWith(')') ? (next.endsWith(';') ? next.slice(0, -1) : next) : '';
                    emit(`end${suffix}`, indent);
                    if (suffix) fragmentIndex++;
                } else if (block === 'if' && /^else\b/u.test(next)) {
                    pendingIfElse = true;
                } else {
                    emit(block === 'function' ? 'endfunction' : block === 'method' ? 'endmethod' : block === 'library' ? 'endlibrary' : block === 'scope' ? 'endscope' : block === 'struct' ? 'endstruct' : block === 'module' ? 'endmodule' : block === 'while' ? 'endloop' : 'endif', indent);
                    if (block === 'while' && closeInlineIfAfterWhile && stack.at(-1) === 'inline-if') {
                        stack.pop();
                        indent--;
                        emit('endif', indent);
                        closeInlineIfAfterWhile = false;
                    }
                }
                continue;
            }
            if (code === '{') {
                const previous = output.at(-1)?.trim() ?? '';
                if (previous === 'else') stack.push('if');
                continue;
            }
            if (code === 'else') {
                emit('else');
                indent++;
                pendingIfElse = false;
                continue;
            }
            const header = code.endsWith('{') ? code.slice(0, -1).trim() : code;
            if (isAnonymousFunctionHeader(header) && lineFragments[fragmentIndex + 1]?.trim() === '{') {
                emit(lowerStatement(header));
                stack.push('anonymous');
                indent++;
                fragmentIndex++;
                continue;
            }
            const words = scanSource(header).filter((token) => token.kind === 'word').map((token) => token.text);
            const kind = words.includes('function') ? 'function' : words.includes('method') ? 'method' : undefined;
            if (kind) {
                const lowered = lowerFunctionHeader(header, kind);
                if (!lowered) {
                    diagnostics.push(`Unsupported Zinc function header at line ${lineNumber + 1}`);
                    emit(header);
                    continue;
                }
                const isLibraryInitializer = kind === 'function' && stack.at(-1) === 'library' &&
                    /^(?:private )?function onInit takes nothing returns nothing$/u.test(lowered);
                if (isLibraryInitializer) {
                    const index = libraryHeaders.get(indent - 1);
                    if (index !== undefined) {
                        const library = scanSource(output[index]);
                        const name = library[library.findIndex((token) => token.text === 'library') + 1];
                        output[index] = output[index].slice(0, name.end) + ' initializer onInit' + output[index].slice(name.end);
                    }
                }
                emit(isLibraryInitializer ? 'private function onInit takes nothing returns nothing' : lowered);
                stack.push(kind);
                indent++;
                continue;
            }
            const hasOpeningBrace = lineFragments.some((item) => item.trim() === '{');
            const blockWord = words.find((word) => ['library', 'scope', 'struct', 'module'].includes(word));
            if (blockWord && (blockWord !== 'module' || hasOpeningBrace)) {
                const block = blockWord as Block;
                if (block === 'library') libraryHeaders.set(indent, output.length);
                const classTokens = scanSource(header);
                const nameIndex = classTokens.findIndex((token) => token.text === block) + 1;
                let declaration = isArrayDeclarator(classTokens, nameIndex)
                    ? header.slice(0, classTokens[nameIndex].end) + header.slice(classTokens[nameIndex + 2].end)
                    : header;
                const constant = classTokens.find((token, index) => index < nameIndex && token.text === 'constant');
                if (constant) declaration = declaration.slice(0, constant.start) + declaration.slice(constant.end).trimStart();
                emit(declaration);
                stack.push(block);
                indent++;
                continue;
            }
            if (words[0] === 'module' && !hasOpeningBrace) {
                emit(`implement ${words[1] ?? 'Anonymous'}`);
                continue;
            }
            if (words[0] === 'else' && !/^else\s+while\b/u.test(header)) {
                emit('else');
                const inlineBody = header.slice('else'.length).trim();
                if (inlineBody) emit(lowerStatement(inlineBody), indent + 1);
                emit('endif');
                pendingIfElse = false;
                continue;
            }
            if (words[0] === 'for') {
                const open = header.indexOf('(');
                const close = conditionClose(header, open);
                const clauses = open >= 0 && close > open ? header.slice(open + 1, close).split(';').map((part) => part.trim()) : [];
                const inlineBody = close > 0 ? header.slice(close + 1).trim() : '';
                if (clauses.length !== 3) {
                    diagnostics.push(`Unsupported Zinc for loop at line ${lineNumber + 1}`);
                    emit(lowerExpression(header));
                    continue;
                }
                const initializer = scanSource(clauses[0]);
                const type = initializer[0];
                emit(type && primitiveTypes.has(type.text) && initializer[1]?.kind === 'word'
                    ? `local ${convertType(type.text)} ${lowerExpression(clauses[0].slice(type.end)).trim()}`
                    : lowerStatement(clauses[0]));
                emit('loop');
                emit(`exitwhen not (${lowerExpression(clauses[1])})`, indent + 1);
                indent++;
                stack.push('while');
                if (inlineBody) {
                    emit(lowerStatement(inlineBody), indent);
                    emit(lowerStatement(clauses[2]), indent);
                    indent--;
                    stack.pop();
                    emit('endloop', indent);
                } else {
                    loopSteps.set(stack.length, lowerStatement(clauses[2]));
                }
                continue;
            }
            const nestedWhile = (prefix: string, sourceHeader: string) => {
                const whileOffset = sourceHeader.indexOf('while', prefix.length);
                const open = sourceHeader.indexOf('(', whileOffset);
                const close = conditionClose(sourceHeader, open);
                if (whileOffset < 0 || open < 0 || close < 0) return false;
                const condition = lowerExpression(sourceHeader.slice(open + 1, close));
                emit(prefix === 'else' ? 'else' : `if ${lowerExpression(sourceHeader.slice(prefix.length, sourceHeader.indexOf('while', prefix.length))).trim()} then`, prefix === 'else' ? Math.max(indent - 1, 0) : indent);
                if (prefix !== 'else') {
                    stack.push('inline-if');
                    indent++;
                }
                emit('loop');
                emit(`exitwhen not (${condition})`, indent + 1);
                stack.push('while');
                indent++;
                if (prefix === 'else') closeInlineIfAfterWhile = true;
                return true;
            };
            if (words[0] === 'if' || words[0] === 'while' || (words[0] === 'static' && words[1] === 'if')) {
                const control = words[0] === 'static' ? 'if' : words[0];
                const open = header.indexOf('(');
                const close = conditionClose(header, open);
                const condition = open >= 0 && close > open ? lowerExpression(header.slice(open + 1, close)) : 'true';
                const inlineBody = close > 0 ? header.slice(close + 1).trim() : '';
                if (control === 'if' && /^while\b/u.test(inlineBody)) {
                    nestedWhile('if', header);
                    continue;
                }
                if (control === 'while') {
                    emit('loop');
                    emit(`exitwhen not (${condition})`);
                    stack.push('while');
                } else {
                    const libraryStatic = words[0] === 'static' && scanSource(condition)
                        .some(({ kind, text }) => kind === 'word' && text.startsWith('LIBRARY_'));
                    emit(`${libraryStatic ? 'static ' : ''}if ${condition} then`);
                    stack.push('if');
                }
                indent++;
                if (inlineBody) {
                    emit(lowerStatement(inlineBody), indent);
                    indent--;
                    stack.pop();
                    if (control === 'if') pendingIfElse = true;
                    else emit('endloop', indent);
                }
                continue;
            }
            if (words[0] === 'else' && /^else\s+while\b/u.test(header)) {
                nestedWhile('else', header);
                continue;
            }
            if (stack.at(-1) === 'library') {
                const tokens = scanSource(header).filter((token) => token.kind !== 'comment');
                const modifiers = tokens.findIndex((token) => !['private', 'public', 'constant'].includes(token.text));
                const type = tokens[modifiers];
                const name = tokens[modifiers + 1];
                if (modifiers >= 0 && type?.kind === 'word' && name?.kind === 'word') {
                    const flags = tokens.slice(0, modifiers).map((token) => token.text);
                    const visibility = flags.includes('public') ? 'public' : 'private';
                    const constant = flags.includes('constant') ? ' constant' : '';
                    const commentStart = scanSource(header).find((token) => token.kind === 'comment')?.start ?? header.length;
                    const declarators = splitTopLevel(header.slice(type.end, commentStart));
                    const parsedDeclarators = declarators.map((declarator) => {
                        const declarationTokens = scanSource(declarator).filter((token) => token.kind !== 'comment');
                        const variable = declarationTokens[0];
                        const assignment = declarationTokens.find((token) => token.text === '=');
                        return {
                            declarator,
                            variable,
                            assignment,
                            isArray: isArrayDeclarator(declarationTokens, 0),
                        };
                    });
                    emit('globals');
                    const canGroup = parsedDeclarators.length > 1 && parsedDeclarators.every(({ variable, assignment, isArray }) =>
                        variable?.kind === 'word' && assignment && !isArray);
                    if (canGroup) {
                        emit(`${visibility}${constant} ${convertType(type.text)} ${parsedDeclarators.map(({ declarator }) => lowerExpression(declarator)).join(', ')}`);
                    } else for (const declaration of declarators) {
                        const declarationTokens = scanSource(declaration);
                        const declarator = isArrayDeclarator(declarationTokens, 0)
                            ? `array ${declarationTokens[0].text}${declaration.slice(declarationTokens[2].end)}`
                            : declaration;
                        emit(`${visibility}${constant} ${convertType(type.text)} ${lowerExpression(declarator)}`);
                    }
                    emit('endglobals');
                    continue;
                }
            }
            const declarationTokens = scanSource(header);
            const typeIndex = declarationTokens[0]?.text === 'constant' ? 1 : 0;
            const type = declarationTokens[typeIndex];
            const isArray = type && primitiveTypes.has(type.text) && isArrayDeclarator(declarationTokens, typeIndex + 1);
            const declaration = isArray
                ? `${type.text} array ${declarationTokens[typeIndex + 1].text}${header.slice(declarationTokens[typeIndex + 3].end)}`
                : header.slice(declarationTokens[typeIndex]?.start ?? 0);
            let statement = lowerExpression(declaration);
            const statementTokens = scanSource(statement).filter((token) => token.kind !== 'comment');
            const statementWords = statementTokens.filter((token) => token.kind === 'word').map((token) => token.text);
            const inCallable = stack.includes('function') || stack.includes('method') || stack.includes('anonymous');
            const isTypedLocalDeclaration = inCallable &&
                statementTokens[0]?.kind === 'word' && statementTokens[1]?.kind === 'word' &&
                !['return', 'call', 'set', 'if', 'else', 'for', 'while', 'local', 'implement'].includes(statementWords[0]);
            const zincLocalColumns = isTypedLocalDeclaration && !statement.startsWith('local ')
                ? {
                    name: statementTokens[1].start,
                    assignment: statementTokens.find((token) => token.text === '=')?.start ?? null,
                }
                : undefined;
            const declarationType = ['int', 'bool', 'real', 'integer', 'boolean'].includes(statementWords[0] ?? '')
                ? statementWords[0]
                : undefined;
            if (declarationType && splitTopLevel(statement.slice(declarationType.length).trim()).length > 1) {
                for (const declaration of splitTopLevel(statement.slice(declarationType.length).trim())) {
                    emit(`${inCallable ? 'local ' : ''}${convertType(declarationType)} ${declaration}`);
                }
                continue;
            }
            if (statementTokens.some((token) => token.kind === 'operator' && token.text === '=') && !isTypedLocalDeclaration && !['local', 'set', 'return', 'call', 'if', 'while', 'for', 'constant', 'integer', 'boolean', 'real', 'int', 'bool'].includes(statementWords[0] ?? '') && inCallable) {
                statement = `set ${statement}`;
            }
            if (isTypedLocalDeclaration && !statement.startsWith('local ')) {
                statement = `local ${convertType(statementWords[0])} ${statement.slice(statementWords[0].length).trim()}`;
            }
            if (inCallable && statementWords[0] !== 'return' && startsWithCall(statementTokens)) {
                statement = `call ${statement}`;
            }
            if (statement.endsWith(';')) statement = statement.slice(0, -1).trimEnd();
            if (zincLocalColumns) {
                statement += ` //__VJASS2LUA_ZINC_LOCAL_COLUMNS_${encodeURIComponent(JSON.stringify(zincLocalColumns))}__`;
            }
            emit(statement);
        }
    }
    if (inZinc) diagnostics.push('Unclosed Zinc block');
    return {
        code: output.join('\n'),
        diagnostics,
        changed,
    };
};
