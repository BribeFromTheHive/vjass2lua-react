import { useContext } from 'react';
import { ConfigContext } from '../../../ConfigContext.ts';
import { examples } from '../../../examples.ts';
import { convertEditorSource } from '../../convertEditorSource.ts';

const Examples = () => {
    const context = useContext(ConfigContext);
    return (
        <div className="example-actions">
            {examples.map(({ name, source }) => (
                <button
                    key={name}
                    type="button"
                    className="btn btn-primary"
                    onClick={() => convertEditorSource(context, source, name)}
                >
                    {name}
                </button>
            ))}
        </div>
    );
};

export default Examples;
