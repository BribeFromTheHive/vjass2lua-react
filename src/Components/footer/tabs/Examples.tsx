import { useContext } from 'react';
import { ConfigContext } from '../../../ConfigContext.ts';
import { examples } from '../../../examples.ts';
import { convertEditorSource } from '../../convertEditorSource.ts';

const exampleDetails: Record<string, { description: string; resourceUrl?: string }> = {
    'Damage Engine': {
        description: 'One of vJASS’s best-known systems. Detect and modify damage events through a mature framework used by GUI triggers and vJASS resources.',
        resourceUrl: 'https://www.hiveworkshop.com/threads/damage-engine-5-a-0-0.201016/',
    },
    RetroFade: { description: 'A compact Zinc example to compare brace syntax with Lua.' },
    Table: {
        description: 'A long-standing staple in vJASS maps. It provides shared hashtable-backed storage with typed access and a rich multi-dimensional API.',
        resourceUrl: 'https://www.hiveworkshop.com/threads/lua-vjass-new-table.188084/',
    },
    'Custom Projectiles': {
        description: 'Berb’s classic vJASS projectile system. It requires Vector, demonstrating how dependencies join the same conversion.',
        resourceUrl: 'https://www.hiveworkshop.com/threads/system-custom-projectiles.162121/',
    },
};

const Examples = () => {
    const context = useContext(ConfigContext);
    return (
        <div className="examples-panel">
            <div className="examples-heading">
                <div>
                    <span className="guide-eyebrow">START WITH A SAMPLE</span>
                    <h2>Explore a translation</h2>
                </div>
                <p>Examples open in their own source tabs and convert into matching Lua output tabs.</p>
            </div>
            <div className="example-actions">
            {examples.map((example) => (
                <article className="example-card" key={example.name}>
                    <div className="example-card-heading">
                        <span className="example-kind">{'dependencies' in example ? 'vJASS · DEPENDENCY' : example.name === 'RetroFade' ? 'ZINC' : 'vJASS'}</span>
                        <span className="example-index">{String(examples.indexOf(example) + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{example.name}</h3>
                    <p>{exampleDetails[example.name].description}</p>
                    {exampleDetails[example.name].resourceUrl && <a className="example-reference"
                        href={exampleDetails[example.name].resourceUrl} target="_blank" rel="noreferrer">
                        HiveWorkshop resource <span aria-hidden="true">↗</span>
                    </a>}
                    <button type="button" className="example-open" aria-label={`Open ${example.name} example`} onClick={() => convertEditorSource(context, example.source,
                        'dependencies' in example ? example.dependencies : [])}>
                        <span>Open example</span><span aria-hidden="true">→</span>
                    </button>
                </article>
            ))}
            </div>
        </div>
    );
};

export default Examples;
