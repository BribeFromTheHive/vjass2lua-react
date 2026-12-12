import { convertJASSTypeToLua } from '../parseHelpers.ts';
import { scanSource } from './sourceScanner.ts';
import type { ContainerKind, ContainerNode, ProgramNode } from './ast.ts';
import { compileJassLines, expression, jassArrayInitializer } from './lineCompiler.ts';

export interface AstCompilerOptions {
    referencedLibraryFlags?: ReadonlySet<string>;
    spacing?: number;
    useAlias?: boolean;
    commentDebug?: boolean;
    deleteNatives?: boolean;
    avoidRepeatUntil?: boolean;
    exportPublicApis?: boolean;
    preserveAssignmentAlignment?: boolean;
}

export interface AstCompilerResult {
    code: string;
    diagnostics: string[];
}

type CompileContext = {
    indent: number;
    scopePrefix?: string;
    publicPrefix?: string;
    qualifiedPrefix?: string;
    moduleScope?: string;
    resolveModule?: (name: string, scope: string) => ModuleDefinition | undefined;
    expandingModules?: ReadonlySet<ContainerNode>;
    diagnostics?: string[];
    owner?: ProgramNode;
    classStart?: number;
    className?: string;
    classKind?: 'struct' | 'module';
    receiver?: string;
    instanceMethods?: Set<string>;
    staticMethods?: Set<string>;
    staticFields?: Set<string>;
    fields?: Map<string, string>;
    privateFields?: Map<string, string>;
    privateMethods?: Map<string, boolean>;
};

type ModuleDefinition = { program: ProgramNode; node: ContainerNode; scope: string };

const unsupportedKinds = new Set<ContainerKind>([
    'zinc', 'textmacro',
]);

const words = (source: string) => scanSource(source)
    .filter((token) => token.kind === 'word' || token.kind === 'other')
    .map((token) => token.text);

const indentCode = (code: string, level: number, spacing: string) =>
    code.split('\n').map((line) => line.trim() ? spacing.repeat(level) + line : line).join('\n');

const replaceWord = (source: string, from: string, to: string) => {
    const replacements = scanSource(source)
        .filter((token) => token.kind === 'word' && token.text === from)
        .map((token) => [token.start, token.end, to] as const);
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

const expressionPrefixes = new Set(['and', 'or', 'not', 'if', 'elseif', 'exitwhen', 'return', 'set', 'call']);

const qualifyMemberReferences = (source: string, context: CompileContext, hasSelf: boolean, shadowed: Set<string>) => {
    if (!context.receiver) return source;
    const tokens = scanSource(source).filter((token) => token.kind !== 'comment');
    const replacements: Array<[number, number, string]> = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        if (token.kind !== 'word') continue;
        const previous = tokens[i - 1];
        const isCall = tokens[i + 1]?.text === '(';
        if (previous?.text === '.' || previous?.text === ':') {
            const receiver = tokens[i - 2];
            const hasReceiver = receiver && (receiver.kind === 'word' && !expressionPrefixes.has(receiver.text) ||
                receiver.text === ')' || receiver.text === ']');
            if (!hasReceiver && previous.text === '.') {
                const isStatic = context.staticFields?.has(token.text) || (isCall && context.staticMethods?.has(token.text));
                const target = isStatic || !hasSelf ? context.receiver : 'self';
                const separator = target === 'self' && isCall ? ':' : '.';
                replacements.push([previous.start, previous.end, `${target}${separator}`]);
            } else if (previous.text === '.' && receiver?.text === 'self' && hasSelf &&
                isCall && context.instanceMethods?.has(token.text) && tokens[i - 3]?.text !== '.') {
                replacements.push([previous.start, previous.end, ':']);
            }
            continue;
        }
        if (shadowed.has(token.text)) continue;
        if (context.staticFields?.has(token.text) || (isCall && context.staticMethods?.has(token.text))) {
            replacements.push([token.start, token.start, `${context.receiver}.`]);
        } else if (hasSelf && isCall && context.instanceMethods?.has(token.text)) {
            replacements.push([token.start, token.start, 'self:']);
        } else if (hasSelf && context.fields?.has(token.text)) {
            replacements.push([token.start, token.start, 'self.']);
        }
    }
    return replacements.reduceRight(
        (result, [start, end, replacement]) => result.slice(0, start) + replacement + result.slice(end),
        source,
    );
};

