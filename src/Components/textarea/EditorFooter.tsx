import { useContext } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import '../top-buttons/buttons.css';

const EditorFooter = () => {
    const { status, setFocusLine } = useContext(ConfigContext);

    return (
        <div className="editor-footer">
            <div className={`status-message status-${status.kind}`} role="status" aria-live="polite">
                {status.message}
                {status.lines?.length ? (
                    <button
                        type="button"
                        className="status-diagnostic-link"
                        onClick={() => setFocusLine(status.lines?.[0])}
                    >
                        View problematic line{status.lines.length > 1 ? 's' : ''} ({status.lines.join(', ')})
                    </button>
                ) : null}
            </div>
        </div>
    );
};

export default EditorFooter;
