import { convertJASSTypeToLua } from '../parseHelpers.ts';
import { scanSource } from './sourceScanner.ts';
import type { ContainerKind, ContainerNode, ProgramNode } from './ast.ts';
import { compileJassLines } from './lineCompiler.ts';

export interface AstCompilerOptions {
    spacing?: number;
    useAlias?: boolean;
}

export interface AstCompilerResult {
    code: string;
    diagnostics: string[];
}

type CompileContext = {
    indent: number;
    scopePrefix?: string;
    className?: string;
    classKind?: 'struct' | 'module';
    receiver?: string;
    staticMethods?: Set<string>;
    fields?: Map<string, string>;
};

const unsupportedKinds = new Set<ContainerKind>([
    'zinc', 'novjass',
]);

const words = (source: string) => scanSource(source)
    .filter((token) => token.kind === 'word' || token.kind === 'other')
    .map((token) => token.text);

const indentCode = (code: string, level: number, spacing: string) =>
    code.split('\n').map((line) => line.trim() ? spacing.repeat(level) + line : line).join('\n');

const trimTrailingBlankLines = (code: string) => code.replace(/\n+$/u, '');

const replaceWord = (source: string, from: string, to: string) => {
    const replacements = scanSource(source)
        .filter((token) => token.kind === 'word' && token.text === from)
        .map((token) => [token.start, token.end, to] as const);
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

const replaceImplicitMemberReferences = (source: string, fields: Set<string>, shadowed: Set<string>) => {
    if (!fields.size) return source;
    const tokens = scanSource(source).filter((token) => token.kind !== 'comment');
    const replacements: Array<[number, number, string]> = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token.kind !== 'word' || !fields.has(token.text) || shadowed.has(token.text)) continue;
        const previous = tokens[i - 1];
        if (previous?.text === '.' || previous?.text === ':') continue;
        replacements.push([token.start, token.end, `self.${token.text}`]);
    }
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

const findFunctionHeader = (header: string) => {
    const tokens = words(header);
    const functionIndex = tokens.indexOf('function');
    const methodIndex = tokens.indexOf('method');
    const keywordIndex = functionIndex >= 0 ? functionIndex : methodIndex;
    const name = keywordIndex >= 0 ? tokens[keywordIndex + 1] : undefined;
    const takesIndex = tokens.indexOf('takes');
    const returnsIndex = tokens.indexOf('returns');
    if (!name || takesIndex < 0 || returnsIndex < 0) return undefined;
    return {
        name,
        parameters: tokens.slice(takesIndex + 1, returnsIndex),
        returnType: tokens[returnsIndex + 1] ?? 'nothing',
        isPrivate: tokens.slice(0, keywordIndex).includes('private'),
        isPublic: tokens.slice(0, keywordIndex).includes('public'),
    };
};

const parseLibraryHeader = (header: string) => {
    const tokens = words(header);
    const libraryIndex = tokens.indexOf('library');
    const name = tokens[libraryIndex + 1] ?? 'Anonymous';
    const initializerIndex = tokens.indexOf('initializer');
    const requiresIndex = tokens.findIndex((token, index) =>
        index > libraryIndex && ['requires', 'needs', 'uses'].includes(token));
    const initializer = initializerIndex >= 0 ? tokens[initializerIndex + 1] : undefined;
    const requirements: Array<{ name: string; optional: boolean }> = [];
    if (requiresIndex >= 0) {
        const requirementTokens = tokens.slice(requiresIndex + 1).filter((token) => token !== ',');
        for (let i = 0; i < requirementTokens.length; i++) {
            const optional = requirementTokens[i] === 'optional';
            const name = optional ? requirementTokens[++i] : requirementTokens[i];
            if (name) requirements.push({ name, optional });
        }
    }
    return { name, initializer, requirements };
};

const parseParameters = (tokens: string[]) => {
    const result: Array<{ name: string; type: string }> = [];
    for (let i = 0; i < tokens.length;) {
        if (tokens[i] === ',') {
            i++;
            continue;
        }
        const type = tokens[i];
        const isArray = tokens[i + 1] === 'array';
        const name = tokens[i + (isArray ? 2 : 1)];
        if (!type || !name || type === 'nothing') break;
        result.push({
            name,
            type: `${convertJASSTypeToLua(type)}${isArray ? '[]' : ''}`,
        });
        i += isArray ? 3 : 2;
    }
    return result;
};

