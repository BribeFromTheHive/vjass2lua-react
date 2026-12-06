import { useContext } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import { transcompile } from '../../parsing-modules/transcompile.ts';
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

    const convert = () => {
        if (!codeInput.trim()) {
            setStatus({ kind: 'error', message: 'Paste or enter vJASS code first.' });
            return;
        }
        if (isConverted.current && /^--Conversion by vJass2Lua/m.test(codeInput)) {
            setStatus({ kind: 'info', message: 'This code is already converted.' });
            return;
        }
        try {
            setCodeInput(transcompile(codeInput, context));
            setSourceLanguage('lua');
            setNeedsConversion(false);
            isConverted.current = true;
            setStatus({ kind: 'success', message: 'Converted to Lua.' });
        } catch (error) {
            console.error(error);
            setStatus({ kind: 'error', message: 'Conversion failed. Check the browser console for details.' });
        }
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(codeInput);
            setStatus({ kind: 'success', message: 'Copied to clipboard.' });
        } catch (error) {
            console.error(error);
            setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
        }
    };

    return (
        <div className="button-container">
            <div className="button-row">
                {(
                    [
                        {
                            text: 'Convert to Lua',
                            clickHandler: convert,
                        },
                        {
                            text: 'Revert to vJass',
                            clickHandler: () => {
                                if (
                                    isConverted.current &&
                                    prevText.current !== codeInput
                                ) {
                                    isConverted.current = false;
                                    setCodeInput(prevText.current);
                                    setSourceLanguage('jass');
                                    setNeedsConversion(false);
                                }
                            },
                        },
                        {
                            text: 'Add //! zinc wrapper',
                            clickHandler: () => {
                                setCodeInput(`//! zinc\n${codeInput}\n//! endzinc`);
                                setSourceLanguage('jass');
                                setNeedsConversion(true);
                            },
                        },
                        {
                            text: 'Copy to Clipboard',
                            clickHandler: copy,
                        },
                    ] as const
                ).map((control, index) => (
                    <button
                        key={index}
                        className={`btn btn-primary ${
                            control.text === 'Convert to Lua' && needsConversion
                                ? 'btn-recommended'
                                : control.text === 'Revert to vJass' && sourceLanguage === 'lua'
                                ? 'btn-regress'
                                : ''
                        }`}
                        onClick={control.clickHandler}
                    >
                        {control.text}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TopButtonsComponent;
