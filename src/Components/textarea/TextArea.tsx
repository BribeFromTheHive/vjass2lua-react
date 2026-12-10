import { useContext, useEffect, useRef } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import MonacoEditor from '@monaco-editor/react';
import { registerJassLanguage } from '../../editor/jassLanguage.ts';
import { registerLuaLanguage } from '../../editor/luaLanguage.ts';
import { isGeneratedLua, transcompile } from '../../parsing-modules/transcompile.ts';
import { compileSource } from '../../parsing-modules/compiler.ts';
import { diagnosticLines } from '../../parsing-modules/diagnostics.ts';

const diagnosticsToMarkers = (
    diagnostics: string[] | undefined,
    monacoInstance: typeof import('monaco-editor'),
) =>
    (diagnostics ?? []).map((message) => {
        const line = Number(message.match(/line\s+(\d+)/i)?.[1] ?? 1);
        return {
            startLineNumber: line,
            startColumn: 1,
            endLineNumber: line,
            endColumn: 1,
            message,
            severity: monacoInstance.MarkerSeverity.Error,
        };
    });

const options = {
    selectOnLineNumbers: true,
    roundedSelection: false,
    readOnly: false,
    cursorStyle: 'line',
    automaticLayout: true,
} as const;

const EditorComponent = () => {
    const context = useContext(ConfigContext);
    const editorRef = useRef<{
        revealLineInCenter: (lineNumber: number) => void;
        setPosition: (position: { lineNumber: number; column: number }) => void;
        focus: () => void;
    } | null>(null);

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor || !context.focusLine) return;
        editor.revealLineInCenter(context.focusLine);
        editor.setPosition({ lineNumber: context.focusLine, column: 1 });
        editor.focus();
    }, [context.focusLine]);

    return (
        <div className="editor-shell" data-testid="jass-editor" data-language={context.sourceLanguage}>
            <MonacoEditor
                width="100%"
                height="100%"
                language={context.sourceLanguage}
                theme="vs-dark"
                value={context.codeInput}
                options={{ ...options, ariaLabel: context.sourceLanguage === 'lua' ? 'Lua source editor' : 'vJASS source editor' }}
                beforeMount={(monacoInstance) => {
                    registerJassLanguage(monacoInstance);
                    registerLuaLanguage(monacoInstance);
                }}
                onMount={(editor, monacoInstance) => {
                    editorRef.current = editor;
                    const updateDiagnostics = (source: string) => {
                        const model = editor.getModel();
                        if (!model) return;
                        if (model.getLanguageId() === 'lua' || isGeneratedLua(source)) {
                            monacoInstance.editor.setModelMarkers(model, 'vjass2lua', []);
                            return;
                        }
                        const result = compileSource(source, {
                            spacing: context.spacing,
                            useAlias: context.config.useAlias,
                        });
                        monacoInstance.editor.setModelMarkers(
                            model,
                            'vjass2lua',
                            diagnosticsToMarkers(
                                result.fatalDiagnostics ?? result.diagnostics,
                                monacoInstance,
                            ),
                        );
                    };

                    updateDiagnostics(editor.getValue());
                    editor.onDidChangeModelLanguage(() => updateDiagnostics(editor.getValue()));
                    editor.onDidChangeModelContent(() => {
                        const source = editor.getValue();
                        context.setCodeInput(source);
                        updateDiagnostics(source);
                        if (!context.isConverted.current && source.trim()) {
                            context.setNeedsConversion(true);
                        }
                    });
                    editor.onDidPaste(() => {
                        const pasted = editor.getValue();
                        if (isGeneratedLua(pasted)) {
                            context.isConverted.current = false;
                            context.setSourceLanguage('lua');
                            context.setNeedsConversion(false);
                            context.setStatus({ kind: 'info', message: 'Pasted converted Lua.' });
                            return;
                        }
                        if (context.isConverted.current && !context.config.autoConvert) {
                            context.isConverted.current = false;
                            context.setSourceLanguage('jass');
                        }
                        updateDiagnostics(pasted);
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
                            const message = error instanceof Error
                                ? error.message
                                : 'Conversion failed. Check the browser console for details.';
                            context.setStatus({
                                kind: 'error',
                                message,
                                lines: diagnosticLines([message]),
                            });
                        }
                    });
                }}
            />
        </div>
    );
};

export default EditorComponent;
