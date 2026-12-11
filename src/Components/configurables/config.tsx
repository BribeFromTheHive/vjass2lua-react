import { useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './config.css';
import { configOptionKeys, configOptions } from './config.model.ts';
import { ConfigContext } from '../../ConfigContext.ts';

const Config = () => {
    const { spacing, setSpacing, config, setConfig } = useContext(ConfigContext);
    const [isOpen, setIsOpen] = useState(false);
    const closeButton = useRef<HTMLButtonElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        const triggerElement = trigger.current;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', handleKeyDown, true);
        closeButton.current?.focus();
        return () => {
            document.removeEventListener('keydown', handleKeyDown, true);
            triggerElement?.focus();
        };
    }, [isOpen]);

    return (
        <>
            <button
                ref={trigger}
                type="button"
                className="config-trigger"
                aria-label="Open editor options"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                title="Editor options"
                onClick={() => setIsOpen(true)}
            >
                <span className="config-icon" aria-hidden="true">&#9881;</span>
            </button>
            {isOpen && createPortal(
                <div
                    className="config-modal-backdrop"
                    role="presentation"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setIsOpen(false);
                    }}
                >
                    <section
                        className="config-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="editor-options-title"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <header className="config-modal-header">
                            <div>
                                <div className="config-modal-kicker">Configurables</div>
                                <h2 id="editor-options-title">Editor options</h2>
                            </div>
                            <button
                                ref={closeButton}
                                type="button"
                                className="config-modal-close"
                                aria-label="Close editor options"
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </header>
                        <div className="config-panel">
                            <label className="config-label config-spacing-row">
                                <span className="spacing-text">Spacing:</span>
                                <select
                                    value={spacing}
                                    onChange={(event) => setSpacing(Number(event.target.value))}
                                    name="spacing"
                                    className="custom-select"
                                >
                                    {[2, 3, 4, 6, 8].map((value) => (
                                        <option key={value} value={value}>{value}</option>
                                    ))}
                                </select>
                            </label>
                            {configOptionKeys.map((key) => (
                                <label className={'form-check' + (key === 'useAlias' ? ' form-check-suboption' : '')} key={key}>
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={config[key]}
                                        disabled={key === 'useAlias' && !config.includeEmmy}
                                        onChange={() => setConfig((previous) => ({
                                            ...previous,
                                            [key]: !previous[key],
                                        }))}
                                    />
                                    <span className="form-check-label option-label">
                                        {configOptions[key].label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </section>
                </div>,
                document.body,
            )}
        </>
    );
};

export default Config;
