import damageEngine from '../benchmarks/fixtures/DamageEngine.j?raw';
import retroFade from '../benchmarks/Zinc/retrofade-full.txt?raw';
import table from '../benchmarks/NewTable.j?raw';

export const examples = [
    { name: 'Damage Engine', source: damageEngine },
    { name: 'RetroFade', source: retroFade },
    { name: 'Table', source: table },
] as const;
