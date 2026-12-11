import { scanSource } from './sourceScanner.ts';

type Condition = boolean | undefined;

const evaluate = (tokens: string[], libraries: ReadonlySet<string>): Condition => {
    let cursor = 0;
    let valid = true;
    const atom = (): Condition => {
        const token = tokens[cursor++];
        if (token === 'not') {
            const value = atom();
            return value === undefined ? undefined : !value;
        }
        if (token === '(') {
            const value = expression(false);
            if (tokens[cursor++] !== ')') valid = false;
            return value;
        }
        if (token === 'true' || token === 'false') return token === 'true';
        if (token?.startsWith('LIBRARY_')) return libraries.has(token.slice('LIBRARY_'.length));
        if (!token || !/^\w+$/u.test(token)) valid = false;
        return undefined;
    };
    const comparison = (): Condition => {
        const left = atom();
        const operator = tokens[cursor];
        if (operator !== '==' && operator !== '!=') return left;
        cursor++;
        const right = atom();
        if (left === undefined || right === undefined) return undefined;
        return operator === '==' ? left === right : left !== right;
    };
    const expression = (andOnly: boolean): Condition => {
        let left = andOnly ? comparison() : expression(true);
        const operator = andOnly ? 'and' : 'or';
        while (tokens[cursor] === operator) {
            cursor++;
            const right = andOnly ? comparison() : expression(true);
            if (andOnly) left = left === false || right === false ? false : left === true && right === true ? true : undefined;
            else left = left === true || right === true ? true : left === false && right === false ? false : undefined;
        }
        return left;
    };
    const result = expression(false);
    return valid && cursor === tokens.length ? result : undefined;
};

export const foldLibraryConditions = (source: string, libraries: ReadonlySet<string>) => {
    const lines = source.split(/\r?\n/u);
    const tokensByLine = lines.map((line) => scanSource(line).filter((token) => token.kind !== 'comment').map(({ text }) => text));
    const output = [...lines];
    const stack: Array<{ start: number; branches: number[]; isStatic: boolean }> = [];
    for (const [index, tokens] of tokensByLine.entries()) {
        const [first, second] = tokens;
        if (first === 'if' || (first === 'static' && second === 'if')) {
            stack.push({ start: index, branches: [index], isStatic: first === 'static' });
        } else if (first === 'else' || first === 'elseif') {
            stack.at(-1)?.branches.push(index);
        } else if (first === 'endif') {
            const block = stack.pop();
            if (!block?.isStatic) continue;
            const conditions = block.branches.map((start, branch) => {
                const header = tokensByLine[start];
                if (header[0] === 'else') return [];
                return header.slice(branch === 0 ? 2 : 1, -1);
            });
            if (!conditions.some((condition) => condition.some((token) => token.startsWith('LIBRARY_')))) continue;
            let selected = -1;
            let unknown = false;
            for (const [branch, condition] of conditions.entries()) {
                const value = tokensByLine[block.branches[branch]][0] === 'else' ? true : evaluate(condition, libraries);
                if (value === undefined) { unknown = true; break; }
                if (value) { selected = branch; break; }
            }
            if (unknown) {
                output[block.start] = output[block.start].replace(/^(\s*)static\s+/u, '$1');
                continue;
            }
            for (const [branch, start] of block.branches.entries()) {
                output[start] = '';
                if (branch === selected) continue;
                const end = block.branches[branch + 1] ?? index;
                for (let line = start + 1; line < end; line++) {
                    if (lines[line].trim()) output[line] = lines[line].replace(/^(\s*)/u, '$1// ');
                }
            }
            output[index] = '';
        }
    }
    return output.join('\n');
};