const controlWords = new Set([
    'call', 'debug', 'else', 'elseif', 'end', 'endif', 'endloop', 'exitwhen',
    'if', 'local', 'loop', 'return', 'set', 'then', 'while',
]);

const fieldDeclaration = (line: string) => {
    const tokens = scanSource(line).filter((token) => token.kind !== 'comment');
    const tokenWords = tokens.filter((token) => token.kind === 'word').map((token) => token.text);
    if (tokens.length < 2 || controlWords.has(tokenWords[0] ?? '') || tokenWords.includes('function') || tokenWords.includes('method')) {
        return undefined;
    }
    let index = 0;
    while (['constant', 'private', 'public', 'readonly', 'static', 'stub'].includes(tokenWords[index] ?? '')) index++;
    const type = tokenWords[index];
    const isArray = tokenWords[index + 1] === 'array';
    const name = tokenWords[index + (isArray ? 2 : 1)];
    if (!type || !name || !/^[A-Za-z_$][\w$]*$/u.test(name)) return undefined;
    const equals = line.indexOf('=');
    return {
        name,
        type: `${convertJASSTypeToLua(type)}${isArray ? '[]' : ''}`,
        value: equals >= 0 ? line.slice(equals + 1).trim() : 'nil',
    };
};

const renderClassRaw = (source: string, context: CompileContext, options: AstCompilerOptions) => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    return source.split(/\r?\n/u).map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        if (/^implement(?:\s+optional)?\s+/u.test(trimmed)) {
            const name = trimmed.split(/\s+/u).at(-1);
            return name ? `${spacing.repeat(context.indent)}vJass.implement('${name}', SCOPE_PREFIX, ${context.receiver})` : '';
        }
        const field = fieldDeclaration(trimmed);
        if (field && context.receiver) {
            const value = replaceWord(field.value, 'thistype', context.receiver);
            const type = replaceWord(field.type, 'thistype', context.receiver);
            return `${spacing.repeat(context.indent)}${context.receiver}.${field.name} = ${value} ---@type ${type}`;
        }
        return indentCode(compileJassLines(trimmed, options), context.indent, spacing);
    }).join('\n');
};

const renderClass = (
    program: ProgramNode,
    node: ContainerNode,
    context: CompileContext,
    options: AstCompilerOptions,
) => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    const tokens = words(node.header);
    const classKind = tokens.includes('module') ? 'module' : 'struct';
    const classIndex = tokens.indexOf(classKind);
    const className = tokens[classIndex + 1] ?? 'Anonymous';
    const classScope = tokens.slice(0, classIndex).find((token) => token === 'public' || token === 'private') ?? '';
    const extendsIndex = tokens.indexOf('extends');
    const base = extendsIndex >= 0 ? tokens[extendsIndex + 1] : '';
    const fields = new Map<string, string>();
    const collectFields = (source: string) => {
        source.split(/\r?\n/u).forEach((line) => {
            const field = fieldDeclaration(line.trim());
            if (field) fields.set(field.name, field.type);
        });
    };
    let fieldCursor = node.bodyLocation.start;
    for (const child of node.children) {
        collectFields(program.source.slice(fieldCursor, child.location.start));
        fieldCursor = child.location.end;
    }
    collectFields(program.source.slice(fieldCursor, node.bodyLocation.end));
    const bodyContext: CompileContext = {
        ...context,
        indent: context.indent + 1,
        className,
        classKind,
        receiver: classKind === 'module' ? 'thistype' : className,
        staticMethods: new Set(node.children.flatMap((child) => {
            const tokens = words(child.header);
            const index = tokens.indexOf('method');
            return index >= 0 && tokens.slice(0, index).includes('static') ? [tokens[index + 1]] : [];
        })),
        fields,
    };
    const bodyParts: string[] = [];
    let cursor = node.bodyLocation.start;
    for (const child of node.children) {
        const before = program.source.slice(cursor, child.location.start);
        if (before.trim()) bodyParts.push(renderClassRaw(before, bodyContext, options));
        const rendered = renderNode(program, child, bodyContext, options);
        if (rendered) bodyParts.push(rendered);
        cursor = child.location.end;
    }
    const after = program.source.slice(cursor, node.bodyLocation.end);
    if (after.trim()) bodyParts.push(renderClassRaw(after, bodyContext, options));
    const body = bodyParts.filter(Boolean).join('\n');
    if (classKind === 'module') {
        return indentCode([
            `vJass.module('${className}', '${classScope}', SCOPE_PREFIX, function(private, thistype)`,
            body,
            'end)',
        ].join('\n'), context.indent, spacing);
    }
    const classDeclaration = `${className} = Struct(${base}) ---@class ${className}${base ? ` : ${base}` : ''}`;
    const publicExport = classScope === 'public'
        ? `${spacing.repeat(context.indent)}_G[SCOPE_PREFIX..'${className}'] = ${className}`
        : '';
    return [
        indentCode(classDeclaration, context.indent, spacing),
        publicExport,
        body,
    ].filter(Boolean).join('\n');
};