const findFunctionHeader = (header: string) => {
    const tokens = scanSource(header).filter((token) => token.kind !== 'comment').map((token) => token.text);
    const functionIndex = tokens.indexOf('function');
    const methodIndex = tokens.indexOf('method');
    const keywordIndex = functionIndex >= 0 ? functionIndex : methodIndex;
    const name = keywordIndex >= 0 ? tokens[keywordIndex + 1] : undefined;
    const takesIndex = tokens.indexOf('takes');
    const returnsIndex = tokens.indexOf('returns');
    if (!name || takesIndex < 0 || returnsIndex < 0) return undefined;
    return {
        name: name === 'operator' ? tokens.slice(keywordIndex + 2, takesIndex).join('') : name,
        isOperator: name === 'operator',
        parameters: tokens.slice(takesIndex + 1, returnsIndex),
        returnType: tokens[returnsIndex + 1] ?? 'nothing',
        isPrivate: tokens.slice(0, keywordIndex).includes('private'),
        isPublic: tokens.slice(0, keywordIndex).includes('public'),
    };
};

const parseContainerHeader = (header: string) => {
    const tokens = words(header);
    const libraryIndex = tokens.findIndex((token) => token === 'library' || token === 'scope');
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
    if (!type || controlWords.has(type) || type === 'keyword') return undefined;
    const isArray = tokenWords[index + 1] === 'array';
    const name = tokenWords[index + (isArray ? 2 : 1)];
    if (!type || !name || !/^[A-Za-z_$][\w$]*$/u.test(name)) return undefined;
    if (tokens[index + (isArray ? 2 : 1)]?.text !== name) return undefined;
    const equals = tokens.find((token) => token.kind === 'operator' && token.text === '=');
    return {
        name,
        isPrivate: tokenWords.slice(0, index).includes('private'),
        isStatic: tokenWords.slice(0, index).includes('static'),
        type: `${convertJASSTypeToLua(type)}${isArray ? '[]' : ''}`,
        value: equals ? expression(line.slice(equals.end, tokens.at(-1)?.end)) : isArray ? jassArrayInitializer(type) : '',
        hasInitializer: Boolean(equals) || isArray,
        assignmentColumn: equals?.start ?? 0,
    };
};

