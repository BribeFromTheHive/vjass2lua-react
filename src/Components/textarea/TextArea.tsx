import { useContext } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import MonacoEditor from '@monaco-editor/react';
import { registerJassLanguage } from '../../editor/jassLanguage.ts';
import { registerLuaLanguage } from '../../editor/luaLanguage.ts';
import { transcompile } from '../../parsing-modules/transcompile.ts';

const options = {
    selectOnLineNumbers: true,
    roundedSelection: false,
    readOnly: false,
    cursorStyle: 'line',
    ariaLabel: 'vJASS source editor',
} as const;

const EditorComponent = () => {
    const context = useContext(ConfigContext);

    return (
        <div className="editor-shell" data-testid="jass-editor" data-language={context.sourceLanguage}>
            <MonacoEditor
                width="100%"
                height="400px"
                language={context.sourceLanguage}
                theme="vs-dark"
                value={context.codeInput}
                options={options}
                beforeMount={(monacoInstance) => {
                    registerJassLanguage(monacoInstance);
                    registerLuaLanguage(monacoInstance);
                }}
                onMount={(editor) => {
                    editor.onDidChangeModelContent(() => {
                        context.setCodeInput(editor.getValue());
                        if (!context.isConverted.current && editor.getValue().trim()) {
                            context.setNeedsConversion(true);
                        }
                    });
                    editor.onDidPaste(() => {
                        if (context.isConverted.current && !context.config.autoConvert) {
                            context.isConverted.current = false;
                            context.setSourceLanguage('jass');
                        }
                        const pasted = editor.getValue();
                        if (!pasted.trim()) return;
                        if (!context.config.autoConvert) {
                            context.setNeedsConversion(true);
                            context.setStatus({ kind: 'info', message: 'Ready to convert pasted vJASS.' });
                            return;
                        }
                        try {
                            const converted = transcompile(pasted, context);
                            editor.setValue(converted);
                            context.setNeedsConversion(false);
                            context.isConverted.current = true;
                            context.setSourceLanguage('lua');
                            context.setStatus({ kind: 'success', message: 'Converted pasted vJASS to Lua.' });
                        } catch (error) {
                            console.error(error);
                            context.setStatus({ kind: 'error', message: 'Conversion failed. Check the browser console for details.' });
                        }
                    });
                }}
            />
        </div>
    );
};

export default EditorComponent;