const renderInterface = (node: ContainerNode, context: CompileContext, options: AstCompilerOptions) => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    const headerWords = words(node.header);
    const functionInterface = headerWords.includes('function');
    const name = functionInterface
        ? headerWords[headerWords.indexOf('interface') + 1] ?? 'Anonymous'
        : headerWords.at(-1) ?? 'Anonymous';
    const body = node.body.trim();
    if (functionInterface) {
        return indentCode(`---@class ${name}:function --`, context.indent, spacing);
    }
    return indentCode([
        `local ${name} = vJass.interface(true) ---@class ${name}`,
        body ? `--[[${body}]]` : '',
    ].filter(Boolean).join('\n'), context.indent, spacing);
};

const renderFunction = (
    node: ContainerNode,
    context: CompileContext,
    options: AstCompilerOptions,
) => {
    const header = findFunctionHeader(node.header);
    if (!header) return undefined;
    const resolveType = (type: string) => context.receiver ? replaceWord(type, 'thistype', context.receiver) : type;
    const params = parseParameters(header.parameters).map(({ name, type }) => ({ name, type: resolveType(type) }));
    const returnType = resolveType(convertJASSTypeToLua(header.returnType));
    const headerWords = words(node.header);
    const isMethod = node.kind === 'method' || Boolean(context.classKind && headerWords.includes('method'));
    const methodIndex = headerWords.indexOf('method');
    const isStatic = methodIndex >= 0 && headerWords.slice(0, methodIndex).includes('static');
    const methodParams = isMethod && !isStatic
        ? [{ name: 'self', type: context.receiver ?? 'thistype' }, ...params]
        : params;
    const annotation = options.useAlias
        ? `---@type fun(${methodParams.map(({ name, type }) => `${name}: ${type}`).join(', ')})${header.returnType === 'nothing' ? '' : `:${returnType}`}`
        : [
            ...methodParams.map(({ name, type }) => `---@param ${name} ${type}`),
            ...(header.returnType === 'nothing' ? [] : [`---@return ${returnType}`]),
        ].join('\n');
    const functionKeyword = header.isPrivate && !isMethod ? 'local function' : 'function';
    const functionName = isMethod && context.className
        ? `${context.receiver}${isStatic ? '.' : ':'}${header.name}`
        : header.name;
    const rawBody = isMethod && !isStatic
        ? replaceImplicitMemberReferences(
            replaceWord(node.body, 'this', 'self'),
            new Set(context.fields?.keys() ?? []),
            new Set([
                ...params.map(({ name }) => name),
                ...node.body.split(/\r?\n/u).flatMap((line) => {
                    const tokens = scanSource(line).filter((token) => token.kind === 'word').map((token) => token.text);
                    return tokens[0] === 'local' && tokens[2] ? [tokens[2]] : [];
                }),
            ]),
        )
        : node.body;
    const integerFields = [...(context.fields ?? new Map())]
        .filter(([, type]) => type === 'integer')
        .map(([name]) => `self.${name}`);
    const stringFields = [...(context.fields ?? new Map())]
        .filter(([, type]) => type === 'string')
        .map(([name]) => `self.${name}`);
    let resolvedBody = context.receiver ? replaceWord(rawBody, 'thistype', context.receiver) : rawBody;
    if (context.receiver && context.staticMethods?.size) {
        const tokens = scanSource(resolvedBody);
        for (let i = tokens.length - 2; i >= 0; i--) {
            const token = tokens[i];
            if (token.kind === 'word' && context.staticMethods.has(token.text) && tokens[i + 1].text === '(' &&
                !['.', ':'].includes(tokens[i - 1]?.text)) {
                resolvedBody = resolvedBody.slice(0, token.start) + context.receiver + '.' + resolvedBody.slice(token.start);
            }
        }
    }
    const body = indentCode(compileJassLines(resolvedBody, {
        ...options,
        integerNames: integerFields,
        stringNames: stringFields,
    }), 1, ' '.repeat(options.spacing ?? 4));
    const code = [
        annotation,
        `${functionKeyword} ${functionName}(${params.map(({ name }) => name).join(', ')})`,
        body,
        'end',
        header.isPublic && context.scopePrefix ? `_G[${context.scopePrefix}..'${header.name}'] = ${header.name}` : '',
    ].filter(Boolean).join('\n');
    return indentCode(code, context.indent, ' '.repeat(options.spacing ?? 4));
};

