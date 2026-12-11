import damageEngine from '../benchmarks/vJass/DamageEngine.j?raw';
import retroFade from '../benchmarks/Zinc/retrofade-full.txt?raw';
import table from '../benchmarks/vJass/NewTable.j?raw';
import customProjectiles from '../benchmarks/vJass/CustomProjectiles.j?raw';
import vector from '../benchmarks/vJass/dependencies/vector.j?raw';

export const examples = [
    { name: 'Damage Engine', source: damageEngine },
    { name: 'RetroFade', source: retroFade },
    { name: 'Table', source: table },
    { name: 'Custom Projectiles', source: customProjectiles, dependencies: [vector] },
] as const;
