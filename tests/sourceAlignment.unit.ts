import { describe, expect, it } from 'vitest';
import { alignSourceLines } from '../src/editor/sourceAlignment.ts';

describe('source and output line alignment', () => {
    it('matches equivalent code after generated annotations shift output lines', () => {
        const source = `library Demo
function Run takes nothing returns nothing
    call Ping()
endfunction
endlibrary`;
        const output = `LIBRARY_Demo = true
---@type fun()
function Run()
    Ping()
end
--Conversion by vJass2Lua`;
        const alignment = alignSourceLines(source, output);

        expect(alignment.sourceToOutput[1]).toBe(3);
        expect(alignment.sourceToOutput[2]).toBe(4);
        expect(alignment.outputToSource[3]).toBe(3);
    });

    it('keeps the mapping monotonic when source-only lines are removed', () => {
        const alignment = alignSourceLines(
            'library Demo\nfunction Run takes nothing returns nothing\n    call Ping()\nendfunction\nendlibrary',
            'function Run()\n    Ping()\nend',
        );

        expect(alignment.sourceToOutput[2]).toBe(2);
        expect(alignment.sourceToOutput[3]).toBe(3);
        expect(alignment.sourceToOutput[4]).toBe(3);
    });
});
