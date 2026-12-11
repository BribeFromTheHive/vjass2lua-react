import { describe, expect, it } from 'vitest';
import { configModel } from '../src/Components/configurables/config.model.ts';
import { transcompileBatch } from '../src/parsing-modules/transcompile.ts';

const source = `function Example takes nothing returns nothing
endfunction`;

describe('conversion watermark option', () => {
    it('includes the watermark by default', () => {
        const [result] = transcompileBatch([source], { spacing: 4, config: configModel });
        expect(result.code).toMatch(/--Conversion by vJass2Lua$/u);
    });

    it('omits the watermark when disabled', () => {
        const [result] = transcompileBatch([source], {
            spacing: 4,
            config: { ...configModel, includeWatermark: false },
        });
        expect(result.code).not.toContain('--Conversion by vJass2Lua');
        expect(result.code).toMatch(/function Example\(\)[\s\S]*end$/u);
    });
});