const renderClassRaw = (source: string, context: CompileContext, options: AstCompilerOptions) => {
    const spacing = ' '.repeat(options.spacing ?? 4);
    return source.split(/\r?\n/u).map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        const tokens = words(trimmed);
        if (tokens[0] === 'private' && tokens[1] === 'keyword' && tokens[2]) {
            return `${spacing.repeat(context.indent)}local ${tokens[2]}`;
        }
        if (tokens[1] === 'keyword' || tokens[0] === 'keyword') return '';
        if (tokens[0] === 'implement') {
            const name = tokens[tokens[1] === 'optional' ? 2 : 1];
            if (!name) return '';
            const definition = context.resolveModule?.(name, context.moduleScope ?? '');
            if (!definition) {
                return tokens[1] === 'optional' ? ''
                    : `${spacing.repeat(context.indent)}vJass.implement('${name}', ${context.scopePrefix ?? "''"}, ${context.receiver})`;
            }
            if (context.expandingModules?.has(definition.node)) {
                context.diagnostics?.push(`Circular module implementation involving ${name}`);
                return '';
            }
            const scope = `'${definition.scope ? definition.scope + '_' : ''}'`;
            const implementation = `${spacing.repeat(context.indent)}vJass.implement('${name}', ${scope}, ${context.receiver})`;
            if (!context.expandingModules && definition.program === context.owner && definition.scope === (context.moduleScope ?? '')
                && definition.node.location.end <= (context.classStart ?? 0)) return implementation;
            const declaration = renderClass(definition.program, definition.node, {
                ...context,
                moduleScope: definition.scope,
                scopePrefix: scope,
                expandingModules: new Set([...(context.expandingModules ?? []), definition.node]),
            }, options);
            return `${declaration}\n${implementation}`;
        }
        const field = fieldDeclaration(trimmed);
        if (field && context.receiver) {
            if (!field.hasInitializer) return `${spacing.repeat(context.indent)}---@field ${field.name} ${field.type}`;
            const value = replaceWord(field.value, 'thistype', context.receiver);
            const type = replaceWord(field.type, 'thistype', context.receiver);
            const target = context.privateFields?.has(field.name) ? `local ${field.name}` : `${context.receiver}.${field.name}`;
            const assignmentGap = options.preserveAssignmentAlignment
                ? ' '.repeat(Math.max(1, field.assignmentColumn - target.length)) : ' ';
            return `${spacing.repeat(context.indent)}${target}${assignmentGap}= ${value} ---@type ${type}`;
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
    const base = extendsIndex >= 0 && tokens[extendsIndex + 1] !== 'array' ? tokens[extendsIndex + 1] : '';
    const fields = new Map<string, string>();
    const staticFields = new Set<string>();
    const privateFields = new Map<string, string>();
    const collectFields = (source: string) => {
        source.split(/\r?\n/u).forEach((line) => {
            const field = fieldDeclaration(line.trim());
            if (field) {
                const members = classKind === 'module' && field.isPrivate ? privateFields : fields;
                members.set(field.name, field.type);
                if (field.isStatic && members === fields) staticFields.add(field.name);
            }
        });
    };
    let fieldCursor = node.bodyLocation.start;
    for (const child of node.children) {
        collectFields(program.source.slice(fieldCursor, child.location.start));
        fieldCursor = child.location.end;
    }
    collectFields(program.source.slice(fieldCursor, node.bodyLocation.end));
    const privateMethods = new Map<string, boolean>();
    const instanceMethods = new Set<string>();
    const staticMethods = new Set<string>();
    for (const child of node.children) {
        const tokens = words(child.header);
        const index = tokens.indexOf('method');
        if (index < 0) continue;
        const modifiers = tokens.slice(0, index);
        const isStatic = modifiers.includes('static');
        if (tokens[index + 1] === 'operator') {
            const operator = findFunctionHeader(child.header)?.name;
            if (operator && !operator.startsWith('[')) {
                const name = operator.endsWith('=') ? operator.slice(0, -1) : operator;
                fields.set(name, 'any');
                if (isStatic) staticFields.add(name);
            }
            continue;
        }
        if (classKind === 'module' && modifiers.includes('private')) privateMethods.set(tokens[index + 1], isStatic);
        else if (isStatic) staticMethods.add(tokens[index + 1]);
        else instanceMethods.add(tokens[index + 1]);
    }
    const bodyContext: CompileContext = {
        ...context,
        owner: program,
        classStart: node.location.start,
        indent: context.indent + 1,
        className,
        classKind,
        receiver: classKind === 'module' ? 'thistype' : className,
        instanceMethods,
        staticMethods,
        staticFields,
        fields,
        privateFields,
        privateMethods,
    };
    const bodyParts: string[] = [];
    let cursor = node.bodyLocation.start;
    for (const child of node.children) {
        const before = program.source.slice(cursor, child.location.start);
        if (before.trim()) {
            // The source gap includes its leading line break, while joining
            // bodyParts supplies that same boundary. Drop the duplicated
            // separator but keep any additional blank lines from the source.
            bodyParts.push(renderClassRaw(before, bodyContext, options)
                .replace(/^(?:\r?\n)/u, '')
                .replace(/(?:\r?\n)$/u, ''));
        }
        else if ((before.match(/\r?\n/gu)?.length ?? 0) > (cursor === node.bodyLocation.start ? 0 : 1)) bodyParts.push('');
        const rendered = renderNode(program, child, bodyContext, options);
        if (rendered) bodyParts.push(rendered);
        cursor = child.location.end;
    }
    const after = program.source.slice(cursor, node.bodyLocation.end);
    if (after.trim()) bodyParts.push(renderClassRaw(after, bodyContext, options));
    const body = bodyParts.join('\n');
    if (classKind === 'module') {
        const scopeName = context.moduleScope ?? '';
        return indentCode([
            `vJass.module('${className}', '${classScope}', ${context.scopePrefix ?? "''"}, function(private, thistype)`,
            ...scopeConstants(node.body, scopeName).map((line) => spacing + line),
            body,
            'end)',
        ].join('\n'), context.indent, spacing);
    }
    const classDeclaration = `${classScope === 'private' ? 'local ' : ''}${className} = Struct(${base}) ---@class ${className}${base ? ` : ${base}` : ''}`;
    const publicExport = classScope === 'public' && context.publicPrefix
        ? `${spacing.repeat(context.indent)}_G[SCOPE_PREFIX .. '${className}'] = ${className}`
        : '';
    return [
        indentCode(classDeclaration, context.indent, spacing),
        publicExport,
        body,
    ].filter(Boolean).join('\n');
};

const scopeConstants = (body: string, name: string, requirePrefix = false) => {
    const referenced = new Set(scanSource(body).filter((token) => token.kind === 'word').map((token) => token.text));
    return [['SCOPE_PREFIX', '_'], ['SCOPE_PRIVATE', '__']].flatMap(([constant, suffix]) =>
        referenced.has(constant) || (constant === 'SCOPE_PREFIX' && requirePrefix)
            ? [`local ${constant} = '${name ? name + suffix : ''}' ---@type string`] : []);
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
    const spacing = ' '.repeat(options.spacing ?? 4);
    const resolveType = (type: string) => context.receiver ? replaceWord(type, 'thistype', context.receiver) : type;
    const params = parseParameters(header.parameters).map(({ name, type }) => ({ name, type: resolveType(type) }));
    const returnType = resolveType(convertJASSTypeToLua(header.returnType));
    const headerWords = words(node.header);
    const isMethod = node.kind === 'method' || Boolean(context.classKind && headerWords.includes('method'));
    const methodIndex = headerWords.indexOf('method');
    const isStatic = methodIndex >= 0 && headerWords.slice(0, methodIndex).includes('static');
    const hasSelf = isMethod && (!isStatic || header.isOperator);
    const methodParams = hasSelf
        ? [{ name: 'self', type: context.receiver ?? 'thistype' }, ...params]
        : params;
    const annotation = options.useAlias
        ? `---@type fun(${methodParams.map(({ name, type }) => `${name}: ${type}`).join(', ')})${header.returnType === 'nothing' ? '' : `:${returnType}`}`
        : [
            ...methodParams.map(({ name, type }) => `---@param ${name} ${type}`),
            ...(header.returnType === 'nothing' ? [] : [`---@return ${returnType}`]),
        ].join('\n');
    const exportPublic = options.exportPublicApis !== false;
    const publicExportName = exportPublic && !isMethod && header.isPublic && context.publicPrefix
        ? `${context.publicPrefix}${header.name}`
        : undefined;
    const publicMethodExport = exportPublic && isMethod && header.isPublic && context.publicPrefix && context.className
        ? `${context.className}_${header.name}`
        : undefined;
    const privateModuleMethod = isMethod && context.privateMethods?.has(header.name);
    const functionKeyword = privateModuleMethod || (!isMethod && (header.isPrivate || (header.isPublic && context.publicPrefix)))
        ? 'local function' : 'function';
    const functionName = isMethod && context.className && !privateModuleMethod
        ? `${context.receiver}${isStatic ? '.' : ':'}${header.name}`
        : header.name;
    const shadowed = new Set([
        ...params.map(({ name }) => name),
        ...node.body.split(/\r?\n/u).flatMap((line) => {
            const tokens = scanSource(line).filter((token) => token.kind === 'word').map((token) => token.text);
            return tokens[0] === 'local' && tokens[2] ? [tokens[2]] : [];
        }),
    ]);
    const rawBody = qualifyMemberReferences(
        hasSelf ? replaceWord(node.body, 'this', 'self') : node.body,
        context,
        hasSelf,
        shadowed,
    );
    const integerFields = [...(context.fields ?? new Map())]
        .filter(([, type]) => type === 'integer')
        .map(([name]) => `${context.staticFields?.has(name) ? context.receiver : 'self'}.${name}`);
    const stringFields = [...(context.fields ?? new Map())]
        .filter(([, type]) => type === 'string')
        .map(([name]) => `${context.staticFields?.has(name) ? context.receiver : 'self'}.${name}`);
    let resolvedBody = context.receiver ? replaceWord(rawBody, 'thistype', context.receiver) : rawBody;
    if (context.privateFields?.size || context.privateMethods?.size) {
        const tokens = scanSource(resolvedBody);
        for (let i = tokens.length - 1; i >= 0; i--) {
            const token = tokens[i];
            if (token.kind !== 'word') continue;
            const separator = tokens[i - 1]?.text;
            const qualified = separator === '.' || separator === ':';
            const receiver = qualified ? tokens[i - 2] : undefined;
            if (qualified && receiver?.text !== 'self' && receiver?.text !== 'thistype') continue;
            if (!qualified && shadowed.has(token.text)) continue;
            const staticMethod = context.privateMethods?.get(token.text);
            if (staticMethod === false && tokens[i + 1]?.text === '(' && (receiver || !isStatic)) {
                const open = tokens[i + 1];
                const argument = tokens[i + 2]?.text === ')' ? 'self' : 'self, ';
                resolvedBody = resolvedBody.slice(0, open.end) + argument + resolvedBody.slice(open.end);
            }
            if (receiver && (context.privateFields?.has(token.text) || staticMethod !== undefined)) {
                resolvedBody = resolvedBody.slice(0, receiver.start) + resolvedBody.slice(token.start);
            }
        }
    }
    const body = indentCode(compileJassLines(resolvedBody, {
        ...options,
        integerNames: integerFields,
        stringNames: stringFields,
    }), 1, spacing);
    if (header.isOperator && context.receiver) {
        const setter = header.name.endsWith('=');
        const args = methodParams.map(({ name }) => name).join(', ');
        const indexOperator = header.name === '[]' || header.name === '[]=';
        const member = setter ? '_setindex' : '_getindex';
        const registration = setter ? '_operatorset' : '_operatorget';
        const declaration = indexOperator
            ? `rawset(${context.receiver}, '${member}', function(${args})`
            : `${context.receiver}:${registration}('${setter ? header.name.slice(0, -1) : header.name}', function(${args})`;
        return indentCode([annotation, declaration, body, 'end)'].filter(Boolean).join('\n'), context.indent, spacing);
    }
    const code = [
        annotation,
        `${functionKeyword} ${functionName}(${(privateModuleMethod ? methodParams : params).map(({ name }) => name).join(', ')})`,
        body,
        'end',
        privateModuleMethod && isStatic && header.name === 'onInit' ? 'private.onInit = onInit' : '',
        publicExportName ? `_G[SCOPE_PREFIX .. '${header.name}'] = ${header.name}` : '',
        publicMethodExport ? `_G[SCOPE_PREFIX .. '${publicMethodExport}'] = ${context.receiver}.${header.name}` : '',
    ].filter(Boolean).join('\n');
    return indentCode(code, context.indent, spacing);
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
    let hasPreviousChild = false;
    for (const child of children) {
        const gap = program.source.slice(cursor, child.location.start);
        if (gap.trim()) {
            const renderedGap = indentCode(compileJassLines(gap, options), context.indent, spacing)
                .replace(/^(?:\r?\n)/u, '')
                .replace(/(?:\r?\n)$/u, '');
            if (renderedGap) output.push(renderedGap);
        } else if (hasPreviousChild) {
            const blankLines = Math.max(0, (gap.match(/\r?\n/gu)?.length ?? 0) - 1);
            for (let blank = 0; blank < blankLines; blank += 1) output.push('');
        }
        const rendered = renderNode(program, child, context, options);
        if (rendered) {
            output.push(rendered);
            hasPreviousChild = true;
        }
        cursor = child.location.end;
    }
    const tail = program.source.slice(cursor, endPosition);
    if (tail.trim()) output.push(indentCode(compileJassLines(tail, options), context.indent, spacing));
    return output.join('\n').trimEnd();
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
        const code = compileJassLines(`globals\n${node.body}\nendglobals`, {
            ...options,
            globalIndentOffset: context.indent * (options.spacing ?? 4),
            publicPrefix: context.publicPrefix,
            publicPrefixExpression: context.publicPrefix ? "SCOPE_PREFIX .. '" : undefined,
        });
        return indentCode(code, context.indent, spacing);
    }
    if (node.kind === 'library' || node.kind === 'scope') {
        const metadata = parseContainerHeader(node.header);
        const qualifiedName = `${context.qualifiedPrefix ?? ''}${metadata.name}`;
        const qualifiedPrefix = `${qualifiedName}${words(node.header)[0] === 'public' ? '_' : '__'}`;
        const requirements = metadata.requirements.map((requirement) =>
            `Require${requirement.optional ? '.optional' : ''} '${requirement.name}'`,
        );
        const requirementGapIndex = program.source.indexOf('//__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__', node.bodyLocation.start);
        const requirementsAtSourceGap = requirementGapIndex >= 0 && requirementGapIndex < node.bodyLocation.end;
        const headerLines = [
            `OnInit(${node.kind === 'library' ? `'${metadata.name}', ` : ''}function()`,
            ...(requirementsAtSourceGap ? [] : requirements.map((line) => spacing + line)),
        ];
        const libraryFlag = `LIBRARY_${metadata.name}`;
        if (node.kind === 'library' && options.referencedLibraryFlags?.has(libraryFlag)) {
            headerLines.push(`${spacing}${libraryFlag} = true`);
        }
        const nestedScopes = node.children.filter(({ kind }) => ['library', 'scope', 'module', 'novjass'].includes(kind));
        let cursor = node.bodyLocation.start;
        const ownSource = nestedScopes.map(({ location }) => {
            const gap = program.source.slice(cursor, location.start);
            cursor = location.end;
            return gap;
        }).concat(program.source.slice(cursor, node.bodyLocation.end)).join('\n');
        const ownTokens = scanSource(ownSource).filter((token) => token.kind !== 'comment');
        const requiresPublicPrefix = ownTokens.some((token, index) => {
            if (token.kind !== 'word' || token.text !== 'public') return false;
            const following = ownTokens.slice(index + 1, index + 4).find((item) =>
                ['function', 'method', 'struct', 'module'].includes(item.text));
            return following?.text === 'struct' || following?.text === 'module' ||
                (options.exportPublicApis !== false && (following?.text === 'function' || following?.text === 'method')) ||
                !following;
        });
        headerLines.push(...scopeConstants(ownSource, qualifiedName, requiresPublicPrefix).map((line) => spacing + line));
        const renderedBody = renderChildren(program, node.children, {
            ...context,
            // The OnInit wrapper is a compiler detail. Keep resources at the
            // indentation level they used in the source library body instead
            // of shifting every declaration and method one level to the right.
            indent: context.indent + (node.children.length
                ? Math.floor(Math.min(...node.children.map((child) => {
                    const sourceLine = program.source.split(/\r?\n/u)[child.location.line - 1] ?? '';
                    return sourceLine.match(/^[ \t]*/u)?.[0].length ?? 0;
                })) / Math.max(1, spacing.length))
                : 0),
            scopePrefix: `'${qualifiedName}_'`,
            moduleScope: qualifiedName,
            qualifiedPrefix,
            publicPrefix: `${qualifiedName}_`,
        }, options, node.bodyLocation.end, node.bodyLocation.start);
        const body = requirementsAtSourceGap
            ? renderedBody.replace(/^(\s*)--__VJASS2LUA_LIBRARY_REQUIREMENTS_GAP__\s*$/mu,
                (_marker, indent: string) => requirements.map((line) => `${indent}${spacing}${line}`).join('\n'))
            : renderedBody;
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
    if (node.kind === 'novjass') {
        const lines = program.source.slice(node.location.start, node.location.end).split('\n');
        return indentCode(lines.map((line) => '-- ' + line.trimEnd()).join('\n'), context.indent, spacing);
    }
    return undefined;
};

export const canCompileAst = (program: ProgramNode) => {
    const visit = (node: ContainerNode): boolean => {
        if (unsupportedKinds.has(node.kind)) return false;
        return node.children.every(visit);
    };
    return program.children.every(visit);
};

export const createAstCompiler = (programs: readonly ProgramNode[], options: AstCompilerOptions = {}) => {
    const publicModules = new Map<string, ModuleDefinition>();
    const privateModules = new Map<string, ModuleDefinition>();
    function collect(owner: ProgramNode, nodes: ContainerNode[], prefix = '', scope = '') {
        for (const node of nodes) {
            if (node.kind === 'library' || node.kind === 'scope') {
                const name = prefix + parseContainerHeader(node.header).name;
                collect(owner, node.children, name + (words(node.header)[0] === 'public' ? '_' : '__'), name);
            } else if (node.kind === 'module') {
                const tokens = words(node.header);
                const index = tokens.indexOf('module');
                const name = tokens[index + 1];
                const definition = { program: owner, node, scope };
                if (tokens.slice(0, index).includes('private')) privateModules.set(`${scope}:${name}`, definition);
                else publicModules.set(name, definition);
            }
        }
    }
    for (const owner of programs) collect(owner, owner.children);
    return (program: ProgramNode): AstCompilerResult => {
        const diagnostics = [...program.diagnostics];
        const code = renderChildren(program, program.children, {
            indent: 0,
            diagnostics,
            resolveModule: (name, scope) => privateModules.get(`${scope}:${name}`) ?? publicModules.get(name),
        }, options);
        return { code, diagnostics };
    };
};
