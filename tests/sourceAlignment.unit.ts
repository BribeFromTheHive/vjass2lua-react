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

    it('anchors an interface declaration to its generated Lua binding', () => {
        const alignment = alignSourceLines(
            'interface projectileinterface\nendinterface',
            '---@class projectileinterface:function --\nlocal projectileinterface = vJass.interface(true) ---@class projectileinterface',
        );

        expect(alignment.sourceToOutput[0]).toBe(2);
        expect(alignment.outputToSource[1]).toBe(1);
    });

    it('anchors a struct declaration to its generated Struct binding', () => {
        const alignment = alignSourceLines(
            'struct projectile extends projectilegroup\n    method launch takes nothing returns nothing\n    endmethod\nendstruct',
            '---@class projectile: projectilegroup\nprojectile = Struct(projectilegroup) ---@class projectile\nfunction projectile:launch()\nend',
        );

        expect(alignment.sourceToOutput[0]).toBe(2);
        expect(alignment.sourceToOutput[1]).toBe(3);
    });

    it('matches local declarations after vJASS types are removed', () => {
        const alignment = alignSourceLines(
            'function Run takes nothing returns nothing\n    local integer indexOfLast = 0\n    set indexOfLast = indexOfLast + 1\nendfunction',
            'function Run()\n    local indexOfLast = 0 ---@type integer\n    indexOfLast = indexOfLast + 1\nend',
        );

        expect(alignment.sourceToOutput[1]).toBe(2);
        expect(alignment.sourceToOutput[2]).toBe(3);
    });
});
