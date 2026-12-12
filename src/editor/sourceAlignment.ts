import { scanSource } from '../parsing-modules/syntax/sourceScanner.ts';

export interface SourceAlignment {
    /** Zero-based source line indexes mapped to one-based output line numbers. */
    sourceToOutput: number[];
    /** Zero-based output line indexes mapped to one-based source line numbers. */
    outputToSource: number[];
    /** Compiler-known source/output header pairs used for scroll linking. */
    semanticAnchors: SemanticScrollAnchor[];
    semanticRanges: SemanticSourceRange[];
}

export interface SemanticScrollAnchor {
    id: string;
    kind: 'function' | 'method' | 'library' | 'struct' | 'module' | 'interface';
    sourceLine: number;
    outputLine: number;
}

export interface SemanticSourceRange {
    id: string;
    kind: 'function' | 'method' | 'library' | 'globals' | 'global' | 'struct' | 'module' | 'directive';
    name: string;
    sourceStartLine: number;
    sourceEndLine: number;
    outputStartLine: number;
    outputEndLine: number;
    sourceMarker?: boolean;
    outputMarker?: boolean;
    sourceAnchorLine?: number;
    outputAnchorLine?: number;
    sourceMarkerStartLine?: number;
    sourceMarkerEndLine?: number;
    outputMarkerStartLine?: number;
    outputMarkerEndLine?: number;
}

