import { scanSource } from './sourceScanner.ts';

export interface ZincLoweringResult {
    code: string;
    diagnostics: string[];
    changed: boolean;
    astEligible: boolean;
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
        if (token.kind === 'operator' && token.text === '&&') replacements.push([token.start, token.end, 'and']);
        if (token.kind === 'operator' && token.text === '||') replacements.push([token.start, token.end, 'or']);
        if (token.kind === 'operator' && token.text === '!') replacements.push([token.start, token.end, 'not ']);
        if (token.kind === 'word' && token.text === 'null') replacements.push([token.start, token.end, 'null']);
    }
    let result = replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
    // Zinc's `index:key` notation means key[index]. This is applied only to
    // expressions inside a Zinc block, never to surrounding JASS text.
    const valueKey = /\b([A-Za-z_$][\w$]*)\s*:\s*([A-Za-z_$][\w$]*)/gu;
    result = result.replace(valueKey, '$2[$1]');
    result = result.replace(/\b([A-Za-z_$][\w$]*(?:\[[^\]]+\])?)\s*([+\-*/])=/gu, '$1 = $1 $2');
    return result;
};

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
    const statementWords = scanSource(statement).filter((token) => token.kind === 'word').map((token) => token.text);
    if (statement.includes('=') && !['local', 'set', 'return', 'call', 'if', 'while', 'for', 'constant', 'integer', 'boolean', 'real', 'int', 'bool'].includes(statementWords[0] ?? '')) {
        return `set ${statement}`;
    }
    if (/^[A-Za-z_$][\w$]*\s*\(/u.test(statement) && statementWords[0] !== 'return') return `call ${statement}`;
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

/** Lowers the common brace-based Zinc subset into JASS before AST construction. */
export const lowerZincBlocks = (source: string): ZincLoweringResult => {
    const rawLines = source.split(/\r?\n/u);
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
    const astEligible = true;
    let indent = 0;
    let pendingIfElse = false;
    let closeInlineIfAfterWhile = false;
    let inBlockComment = false;
    let pendingDeclarationType: string | undefined;
    const emit = (line: string, level = indent) => output.push(`${' '.repeat(4 * Math.max(level, 0))}${line}`);

    for (let lineNumber = 0; lineNumber < lines.length; lineNumber++) {
        const raw = lines[lineNumber];
        let codeLine = raw;
        if (inZinc) {
            if (inBlockComment) {
                const commentEnd = codeLine.indexOf('*/');
                if (commentEnd < 0) continue;
                codeLine = codeLine.slice(commentEnd + 2);
                inBlockComment = false;
            }
            const commentStart = codeLine.indexOf('/*');
            if (commentStart >= 0) {
                const commentEnd = codeLine.indexOf('*/', commentStart + 2);
                if (commentEnd >= 0) {
                    codeLine = `${codeLine.slice(0, commentStart)}${codeLine.slice(commentEnd + 2)}`;
                } else {
                    codeLine = codeLine.slice(0, commentStart);
                    inBlockComment = true;
                }
            }
        }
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
        if (!trimmed) continue;
        if (/^(?:(?:private|public)\s+)?constant\s+[\w$]+$/u.test(trimmed)) {
            pendingDeclarationType = trimmed;
            continue;
        }
        if (pendingDeclarationType) {
            codeLine = `${pendingDeclarationType} ${trimmed}`;
            if (trimmed.endsWith(';')) pendingDeclarationType = undefined;
        }
        // Zinc-specific syntax is lowered here before the JASS AST is built.
        // Keep the block AST-eligible; falling back to the legacy regex parser
        // loses the block context and cannot safely handle Zinc short forms.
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
                    const suffix = next.startsWith(')') ? next.replace(/;\s*$/u, '') : '';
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
                        output[index] = output[index].replace(/\blibrary\s+\w+/u, '$& initializer onInit');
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
                emit(header.replace(/\[\]/gu, '').replace(/\bconstant\s+/gu, ''));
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
                emit(lowerStatement(clauses[0]));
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
                    emit(`if ${condition} then`);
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
                    emit('globals');
                    for (const declaration of splitTopLevel(header.slice(type.end))) {
                        const array = /^([\w$]+)\s*\[\s*\]/u.exec(declaration);
                        const declarator = array ? `array ${array[1]}${declaration.slice(array[0].length)}` : declaration;
                        emit(`${visibility}${constant} ${convertType(type.text)} ${lowerExpression(declarator)}`);
                    }
                    emit('endglobals');
                    continue;
                }
            }
            let statement = lowerExpression(header);
            statement = statement.replace(/\bconstant\s+/gu, '').replace(/\b(static\s+)?if\b/gu, 'if');
            statement = statement.replace(/\b(public\s+)?(struct|module)(\s+[^\s{]+)\s*\[\]/gu, '$1$2$3');
            statement = statement.replace(/\b(real|integer|boolean|int|bool)\s+([A-Za-z_$][\w$]*)\[\]/gu, '$1 array $2');
            const statementWords = scanSource(statement).filter((token) => token.kind === 'word').map((token) => token.text);
            const inCallable = stack.includes('function') || stack.includes('method') || stack.includes('anonymous');
            const declarationType = ['int', 'bool', 'real', 'integer', 'boolean'].includes(statementWords[0] ?? '')
                ? statementWords[0]
                : undefined;
            if (declarationType && splitTopLevel(statement.slice(declarationType.length).trim()).length > 1) {
                for (const declaration of splitTopLevel(statement.slice(declarationType.length).trim())) {
                    emit(`${inCallable ? 'local ' : ''}${convertType(declarationType)} ${declaration}`);
                }
                continue;
            }
            if (statement.includes('=') && !['local', 'set', 'return', 'call', 'if', 'while', 'for', 'constant', 'integer', 'boolean', 'real', 'int', 'bool'].includes(statementWords[0] ?? '') && inCallable) {
                statement = `set ${statement}`;
            }
            if (inCallable && ['int', 'bool', 'real'].includes(statementWords[0] ?? '')) {
                statement = `local ${convertType(statementWords[0])} ${statement.slice(statementWords[0].length).trim()}`;
            }
            if (inCallable && ['integer', 'boolean', 'real'].includes(statementWords[0] ?? '') && !statement.startsWith('local ')) {
                statement = `local ${statement}`;
            }
            if (inCallable && /^[A-Za-z_$][\w$]*\s*\(/u.test(statement) && statementWords[0] !== 'return' && !statement.startsWith('call ')) {
                statement = `call ${statement}`;
            }
            if (statement.endsWith(';')) statement = statement.slice(0, -1).trimEnd();
            emit(statement);
        }
    }
    if (inZinc) diagnostics.push('Unclosed Zinc block');
    return {
        code: output.join('\n'),
        diagnostics,
        changed,
        astEligible,
    };
};