const renderChildren = (
    program: ProgramNode,
    children: ContainerNode[],
    context: CompileContext,
    options: AstCompilerOptions,
    endPosition = program.source.length,
    startPosition = 0,
) => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    const output: string[] = [];
    let cursor = startPosition;
    for (const child of children) {
        const gap = program.source.slice(cursor, child.location.start);
        if (gap.trim()) output.push(indentCode(compileJassLines(gap, options), context.indent, spacing));
        const rendered = renderNode(program, child, context, options);
        if (rendered) output.push(rendered);
        cursor = child.location.end;
    }
    const tail = program.source.slice(cursor, endPosition);
    if (tail.trim()) output.push(indentCode(compileJassLines(tail, options), context.indent, spacing));
    return trimTrailingBlankLines(output.filter(Boolean).join('\n'));
};

const renderNode = (
    program: ProgramNode,
    node: ContainerNode,
    context: CompileContext,
    options: AstCompilerOptions,
): string | undefined => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    if (node.kind === 'function' || node.kind === 'method') {
        return renderFunction(node, context, options);
    }
    if (node.kind === 'globals') {
        const code = compileJassLines(`globals\n${node.body}\nendglobals`, { ...options, scopePrefix: context.scopePrefix });
        return indentCode(code, context.indent, spacing);
    }
    if (node.kind === 'library' || node.kind === 'scope') {
        const metadata = node.kind === 'library'
            ? parseLibraryHeader(node.header)
            : { name: words(node.header).at(-1) ?? 'Scope', initializer: undefined, requirements: [] };
        const prefix = node.kind === 'library' ? `'${metadata.name}_'` : `'${metadata.name}_'`;
        const requirements = metadata.requirements.map((requirement) =>
            `${spacing}Require${requirement.optional ? '.optional' : ''} '${requirement.name}'`,
        );
        const headerLines = [
            `OnInit(${node.kind === 'library' ? `'${metadata.name}', ` : ''}function()`,
            ...requirements,
            `${spacing}LIBRARY_${metadata.name} = true`,
            `${spacing}local SCOPE_PREFIX = ${prefix} ---@type string`,
        ];
        const body = renderChildren(program, node.children, { indent: context.indent + 1, scopePrefix: 'SCOPE_PREFIX' }, options, node.bodyLocation.end, node.bodyLocation.start);
        const initializer = metadata.initializer
            ? `Require('Init vJass ${node.kind === 'library' ? 'Libraries' : 'Scopes'}'); ${metadata.initializer}()`
            : '';
        return [
            indentCode(headerLines.join('\n'), context.indent, spacing),
            body,
            indentCode(initializer, context.indent + 1, spacing),
            indentCode('end)', context.indent, spacing),
        ].filter((line) => line.trim()).join('\n');
    }
    if (node.kind === 'struct' || node.kind === 'module') {
        return renderClass(program, node, context, options);
    }
    if (node.kind === 'interface') {
        return renderInterface(node, context, options);
    }
    return undefined;
};

export const canCompileAst = (program: ProgramNode) => {
    const visit = (node: ContainerNode): boolean => {
        if (unsupportedKinds.has(node.kind)) return false;
        if ((node.kind === 'struct' || node.kind === 'module') && scanSource(node.body).some((token) => token.kind === 'word' && token.text === 'operator')) {
            return false;
        }
        return node.children.every(visit);
    };
    return program.children.every(visit);
};

export const compileAstProgram = (
    program: ProgramNode,
    options: AstCompilerOptions = {},
): AstCompilerResult => ({
    code: renderChildren(program, program.children, { indent: 0 }, options),
    diagnostics: program.diagnostics,
});
