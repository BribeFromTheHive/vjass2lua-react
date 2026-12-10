import type { ConfigContextType } from '../ConfigContext.ts';
import { isGeneratedLua, transcompile } from '../parsing-modules/transcompile.ts';
import { diagnosticLines } from '../parsing-modules/diagnostics.ts';

export const convertEditorSource = (context: ConfigContextType, source = context.codeInput, exampleName?: string) => {
    const { prevText, isConverted, setCodeInput, setSourceLanguage, setNeedsConversion, setStatus } = context;
    if (!source.trim()) {
        setStatus({ kind: 'error', message: 'Paste or enter vJASS code first.' });
        return;
    }
    if (isGeneratedLua(source)) {
        setSourceLanguage('lua');
        setNeedsConversion(false);
        setStatus({ kind: 'info', message: 'This code is already converted.' });
        return;
    }
    const previousSource = prevText.current;
    const wasConverted = isConverted.current;
    try {
        const converted = transcompile(source, context);
        if (converted === source) {
            prevText.current = previousSource;
            isConverted.current = wasConverted;
            setStatus({
                kind: 'info',
                message: 'Advanced Zinc was detected but could not be lowered to Lua yet.',
            });
            return;
        }
        setCodeInput(converted);
        setSourceLanguage('lua');
        setNeedsConversion(false);
        isConverted.current = true;
        setStatus({ kind: 'success', message: exampleName ? `Converted ${exampleName} to Lua.` : 'Converted to Lua.' });
    } catch (error) {
        prevText.current = previousSource;
        isConverted.current = wasConverted;
        console.error(error);
        const message = error instanceof Error
            ? error.message
            : 'Conversion failed. Check the browser console for details.';
        setStatus({
            kind: 'error',
            message: exampleName ? `Could not convert ${exampleName}: ${message}` : message,
            lines: diagnosticLines([message]),
        });
    }
};
