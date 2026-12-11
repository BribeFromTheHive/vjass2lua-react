import { useContext } from 'react';
import { ConfigContext } from '../../../ConfigContext.ts';
import { examples } from '../../../examples.ts';
import { convertEditorSource } from '../../convertEditorSource.ts';

const Examples = () => {
    const context = useContext(ConfigContext);
    return (
        <div className="example-actions">
            {examples.map((example) => (
                <button
                    key={example.name}
                    type="button"
                    className="btn btn-primary"
                    onClick={() => convertEditorSource(context, example.source,
                        'dependencies' in example ? example.dependencies : [])}
                >
                    {example.name}
                </button>
            ))}
        </div>
    );
};

export default Examples;