const normalizedLine = (line: string, owner?: string) => {
    const trimmed = line.trim();
    // Field declarations often carry trailing `// stores ...` notes. Keep the
    // field name as an anchor even when the source comment is not emitted.
    const sourceField = owner && !/^(?:call|set|local)\s+/iu.test(trimmed) &&
        trimmed.match(/^(?:(?:readonly|static|private|public|constant)\s+)*(?:[\w]+\s+)([\w]+)(?:\s*=.*)?(?:\s*\/\/.*)?$/iu);
    const generatedField = owner && trimmed.match(/^---@field\s+([\w]+)\s+/iu);
    if (sourceField) return `field ${sourceField[1].toLowerCase()}`;
    if (generatedField) return `field ${generatedField[1].toLowerCase()}`;
    let value = line.trim()
        .replace(/^\/\*/u, '')
        .replace(/^--\[(=*)\[/u, '')
        .replace(/\*\/$/u, '')
        .replace(/\](=*)\]$/u, '')
        .replace(/^(?:\/\/|--)/u, '--')
        .replace(/^--\s*/u, '');
    if (!value) return '';
    // Keep static-if headers as control-flow anchors. Otherwise the generic
    // local-declaration matcher can misread `static if FLAG then` as a local
    // named `then`, letting an unrelated repeated branch win the LCS match.
    if (/^(?:static\s+)?if\b.*\bthen$/iu.test(value)) {
        return value.replace(/^static\s+/iu, '').replace(/\s+/gu, ' ');
    }
    const sourceClass = value.match(/^(?:public\s+|private\s+)?(struct|module)\s+(\w+)/iu);
    const generatedClass = value.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);
    if (sourceClass) return sourceClass[1].toLowerCase() === 'module'
        ? `module-implementation ${sourceClass[2].toLowerCase()}`
        : `${sourceClass[1].toLowerCase()} ${sourceClass[2].toLowerCase()}`;
    if (generatedClass) return `struct ${generatedClass[1].toLowerCase()}`;
    const sourceModuleImplementation = value.match(/^(?:implement|module)\s+(\w+)/iu);
    const generatedModuleImplementation = value.match(/^vJass\.implement\(\s*['"](\w+)['"]/iu);
    if (sourceModuleImplementation) return `module-implementation ${sourceModuleImplementation[1].toLowerCase()}`;
    if (generatedModuleImplementation) return `module-implementation ${generatedModuleImplementation[1].toLowerCase()}`;
    const sourceInterface = value.match(/^interface\s+([\w]+)/iu);
    const generatedInterface = value.match(/^(?:local\s+)?([\w]+)\s*=\s*vJass\.interface\(/u);
    if (sourceInterface) return `interface ${sourceInterface[1].toLowerCase()}`;
    if (generatedInterface) return `interface ${generatedInterface[1].toLowerCase()}`;
    const sourceMethod = value.match(/^(?:private\s+|public\s+|static\s+)*method\s+(\w+)/iu);
    const sourceFunction = value.match(/^(?:private\s+|public\s+|static\s+)*function\s+(\w+)/iu);
    const generatedMethod = value.match(/^(?:local\s+)?function\s+([\w.]+):([\w]+)/iu);
    const sourceOperator = value.match(/^(?:private\s+|public\s+|static\s+)*method\s+operator\s+(\S+)\s+takes\b/iu);
    const generatedOperator = value.match(/^[\w.]+:_operator(set|get)\('([^']+)'/iu);
    if (sourceOperator) return `method ${owner?.toLowerCase() ?? ''}.${sourceOperator[1].toLowerCase()}`;
    if (generatedOperator) return `method ${owner?.toLowerCase() ?? ''}.${generatedOperator[2].toLowerCase()}${generatedOperator[1].toLowerCase() === 'set' ? '=' : ''}`;
    if (sourceMethod) return `method ${owner?.toLowerCase() ?? ''}.${sourceMethod[1].toLowerCase()}`;
    if (generatedMethod) return `method ${generatedMethod[1].toLowerCase()}.${generatedMethod[2].toLowerCase()}`;
    const generatedStaticMethod = value.match(/^(?:local\s+)?function\s+([\w.]+)\.([\w]+)\s*\(/iu);
    if (generatedStaticMethod && (!owner || generatedStaticMethod[1].toLowerCase() === owner.toLowerCase())) {
        return `method ${generatedStaticMethod[1].toLowerCase()}.${generatedStaticMethod[2].toLowerCase()}`;
    }
    const generatedFunction = value.match(/^(?:local\s+)?function\s+([\w.]+)/iu);
    const functionHeader = sourceFunction ?? generatedFunction;
    if (functionHeader) return `function ${functionHeader[1].toLowerCase()}`;
    const sourceLocal = !/^(?:call|set)\s+/iu.test(value) &&
        value.match(/^(?:local\s+)?(?:(?:private|public|static|constant|readonly)\s+)*(?:[\w]+\s+)+(?:array\s+)?([\w]+)(?:\s*=.*)?$/iu);
    const generatedLocal = value.match(/^local\s+([\w]+)(?:\s*=.*)?(?:\s+---@type\b.*)?$/iu);
    if (sourceLocal) return `local ${sourceLocal[1].toLowerCase()}`;
    if (generatedLocal) return `local ${generatedLocal[1].toLowerCase()}`;
    if (/^(?:endfunction|endmethod|endstruct|endif|endloop|end)$/u.test(value)) return 'end';
    value = value
        .replace(/^(?:call|set)\s+/u, '')
        .replace(/^static\s+(?=if\b)/iu, '')
        .replace(/\bthis\b/giu, 'self')
        .replace(/\bnull\b/giu, 'nil')
        .replace(/!=/gu, '~=')
        .replace(/\bself\.([\w$]+)(?=\s*\()/gu, 'self:$1')
        .replace(/\s+/gu, ' ');
    return value;
};

const fillBetween = (map: number[], sourceStart: number, sourceEnd: number, outputStart: number, outputEnd: number) => {
    const sourceSpan = sourceEnd - sourceStart;
    const outputSpan = outputEnd - outputStart;
    for (let source = sourceStart; source <= sourceEnd; source++) {
        const ratio = sourceSpan ? (source - sourceStart) / sourceSpan : 0;
        map[source] = Math.round(outputStart + ratio * outputSpan);
    }
};

const blockCommentLines = (source: string, language: 'jass' | 'lua') => {
    const lines = source.split(/\r?\n/u);
    const masked = new Set<number>();
    for (const token of scanSource(source, language)) {
        if (token.kind !== 'comment' || !(language === 'jass' ? token.text.startsWith('/*') : /^--\[(=*)\[/u.test(token.text))) continue;
        const firstLine = source.slice(0, token.start).split(/\r?\n/u).length - 1;
        const lastLine = source.slice(0, token.end).split(/\r?\n/u).length - 1;
        const firstStart = source.lastIndexOf('\n', token.start - 1) + 1;
        const lastEndIndex = source.indexOf('\n', token.end);
        const lastEnd = lastEndIndex < 0 ? source.length : lastEndIndex;
        const hasCodeBefore = Boolean(source.slice(firstStart, token.start).trim());
        const hasCodeAfter = Boolean(source.slice(token.end, lastEnd).trim());
        for (let line = firstLine; line <= Math.min(lastLine, lines.length - 1); line += 1) {
            if (line === firstLine && hasCodeBefore) continue;
            if (line === lastLine && hasCodeAfter) continue;
            masked.add(line);
        }
    }
    return masked;
};

/** Aligns equivalent source/output lines, then interpolates transformed or removed lines between matches. */
export const alignSourceLines = (source: string, output: string): SourceAlignment => {
    const sourceLines = source.split(/\r?\n/u);
    const outputLines = output.split(/\r?\n/u);
    const sourceLineOffsets = new Array<number>(sourceLines.length).fill(0);
    for (let line = 1; line < sourceLines.length; line += 1) {
        const newline = source.indexOf('\n', sourceLineOffsets[line - 1]);
        sourceLineOffsets[line] = newline < 0 ? source.length : newline + 1;
    }
    const sourceBlockLines = blockCommentLines(source, 'jass');
    const outputBlockLines = blockCommentLines(output, 'lua');
    const sourceCommentLines = new Set<number>();
    for (const token of scanSource(source, 'jass')) {
        if (token.kind !== 'comment') continue;
        const first = source.slice(0, token.start).split(/\r?\n/u).length - 1;
        const last = source.slice(0, token.end).split(/\r?\n/u).length - 1;
        for (let line = first; line <= last; line += 1) {
            const start = sourceLineOffsets[line];
            const lineEnd = source.indexOf('\n', start);
            const textEnd = lineEnd < 0 ? source.length : lineEnd;
            if (line === first && source.slice(start, token.start).trim()) continue;
            if (line === last && source.slice(token.end, textEnd).trim()) continue;
            sourceCommentLines.add(line);
        }
    }
    const keysWithOwners = (lines: string[], isOutput: boolean) => {
        let owner: string | undefined;
        let callable: string | undefined;
        let outputBlockDepth = 0;
        let inNovjass = false;
        return lines.map((line, lineIndex) => {
            const trimmed = line.trim();
            const novjassStart = isOutput
                ? /^--\s+(?:\/\/!|--!)\s*novjass\b/iu.test(trimmed)
                : /^\/\/!\s*novjass\b/iu.test(trimmed);
            const novjassEnd = isOutput
                ? /^--\s+(?:\/\/!|--!)\s*endnovjass\b/iu.test(trimmed)
                : /^\/\/!\s*endnovjass\b/iu.test(trimmed);
            if (novjassStart) { inNovjass = true; return ''; }
            if (novjassEnd) { inNovjass = false; return ''; }
            if (inNovjass) return '';
            if ((isOutput ? outputBlockLines : sourceBlockLines).has(lineIndex)) return '';
            const sourceClass = trimmed.match(/^(?:public\s+|private\s+)?struct\s+(\w+)/iu);
            const outputClass = trimmed.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);
            const sourceOperator = !isOutput && trimmed.match(/^(?:private\s+|public\s+|static\s+)*method\s+operator\s+(\S+)\s+takes\b/iu);
            const outputOperator = isOutput && trimmed.match(/^[\w.]+:_operator(set|get)\('([^']+)'/iu);
            const sourceCallable = !isOutput && trimmed.match(/^(?:private\s+|public\s+|static\s+)*(?:method|function)\s+(\w+)/iu);
            const outputCallable = isOutput && trimmed.match(/^(?:local\s+)?function\s+([\w.]+?)(?:[.:]([\w]+))?\s*\(/iu);
            if (sourceOperator) callable = sourceOperator[1].toLowerCase();
            else if (sourceCallable) callable = sourceCallable[1].toLowerCase();
            if (outputOperator) {
                callable = `${outputOperator[2].toLowerCase()}${outputOperator[1].toLowerCase() === 'set' ? '=' : ''}`;
                outputBlockDepth = 0;
            } else if (outputCallable) {
                callable = (outputCallable[2] ?? outputCallable[1] ?? '').toLowerCase();
                outputBlockDepth = 0;
            }
            let key = normalizedLine(line, owner);
            if (callable && key) key = `${owner?.toLowerCase() ?? ''}.${callable}:${key}`;
            if (sourceClass) { owner = sourceClass[1]; callable = undefined; }
            if (outputClass) { owner = outputClass[1]; callable = undefined; }
            if (isOutput && /^end\s*--\s*struct\b/iu.test(trimmed)) owner = undefined;
            if (!isOutput && /^endstruct\b/iu.test(trimmed)) owner = undefined;
            if (!isOutput && /^(?:endfunction|endmethod)\b/iu.test(trimmed)) callable = undefined;
            if (isOutput && callable) {
                if (/^(?:if|for|while|repeat)\b/iu.test(trimmed)) outputBlockDepth += 1;
                if (/^end\b/iu.test(trimmed)) {
                    if (outputBlockDepth > 0) outputBlockDepth -= 1;
                    else callable = undefined;
                }
                // Operator bodies are emitted as `..._operator(..., function(...)`
                // and close with `end)`, rather than the ordinary function's `end`.
                if (/^end\)\s*$/u.test(trimmed)) callable = undefined;
            }
            return key;
        });
    };
    const sourceKeys = keysWithOwners(sourceLines, false);
    const outputKeys = keysWithOwners(outputLines, true);
    const sourceToOutput = new Array<number>(sourceLines.length + 1).fill(1);
    const outputToSource = new Array<number>(outputLines.length + 1).fill(1);

    // Keep work bounded for large maps; the fallback still has stable proportional scrolling.
    const cellCount = sourceLines.length * outputLines.length;
    const matches: Array<[number, number]> = [];
    if (cellCount <= 1_000_000) {
        const width = outputLines.length + 1;
        const lcs = new Uint32Array((sourceLines.length + 1) * width);
        for (let source = sourceLines.length - 1; source >= 0; source--) {
            for (let target = outputLines.length - 1; target >= 0; target--) {
                const index = source * width + target;
                lcs[index] = sourceKeys[source] && sourceKeys[source] === outputKeys[target]
                    ? lcs[(source + 1) * width + target + 1] + 1
                    : Math.max(lcs[(source + 1) * width + target], lcs[index + 1]);
            }
        }
        let source = 0;
        let target = 0;
        while (source < sourceLines.length && target < outputLines.length) {
            const index = source * width + target;
            if (sourceKeys[source] && sourceKeys[source] === outputKeys[target]) {
                matches.push([source++, target++]);
            } else if (lcs[(source + 1) * width + target] >= lcs[index + 1]) source++;
            else target++;
        }
    } else {
        // Full libraries can exceed the quadratic LCS budget. Use unique
        // semantic lines as ordered anchors and interpolate only the gaps.
        const uniquePositions = (keys: string[]) => {
            const result = new Map<string, number>();
            const duplicates = new Set<string>();
            keys.forEach((key, index) => {
                if (!key) return;
                if (result.has(key)) duplicates.add(key);
                else result.set(key, index);
            });
            duplicates.forEach((key) => result.delete(key));
            return result;
        };
        const sourcePositions = uniquePositions(sourceKeys);
        const outputPositions = uniquePositions(outputKeys);
        const candidates = [...sourcePositions.entries()]
            .flatMap(([key, sourceIndex]) => {
                const outputIndex = outputPositions.get(key);
                return outputIndex === undefined ? [] : [[sourceIndex, outputIndex] as [number, number]];
            })
            .sort(([sourceA], [sourceB]) => sourceA - sourceB);
        // Keep a non-crossing subsequence of source/output semantic anchors.
        const tails: number[] = [];
        const tailCandidates: number[] = [];
        const previous = new Array<number>(candidates.length).fill(-1);
        candidates.forEach(([, outputIndex], candidateIndex) => {
            let low = 0;
            let high = tails.length;
            while (low < high) {
                const middle = (low + high) >>> 1;
                if (tails[middle] < outputIndex) low = middle + 1;
                else high = middle;
            }
            tails[low] = outputIndex;
            previous[candidateIndex] = low > 0 ? tailCandidates[low - 1] : -1;
            tailCandidates[low] = candidateIndex;
        });
        let candidateIndex = tailCandidates[tails.length - 1] ?? -1;
        while (candidateIndex >= 0) {
            matches.push(candidates[candidateIndex]);
            candidateIndex = previous[candidateIndex];
        }
        matches.reverse();
    }

    const anchors: Array<[number, number]> = [[0, 0], ...matches,
        [sourceLines.length - 1, outputLines.length - 1]];
    for (let index = 0; index < anchors.length - 1; index++) {
        const [sourceStart, outputStart] = anchors[index];
        const [sourceEnd, outputEnd] = anchors[index + 1];
        fillBetween(sourceToOutput, sourceStart, sourceEnd, outputStart, outputEnd);
    }
    for (const [sourceLine, outputLine] of matches) {
        sourceToOutput[sourceLine] = outputLine;
        outputToSource[outputLine] = sourceLine;
    }
    // Comment bodies are often duplicated (for example boilerplate notes in
    // large libraries). LCS can anchor a source comment to an earlier copy.
    // Pair whole block comments by their contents and map their rows directly.
    const blockComments = (lines: string[], lua: boolean) => {
        const blocks: Array<{ start: number; end: number; key: string }> = [];
        let start = -1;
        let body: string[] = [];
        for (let index = 0; index < lines.length; index += 1) {
            const line = lines[index];
            if (start < 0 && (lua ? /--\[(=*)\[/u.test(line) : /\/\*/u.test(line))) {
                start = index;
                body = [];
                const luaOpener = lua ? line.match(/--\[(=*)\[/u)?.[0] : undefined;
                const openerEnd = lua ? (luaOpener ? line.indexOf(luaOpener) + luaOpener.length : line.length) : line.indexOf('/*') + 2;
                const closer = lua ? line.indexOf(']]') : line.indexOf('*/');
                const afterOpen = line.slice(openerEnd, closer >= 0 ? closer : undefined);
                if (afterOpen.trim()) body.push(afterOpen.trim());
                if (closer >= 0) {
                    blocks.push({ start, end: index, key: body.join('\n') });
                    start = -1;
                }
                continue;
            }
            if (start >= 0) {
                const closer = lua ? line.indexOf(']]') : line.indexOf('*/');
                const content = line.slice(0, closer >= 0 ? closer : undefined).trim();
                if (content) body.push(content);
                if (closer >= 0) {
                    blocks.push({ start, end: index, key: body.join('\n') });
                    start = -1;
                }
            }
        }
        return blocks;
    };
    const sourceBlocks = blockComments(sourceLines, false);
    const outputBlocks = blockComments(outputLines, true);
    const pairedOutputs = new Set<number>();
    const blockPairs: Array<[typeof sourceBlocks[number], typeof outputBlocks[number]]> = [];
    for (const sourceBlock of sourceBlocks) {
        const outputIndex = outputBlocks.findIndex((block, index) => !pairedOutputs.has(index) && block.key === sourceBlock.key);
        if (outputIndex < 0) continue;
        pairedOutputs.add(outputIndex);
        const outputBlock = outputBlocks[outputIndex];
        blockPairs.push([sourceBlock, outputBlock]);
        const count = Math.min(sourceBlock.end - sourceBlock.start + 1, outputBlock.end - outputBlock.start + 1);
        for (let offset = 0; offset < count; offset += 1) {
            sourceToOutput[sourceBlock.start + offset] = outputBlock.start + offset;
            outputToSource[outputBlock.start + offset] = sourceBlock.start + offset;
        }
    }
    const reverseAnchors = [[0, 0], ...matches.map(([sourceLine, outputLine]) => [outputLine, sourceLine] as [number, number]),
        [outputLines.length - 1, sourceLines.length - 1] as [number, number]];
    for (let index = 0; index < reverseAnchors.length - 1; index++) {
        const [outputStart, sourceStart] = reverseAnchors[index];
        const [outputEnd, sourceEnd] = reverseAnchors[index + 1];
        fillBetween(outputToSource, outputStart, outputEnd, sourceStart, sourceEnd);
    }
    for (const [sourceBlock, outputBlock] of blockPairs) {
        const count = Math.min(sourceBlock.end - sourceBlock.start + 1, outputBlock.end - outputBlock.start + 1);
        for (let offset = 0; offset < count; offset += 1) {
            sourceToOutput[sourceBlock.start + offset] = outputBlock.start + offset;
            outputToSource[outputBlock.start + offset] = sourceBlock.start + offset;
        }
        for (let offset = 1; sourceBlock.start - offset >= 0 && outputBlock.start - offset >= 0; offset += 1) {
            if (sourceLines[sourceBlock.start - offset].trim() || outputLines[outputBlock.start - offset].trim()) break;
            sourceToOutput[sourceBlock.start - offset] = outputBlock.start - offset;
            outputToSource[outputBlock.start - offset] = sourceBlock.start - offset;
        }
        for (let offset = 0; sourceBlock.end + offset + 1 < sourceLines.length && outputBlock.end + offset + 1 < outputLines.length; offset += 1) {
            if (sourceLines[sourceBlock.end + offset + 1].trim() || outputLines[outputBlock.end + offset + 1].trim()) break;
            sourceToOutput[sourceBlock.end + offset + 1] = outputBlock.end + offset + 1;
            outputToSource[outputBlock.end + offset + 1] = sourceBlock.end + offset + 1;
        }
    }

    // Comment blocks can repeat verbatim in large resources, so their best
    // content match may cross a later code anchor. Scroll mappings must stay
    // ordered even when this happens; clamp any crossing comment rows to the
    // closest monotonic location.
    for (let line = 1; line < sourceToOutput.length; line += 1) {
        sourceToOutput[line] = Math.max(sourceToOutput[line], sourceToOutput[line - 1]);
    }
    for (let line = 1; line < outputToSource.length; line += 1) {
        outputToSource[line] = Math.max(outputToSource[line], outputToSource[line - 1]);
    }
    // Monaco line numbers are one based; keep array index zero mapped to the first line.
    const mappedSource = sourceToOutput.slice(0, sourceLines.length).map((line) => line + 1);
    const mappedOutput = outputToSource.slice(0, outputLines.length).map((line) => line + 1);
    const semanticRanges: SemanticSourceRange[] = [];
    const semanticAnchors: SemanticScrollAnchor[] = [];
    for (let sourceIndex = 0; sourceIndex < sourceLines.length; sourceIndex += 1) {
        const zincDirective = sourceLines[sourceIndex].trim().match(/^\/\/!\s*(zinc|endzinc)\b/iu);
        if (zincDirective) {
            semanticRanges.push({ id: `directive-${zincDirective[1].toLowerCase()}-${sourceIndex + 1}`, kind: 'directive',
                name: `//! ${zincDirective[1].toLowerCase()}`, sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                outputStartLine: 1, outputEndLine: 1, sourceMarker: true, outputMarker: false });
            continue;
        }
        if (sourceCommentLines.has(sourceIndex)) continue;
        const library = sourceLines[sourceIndex].trim().match(/^(?:(?:private|public)\s+)?library\s+(\w+)/iu);
        if (library) {
            const name = library[1];
            const start = outputLines.findIndex((line) => new RegExp(`^OnInit\\('${name}',\\s*function\\(\\)`, 'iu').test(line.trim()));
            if (start >= 0) {
                semanticAnchors.push({ id: `library-${name}-${sourceIndex + 1}`, kind: 'library', sourceLine: sourceIndex + 1, outputLine: start + 1 });
                let end = start;
                while (end + 1 < outputLines.length && /^(?:Require(?:\.optional)?\s+|LIBRARY_[\w]+\s*=|local\s+SCOPE_(?:PREFIX|PRIVATE)\b)/iu.test(outputLines[end + 1].trim())) end += 1;
                if (end > start) semanticRanges.push({ id: `library-${name}-${sourceIndex + 1}`, kind: 'library', name: name.toLowerCase(),
                    sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                    outputStartLine: start + 1, outputEndLine: end + 1, sourceMarker: true, outputMarker: true });
            }
        }
        if (/^globals\s*$/iu.test(sourceLines[sourceIndex].trim())) {
            semanticRanges.push({ id: `globals-${sourceIndex + 1}`, kind: 'globals', name: 'globals',
                sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                outputStartLine: 1, outputEndLine: 1, sourceMarker: true, outputMarker: false });
        }
        const sourceInterface = sourceLines[sourceIndex].trim().match(/^interface\s+(\w+)\b/iu);
        if (sourceInterface) {
            const name = sourceInterface[1];
            const outputStart = outputLines.findIndex((line) =>
                new RegExp(`^(?:local\\s+)?${name}\\s*=\\s*vJass\\.interface\\(`, 'iu').test(line.trim()),
            );
            let sourceEnd = sourceIndex + 1;
            while (sourceEnd < sourceLines.length && !/^endinterface\b/iu.test(sourceLines[sourceEnd].trim())) sourceEnd += 1;
            if (outputStart >= 0) {
                semanticAnchors.push({ id: `interface-${name}-${sourceIndex + 1}`, kind: 'interface', sourceLine: sourceIndex + 1, outputLine: outputStart + 1 });
                // Interface bodies are emitted inside a Lua long comment. Add anchors for
                // each declared method so scroll linking stays aligned throughout the
                // interface instead of falling back to interpolated line numbers.
                const outputEnd = outputLines.findIndex((line, index) => index > outputStart && line.includes(']]'));
                let searchFrom = outputStart + 1;
                for (let methodLine = sourceIndex + 1; methodLine < sourceEnd; methodLine += 1) {
                    const method = sourceLines[methodLine].trim().match(/^(?:(?:private|public|static)\s+)*method\s+(?:operator\s+)?([\w]+)/iu);
                    if (!method) continue;
                    const methodName = method[1].toLowerCase();
                    const outputMethod = outputLines.findIndex((line, index) => index >= searchFrom &&
                        index <= (outputEnd < 0 ? outputLines.length - 1 : outputEnd) &&
                        new RegExp(`\\bmethod\\s+(?:operator\\s+)?${methodName}\\b`, 'iu').test(line));
                    if (outputMethod < 0) continue;
                    semanticAnchors.push({ id: `interface-method-${name}-${methodName}-${methodLine + 1}`, kind: 'method',
                        sourceLine: methodLine + 1, outputLine: outputMethod + 1 });
                    searchFrom = outputMethod + 1;
                }
            }
        }
        const publicGlobal = sourceLines[sourceIndex].trim().match(
            /^public\s+(?:(?:constant|readonly|static)\s+)*(?!(?:function|method|struct|module)\b)(?:[\w]+\s+)+(?:array\s+)?([\w$]+)\b/iu,
        );
        if (publicGlobal) {
            const name = publicGlobal[1];
            const escapedName = name.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
            const localDeclaration = new RegExp(`^local\\s+${escapedName}\\b`, 'iu');
            const aliasDeclaration = new RegExp(
                `^(?:_G\\[.*['"]${escapedName}['"].*\\]\\s*=\\s*${escapedName}\\b|GlobalRemap\\(.*['"]${escapedName}['"])`,
                'iu',
            );
            const expectedOutput = (mappedSource[sourceIndex] ?? sourceIndex + 1) - 1;
            const expansions = outputLines.flatMap((line, outputIndex) =>
                localDeclaration.test(line.trim()) && outputLines[outputIndex + 1] && aliasDeclaration.test(outputLines[outputIndex + 1].trim())
                    ? [{ outputIndex, aliasIndex: outputIndex + 1 }]
                    : [],
            );
            const expansion = expansions.sort((left, right) =>
                Math.abs(left.outputIndex - expectedOutput) - Math.abs(right.outputIndex - expectedOutput),
            )[0];
            if (expansion) {
                semanticRanges.push({ id: `global-${name}-${sourceIndex + 1}`, kind: 'global', name: name.toLowerCase(),
                    sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                    outputStartLine: expansion.outputIndex + 1, outputEndLine: expansion.aliasIndex + 1,
                    sourceAnchorLine: sourceIndex + 1, outputAnchorLine: expansion.outputIndex + 1,
                    sourceMarkerStartLine: sourceIndex + 1, sourceMarkerEndLine: sourceIndex + 1,
                    outputMarkerStartLine: expansion.outputIndex + 1, outputMarkerEndLine: expansion.aliasIndex + 1,
                    sourceMarker: true, outputMarker: true });
                mappedSource[sourceIndex] = expansion.outputIndex + 1;
                mappedOutput[expansion.outputIndex] = sourceIndex + 1;
                mappedOutput[expansion.aliasIndex] = sourceIndex + 1;
            }
        }
        const module = sourceLines[sourceIndex].trim().match(/^(?:module|implement)\s+(\w+)/iu);
        if (module) {
            const name = module[1];
            const outputAnchor = outputLines.findIndex((line) => new RegExp(`^vJass\\.implement\\(\\s*['"]${name}['"]`, 'iu').test(line.trim()));
            if (outputAnchor >= 0) {
                semanticAnchors.push({ id: `module-${name}-${sourceIndex + 1}`, kind: 'module', sourceLine: sourceIndex + 1, outputLine: outputAnchor + 1 });
                semanticRanges.push({ id: `module-${name}-${sourceIndex + 1}`, kind: 'module', name: name.toLowerCase(),
                    sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                    outputStartLine: outputAnchor + 1, outputEndLine: outputAnchor + 1,
                    sourceAnchorLine: sourceIndex + 1, outputAnchorLine: outputAnchor + 1, sourceMarker: true, outputMarker: true });
            }
        }
        const struct = sourceLines[sourceIndex].trim().match(/^(?:(?:private|public)\s+)?struct\s+(\w+)\b/iu);
        if (struct) {
            const name = struct[1];
            const outputStart = outputLines.findIndex((line) => new RegExp(`^(?:local\\s+)?${name}\\s*=\\s*Struct\\(`, 'iu').test(line.trim()));
            if (outputStart >= 0) {
                semanticAnchors.push({ id: `struct-${name}-${sourceIndex + 1}`, kind: 'struct', sourceLine: sourceIndex + 1, outputLine: outputStart + 1 });
                let outputEnd = outputStart;
                const publicExport = new RegExp(`^_G\\[SCOPE_PREFIX\\s*\\.\\.\\s*'${name}'\\]\\s*=\\s*${name}\\s*$`, 'iu');
                if (outputLines[outputStart + 1] && publicExport.test(outputLines[outputStart + 1].trim())) outputEnd += 1;
                if (outputEnd > outputStart) semanticRanges.push({ id: `struct-${name}-${sourceIndex + 1}`, kind: 'struct', name: name.toLowerCase(),
                    sourceStartLine: sourceIndex + 1, sourceEndLine: sourceIndex + 1,
                    outputStartLine: outputStart + 1, outputEndLine: outputEnd + 1, sourceMarker: true, outputMarker: true });
            }
        }
    }
    const callableStart = /^(?:(?:private|public|static)\s+)*(function|method)\s+(?:operator\s+\S+|([\w]+))\s+takes\b/iu;
    const zincMethodStart = /^(?:(?:private|public|static)\s+)*method\s+([\w]+)\s*\(/iu;
    const sourceOwners: Array<string | undefined> = [];
    let activeOwner: string | undefined;
    let braceDepth = 0;
    sourceLines.forEach((line, index) => {
        if (sourceCommentLines.has(index)) { sourceOwners[index] = activeOwner; return; }
        const header = line.trim();
        const struct = header.match(/^(?:(?:private|public)\s+)?struct\s+(\w+)\b/iu);
        if (struct) activeOwner = struct[1];
        sourceOwners[index] = activeOwner;
        if (/^endstruct\b/iu.test(header)) activeOwner = undefined;
        for (const token of scanSource(line)) {
            if (token.kind !== 'other') continue;
            if (token.text === '{') braceDepth += 1;
            if (token.text === '}') {
                braceDepth -= 1;
                if (braceDepth <= 0) { braceDepth = 0; activeOwner = undefined; }
            }
        }
    });
    for (let sourceIndex = 0; sourceIndex < sourceLines.length; sourceIndex += 1) {
        if (sourceCommentLines.has(sourceIndex)) continue;
        const sourceHeader = sourceLines[sourceIndex].trim();
        const jassMatch = sourceHeader.match(callableStart);
        const zincMatch = sourceHeader.match(zincMethodStart);
        const match = jassMatch ?? zincMatch;
        if (!match) continue;
        const kind = zincMatch ? 'method' : match[1].toLowerCase() as 'function' | 'method';
        const name = (zincMatch ? zincMatch[1] : match[2] ?? sourceHeader.match(/operator\s+(\S+)/iu)?.[1] ?? '').toLowerCase();
        let sourceEndIndex = sourceIndex + 1;
        if (zincMatch) {
            let depth = 0;
            let foundEnd = false;
            for (const token of scanSource(source.slice(sourceLineOffsets[sourceIndex]))) {
                if (token.kind !== 'other') continue;
                if (token.text === '{') depth += 1;
                if (token.text === '}' && --depth === 0) {
                    sourceEndIndex = source.slice(0, sourceLineOffsets[sourceIndex] + token.end).split(/\r?\n/u).length - 1;
                    foundEnd = true;
                    break;
                }
            }
            if (!foundEnd) continue;
        } else {
            const endPattern = kind === 'method' ? /^endmethod\b/iu : /^endfunction\b/iu;
            while (sourceEndIndex < sourceLines.length && !endPattern.test(sourceLines[sourceEndIndex].trim())) sourceEndIndex += 1;
        }
        if (sourceEndIndex >= sourceLines.length) continue;
        const mappedHeader = mappedSource[sourceIndex];
        let outputHeaderIndex = Math.max(0, mappedHeader - 1);
        const owner = sourceOwners[sourceIndex]?.toLowerCase();
        const operator = sourceHeader.match(/^(?:(?:private|public|static)\s+)*method\s+operator\s+(\S+)\s+takes\b/iu)?.[1];
        const outputFunctionNames = owner ? [`function ${owner}.`, `function ${owner}:`, `local function ${owner}.`, `local function ${owner}:`]
            : [`function ${name}`, `local function ${name}`];
        const matchingHeaders = outputLines.map((line, index) => ({ line: line.trim().toLowerCase(), index }))
            .filter(({ line }) => {
                if (operator) {
                    const setter = operator.endsWith('=');
                    const property = setter ? operator.slice(0, -1) : operator;
                    const registration = line.match(/^([\w.]+):_operator(set|get)\(\s*['"]([^'"]+)['"]\s*,\s*function\s*\(/iu);
                    const indexRegistration = line.match(/^rawset\(\s*([\w.]+)\s*,\s*['"]_(set|get)index['"]\s*,\s*function\s*\(/iu);
                    const match = property === '[]' ? indexRegistration : registration;
                    if (!match || owner && match[1] !== owner.toLowerCase()) return false;
                    const isSetter = match[2].toLowerCase() === 'set';
                    return isSetter === setter && (property === '[]' || match[3].toLowerCase() === property.toLowerCase());
                }
                return outputFunctionNames.some((prefix) => line.startsWith(prefix)) && line.includes(`${name}(`);
            });
        const nearbyHeader = matchingHeaders.find(({ index }) => Math.abs(index - outputHeaderIndex) <= 5)?.index
            ?? matchingHeaders[0]?.index;
        if (nearbyHeader === undefined) continue;
        outputHeaderIndex = nearbyHeader;
        const outputFunctionHeaderIndex = outputHeaderIndex;
        semanticAnchors.push({ id: `${kind}-${name}-${sourceIndex + 1}`, kind, sourceLine: sourceIndex + 1, outputLine: outputFunctionHeaderIndex + 1 });
        let outputEndIndex = outputHeaderIndex;
        let blockDepth = 1;
        for (let line = outputHeaderIndex + 1; line < outputLines.length; line += 1) {
            const tokens = scanSource(outputLines[line]).filter((token) => token.kind === 'word').map((token) => token.text.toLowerCase());
            for (let tokenIndex = 0; tokenIndex < tokens.length; tokenIndex += 1) {
                const token = tokens[tokenIndex];
                if (token === 'function') blockDepth += 1;
                else if (token === 'if' && tokens.includes('then')) blockDepth += 1;
                else if ((token === 'for' || token === 'while') && tokens.includes('do')) blockDepth += 1;
                else if (token === 'do' && !tokens.includes('for') && !tokens.includes('while')) blockDepth += 1;
                else if (token === 'repeat') blockDepth += 1;
                else if (token === 'end' || token === 'until') blockDepth -= 1;
            }
            outputEndIndex = line;
            if (blockDepth <= 0) break;
        }
        while (outputHeaderIndex > 0 && /^---@(?:param|return|type|generic|field|overload|class|alias|diagnostic)\b/iu.test(outputLines[outputHeaderIndex - 1].trim())) outputHeaderIndex -= 1;
        // Only Emmy-expanded callables need a ribbon. Its source side covers
        // the whole callable; its Lua side starts at the annotations and ends
        // at the matching function close so the two semantic regions connect.
        if (outputHeaderIndex === outputFunctionHeaderIndex) {
            sourceIndex = sourceEndIndex;
            continue;
        }
        semanticRanges.push({ id: `${kind}-${name}-${sourceIndex + 1}`, kind, name,
            sourceStartLine: sourceIndex + 1, sourceEndLine: sourceEndIndex + 1,
            outputStartLine: outputHeaderIndex + 1, outputEndLine: outputEndIndex + 1,
            sourceAnchorLine: sourceIndex + 1, outputAnchorLine: outputFunctionHeaderIndex + 1,
            sourceMarkerStartLine: sourceIndex + 1, sourceMarkerEndLine: sourceEndIndex + 1,
            outputMarkerStartLine: outputHeaderIndex + 1, outputMarkerEndLine: outputEndIndex + 1,
            sourceMarker: true, outputMarker: true });
        sourceIndex = sourceEndIndex;
    }
    return { sourceToOutput: mappedSource, outputToSource: mappedOutput, semanticAnchors, semanticRanges };
};
