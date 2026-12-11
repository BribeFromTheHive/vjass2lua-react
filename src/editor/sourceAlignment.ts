export interface SourceAlignment {
    /** Zero-based source line indexes mapped to one-based output line numbers. */
    sourceToOutput: number[];
    /** Zero-based output line indexes mapped to one-based source line numbers. */
    outputToSource: number[];
}

const normalizedLine = (line: string, owner?: string) => {
    let value = line.trim().replace(/^(?:\/\/|--)/u, '--').replace(/^--\s*/u, '');
    if (!value) return '';
    const sourceClass = value.match(/^(?:public\s+|private\s+)?(struct|module)\s+(\w+)/iu);
    const generatedClass = value.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);
    if (sourceClass) return `${sourceClass[1].toLowerCase()} ${sourceClass[2].toLowerCase()}`;
    if (generatedClass) return `struct ${generatedClass[1].toLowerCase()}`;
    const sourceInterface = value.match(/^interface\s+([\w]+)/iu);
    const generatedInterface = value.match(/^(?:local\s+)?([\w]+)\s*=\s*vJass\.interface\(/u);
    if (sourceInterface) return `interface ${sourceInterface[1].toLowerCase()}`;
    if (generatedInterface) return `interface ${generatedInterface[1].toLowerCase()}`;
    const sourceMethod = value.match(/^(?:private\s+|public\s+|static\s+)*method\s+(\w+)/iu);
    const sourceFunction = value.match(/^(?:private\s+|public\s+|static\s+)*function\s+(\w+)/iu);
    const generatedMethod = value.match(/^function\s+([\w.]+):([\w]+)/iu);
    if (sourceMethod) return `method ${owner?.toLowerCase() ?? ''}.${sourceMethod[1].toLowerCase()}`;
    if (generatedMethod) return `method ${generatedMethod[1].toLowerCase()}.${generatedMethod[2].toLowerCase()}`;
    const generatedFunction = value.match(/^function\s+([\w.]+)/iu);
    const functionHeader = sourceFunction ?? generatedFunction;
    if (functionHeader) return `function ${functionHeader[1].toLowerCase()}`;
    const sourceLocal = value.match(/^(?:local\s+)?(?:(?:private|public|static|constant|readonly)\s+)*(?:[\w]+\s+)+(?:array\s+)?([\w]+)(?:\s*=.*)?$/iu);
    const generatedLocal = value.match(/^local\s+([\w]+)(?:\s*=.*)?(?:\s+---@type\b.*)?$/iu);
    if (sourceLocal) return `local ${sourceLocal[1].toLowerCase()}`;
    if (generatedLocal) return `local ${generatedLocal[1].toLowerCase()}`;
    if (/^(?:endfunction|endmethod|endstruct|endif|endloop|end)$/u.test(value)) return 'end';
    value = value.replace(/^(?:call|set)\s+/u, '').replace(/\s+/gu, ' ');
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

/** Aligns equivalent source/output lines, then interpolates transformed or removed lines between matches. */
export const alignSourceLines = (source: string, output: string): SourceAlignment => {
    const sourceLines = source.split(/\r?\n/u);
    const outputLines = output.split(/\r?\n/u);
    const keysWithOwners = (lines: string[], isOutput: boolean) => {
        let owner: string | undefined;
        return lines.map((line) => {
            const trimmed = line.trim();
            const sourceClass = trimmed.match(/^(?:public\s+|private\s+)?struct\s+(\w+)/iu);
            const outputClass = trimmed.match(/^(?:local\s+)?(\w+)\s*=\s*Struct\(/u);
            const key = normalizedLine(line, owner);
            if (sourceClass) owner = sourceClass[1];
            if (outputClass) owner = outputClass[1];
            if (isOutput && /^end\s*--\s*struct\b/iu.test(trimmed)) owner = undefined;
            if (!isOutput && /^endstruct\b/iu.test(trimmed)) owner = undefined;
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
    const reverseAnchors = [[0, 0], ...matches.map(([sourceLine, outputLine]) => [outputLine, sourceLine] as [number, number]),
        [outputLines.length - 1, sourceLines.length - 1] as [number, number]];
    for (let index = 0; index < reverseAnchors.length - 1; index++) {
        const [outputStart, sourceStart] = reverseAnchors[index];
        const [outputEnd, sourceEnd] = reverseAnchors[index + 1];
        fillBetween(outputToSource, outputStart, outputEnd, sourceStart, sourceEnd);
    }

    // Monaco line numbers are one based; keep array index zero mapped to the first line.
    return {
        sourceToOutput: sourceToOutput.slice(0, sourceLines.length).map((line) => line + 1),
        outputToSource: outputToSource.slice(0, outputLines.length).map((line) => line + 1),
    };
};
