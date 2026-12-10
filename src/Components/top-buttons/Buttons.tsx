import { useContext } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import { convertEditorSource } from '../convertEditorSource.ts';
import './buttons.css';

const TopButtonsComponent = () => {
    const context = useContext(ConfigContext);
    const {
        prevText,
        isConverted,
        codeInput,
        setCodeInput,
        setSourceLanguage,
        sourceLanguage,
        needsConversion,
        setNeedsConversion,
        setStatus,
    } = context;

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(codeInput);
            setStatus({ kind: 'success', message: 'Copied to clipboard.' });
        } catch (error) {
            console.error(error);
            setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
        }
    };

    const controls = [
        {
            text: 'Convert to Lua',
            icon: '\u21e2',
            compactLabel: 'Lua',
            title: 'Convert vJASS or Zinc to Lua',
            clickHandler: () => convertEditorSource(context),
        },
        {
            text: 'Revert to vJass',
            icon: '\u21b6',
            compactLabel: 'vJass',
            title: 'Undo the last conversion and restore vJASS',
            clickHandler: () => {
                if (isConverted.current && prevText.current !== codeInput) {
                    isConverted.current = false;
                    setCodeInput(prevText.current);
                    setSourceLanguage('jass');
                    setNeedsConversion(false);
                }
            },
        },
        {
            text: 'Add {zinc} wrapper',
            icon: '+',
            compactIcon: '{zinc}',
            compactLabel: '',
            title: 'Wrap the current source in a Zinc block',
            clickHandler: () => {
                setCodeInput(`//! zinc\n${codeInput}\n//! endzinc`);
                setSourceLanguage('jass');
                setNeedsConversion(true);
            },
        },
        {
            text: 'Copy to Clipboard',
            icon: '\u29c9',
            compactLabel: '',
            title: 'Copy the current source to the clipboard',
            clickHandler: copy,
        },
    ] as const;

    return (
        <div className="button-container">
            <div className="button-row" role="toolbar" aria-label="Source actions">
                <div className="button-group button-group-primary">
                    {controls.slice(0, 2).map((control) => (
                        <button
                            key={control.text}
                            type="button"
                            aria-label={control.text}
                            title={control.title}
                            className={`btn btn-primary ${
                            control.text === 'Convert to Lua' && needsConversion
                                ? 'btn-recommended'
                                : control.text === 'Revert to vJass' && sourceLanguage === 'lua'
                                ? 'btn-regress'
                                : ''
                            }`}
                            onClick={control.clickHandler}
                        >
                            <span className="action-icon" aria-hidden="true">{control.icon}</span>
                            <span className="action-label">{control.text}</span>
                            <span className="action-label-compact" aria-hidden="true">{control.compactLabel}</span>
                        </button>
                    ))}
                </div>
                <div className="button-group button-group-utility">
                    {controls.slice(2).map((control) => (
                        <button
                            key={control.text}
                            type="button"
                            aria-label={control.text}
                            title={control.title}
                            className={`btn btn-primary ${
                                control.text === 'Add {zinc} wrapper'
                                    ? 'btn-zinc'
                                    : control.text === 'Copy to Clipboard' ? 'btn-copy' : ''
                            }`}
                            onClick={control.clickHandler}
                        >
                            <span
                                className="action-icon"
                                aria-hidden="true"
                                data-compact-icon={'compactIcon' in control ? control.compactIcon : undefined}
                            >
                                {control.icon}
                            </span>
                            <span className="action-label">{control.text}</span>
                            <span className="action-label-compact" aria-hidden="true">{control.compactLabel}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TopButtonsComponent;
