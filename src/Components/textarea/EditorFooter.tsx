import { useContext } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import '../top-buttons/buttons.css';

const EditorFooter = () => {
    const {
        codeInput,
        setNeedsConversion,
        setSourceLanguage,
        sourceLanguage,
        status,
    } = useContext(ConfigContext);

    return (
        <div className="editor-footer">
            <div className={`status-message status-${status.kind}`} role="status" aria-live="polite">
                {status.message}
            </div>
            <button
                type="button"
                className={`mode-indicator mode-${sourceLanguage}`}
                aria-label="Change source mode"
                aria-pressed={sourceLanguage === 'lua'}
                title="Click to switch syntax highlighting"
                onClick={() => {
                    const nextLanguage = sourceLanguage === 'jass' ? 'lua' : 'jass';
                    setSourceLanguage(nextLanguage);
                    setNeedsConversion(nextLanguage === 'jass' && Boolean(codeInput.trim()));
                }}
            >
                <span className="mode-indicator-label">Source mode</span>
                <span className="mode-indicator-value">
                    {sourceLanguage === 'lua' ? 'Lua' : 'vJASS'}
                </span>
            </button>
        </div>
    );
};

export default EditorFooter;
