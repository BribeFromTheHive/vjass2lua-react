import { useContext, useEffect, useRef, type MutableRefObject } from 'react';
import EditorTabs from './EditorTabs.tsx';
import EditorFooter from './EditorFooter.tsx';
import { ConfigContext, type EditorTab } from '../../ConfigContext.ts';
import MonacoEditor from '@monaco-editor/react';
import { getJassBuiltinFunctionRanges, getJassClosingKeywordOutdentEdit, registerJassLanguage } from '../../editor/jassLanguage.ts';
import { getLuaBuiltinRanges, registerLuaLanguage } from '../../editor/luaLanguage.ts';
import { isGeneratedLua } from '../../parsing-modules/transcompile.ts';
import { compileSource } from '../../parsing-modules/compiler.ts';
import { detectSourceKind } from '../../parsing-modules/sourceKind.ts';
import { convertEditorSource } from '../convertEditorSource.ts';
import { alignSourceLines, type SourceAlignment } from '../../editor/sourceAlignment.ts';
import './editorTabs.css';

type ScrollLink = {
    jass?: import('monaco-editor').editor.IStandaloneCodeEditor;
    lua?: import('monaco-editor').editor.IStandaloneCodeEditor;
    syncing: boolean;
    alignment?: SourceAlignment;
};

const options = { selectOnLineNumbers: true, roundedSelection: false, readOnly: false,
    cursorStyle: 'line', automaticLayout: true, autoIndent: 'full', formatOnType: true, tabSize: 4,
    insertSpaces: true, detectIndentation: false, tabFocusMode: false } as const;

function EditorPane({ language, tab, scrollLink }: { language: EditorTab['language']; tab?: EditorTab; scrollLink: MutableRefObject<ScrollLink> }) {
    const context = useContext(ConfigContext);
    const currentContext = useRef(context);
    currentContext.current = context;
    const editorRef = useRef<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
    const conversionTimer = useRef<number>();
    const editorLanguage = language === 'lua' ? 'lua' : 'jass';
    const content = language === 'lua' ? tab?.source ?? '' : context.codeInput;
    useEffect(() => {
        if (language === 'jass' && editorRef.current && context.focusLine) {
            editorRef.current.revealLineInCenter(context.focusLine);
            editorRef.current.setPosition({ lineNumber: context.focusLine, column: 1 });
            editorRef.current.focus();
        }
    }, [context.focusLine, language]);
    useEffect(() => () => window.clearTimeout(conversionTimer.current), []);
    return <section className={'editor-pane editor-pane-' + language} aria-label={language === 'lua' ? 'Lua editor' : 'vJASS editor'}>
        <div className="editor-pane-heading">
            <div className={'source-mode-label source-mode-' + language}>
                <span className="source-mode-dot" aria-hidden="true" />
                <span>{language === 'lua' ? 'Lua Output' : 'vJass Source'}</span>
            </div>
        </div>
        <EditorTabs language={language} />
        <div className="editor-shell" data-testid={language === 'lua' ? 'lua-editor' : 'jass-editor'} data-language={editorLanguage}>
            <div className="editor-mount">
                <MonacoEditor width="100%" height="100%" language={editorLanguage}
                    path={`file:///workspace/${language}/${tab?.id ?? (language === 'lua' ? 'empty' : context.activeTabId)}`}
                    theme={language === 'lua' ? 'vs-dark' : 'vjass-dark'} value={content}
                    options={{ ...options, readOnly: language === 'lua', ariaLabel: language === 'lua' ? 'Lua source editor' : 'vJASS source editor' }}
                    beforeMount={(monaco) => { registerJassLanguage(monaco); registerLuaLanguage(monaco); }}
                    onMount={(editor, monaco) => {
                        editorRef.current = editor;
                        let apiDecorationIds: string[] = [];
                        const updateApiHighlights = () => {
                            const model = editor.getModel();
                            if (!model) return;
                            const source = model.getValue();
                            const ranges = language === 'jass' ? getJassBuiltinFunctionRanges(source) : getLuaBuiltinRanges(source);
                            apiDecorationIds = editor.deltaDecorations(apiDecorationIds, ranges.map(({ start, end, kind }) => {
                                const startPosition = model.getPositionAt(start);
                                const endPosition = model.getPositionAt(end);
                                return {
                                    range: new monaco.Range(startPosition.lineNumber, startPosition.column, endPosition.lineNumber, endPosition.column),
                                    options: { inlineClassName: kind === 'common' ? 'api-common-native'
                                        : kind === 'blizzard' ? 'api-blizzard-function' : 'lua-builtin-global' },
                                };
                            }));
                        };
                        updateApiHighlights();
                        if (language === 'jass') scrollLink.current.jass = editor;
                        else scrollLink.current.lua = editor;
                        editor.onDidScrollChange((event) => {
                            const link = scrollLink.current;
                            if (link.syncing) return;
                            const peer = language === 'jass' ? link.lua : link.jass;
                            if (!peer) return;
                            link.syncing = true;
                            try {
                                const visibleRange = editor.getVisibleRanges()[0];
                                const line = visibleRange
                                    ? Math.round((visibleRange.startLineNumber + visibleRange.endLineNumber) / 2)
                                    : 1;
                                const mapping = language === 'jass' ? link.alignment?.sourceToOutput : link.alignment?.outputToSource;
                                const mappedLine = mapping?.[line - 1] ?? line;
                                // Align the viewport center. Matching only the first
                                // visible line drifts whenever conversion adds or removes
                                // rows farther down the visible region (for example Emmy
                                // annotations before a DamageEngine method).
                                const lineOffset = event.scrollTop - editor.getTopForLineNumber(line);
                                const maxVertical = Math.max(0, peer.getScrollHeight() - peer.getLayoutInfo().height);
                                const mappedScrollTop = Math.min(maxVertical, Math.max(0, peer.getTopForLineNumber(mappedLine) + lineOffset));
                                if (Math.abs(peer.getScrollTop() - mappedScrollTop) > 1) peer.setScrollTop(mappedScrollTop);

                                const currentMaxHorizontal = Math.max(0, editor.getScrollWidth() - editor.getLayoutInfo().width);
                                const peerMaxHorizontal = Math.max(0, peer.getScrollWidth() - peer.getLayoutInfo().width);
                                const syncHorizontal = () => {
                                    link.syncing = true;
                                    try {
                                        peer.layout();
                                        const maxHorizontal = Math.max(0, peer.getScrollWidth() - peer.getLayoutInfo().width);
                                        const mappedScrollLeft = Math.min(event.scrollLeft, maxHorizontal);
                                        if (Math.abs(peer.getScrollLeft() - mappedScrollLeft) > 1) peer.setScrollLeft(mappedScrollLeft);
                                    } finally {
                                        link.syncing = false;
                                    }
                                };
                                if (currentMaxHorizontal > 0 && peerMaxHorizontal === 0) window.requestAnimationFrame(syncHorizontal);
                                else syncHorizontal();
                            } finally {
                                link.syncing = false;
                            }
                        });
                        const updateDiagnostics = (source: string) => {
                            const model = editor.getModel();
                            if (!model) return;
                            if (language === 'lua' || isGeneratedLua(source) || detectSourceKind(source) === 'lua') {
                                monaco.editor.setModelMarkers(model, 'vjass2lua', []); return;
                            }
                            const ctx = currentContext.current;
                            const result = compileSource(source, { spacing: ctx.spacing, useAlias: ctx.config.useAlias },
                                ctx.tabs.filter((t) => t.id !== ctx.activeTabId && !t.sourceTabId).map((t) => t.source));
                            monaco.editor.setModelMarkers(model, 'vjass2lua', (result.fatalDiagnostics ?? result.diagnostics ?? []).map((message) => {
                                const line = Number(message.match(/line\s+(\d+)/i)?.[1] ?? 1);
                                return { startLineNumber: line, startColumn: 1, endLineNumber: line, endColumn: 1,
                                    message, severity: monaco.MarkerSeverity.Error };
                            }));
                        };
                        updateDiagnostics(editor.getValue());
                        editor.onDidChangeModelContent((change) => {
                            updateApiHighlights();
                            if (change.isFlush) return;
                            if (language === 'jass' && change.changes.some(({ text }) => /[ndteyspf]$/iu.test(text))) {
                                window.requestAnimationFrame(() => {
                                    const position = editor.getPosition();
                                    const model = editor.getModel();
                                    if (!position || !model) return;
                                    const edit = getJassClosingKeywordOutdentEdit(monaco, model, position.lineNumber);
                                    if (edit) editor.executeEdits('vjass-mobile-outdent', [edit]);
                                });
                            }
                            if (language === 'jass' && change.changes.some(({ text }) => text === '}')) {
                                const position = editor.getPosition();
                                const model = editor.getModel();
                                if (position && model && /^\s*\}\s*$/u.test(model.getLineContent(position.lineNumber)) &&
                                    model.getLineFirstNonWhitespaceColumn(position.lineNumber) > 1) {
                                    editor.trigger('electric-outdent', 'editor.action.outdentLines', null);
                                }
                            }
                            const source = editor.getValue(); updateDiagnostics(source);
                            const ctx = currentContext.current;
                            if (language === 'jass' && source !== ctx.codeInput) {
                                ctx.setCodeInput(source);
                                const activeTab = ctx.tabs.find((item) => item.id === ctx.activeTabId);
                                const output = ctx.tabs.find((item) => item.sourceTabId === activeTab?.id && item.name === activeTab?.name);
                                ctx.setNeedsConversion(Boolean(source.trim()) && !isGeneratedLua(source) &&
                                    output?.sourceSnapshot?.replace(/\r\n?/gu, '\n') !== source.replace(/\r\n?/gu, '\n') && ctx.sourceLanguage === 'jass');
                                window.clearTimeout(conversionTimer.current);
                                if (ctx.conversionMode === 'automatic' && source.trim() && !isGeneratedLua(source)) {
                                    conversionTimer.current = window.setTimeout(() => {
                                        const latest = currentContext.current;
                                        if (latest.conversionMode === 'automatic') {
                                            convertEditorSource(latest, undefined, undefined, { automatic: true });
                                        }
                                    }, 600);
                                }
                            }
                        });
                        if (language === 'jass') editor.onDidPaste(() => {
                            const ctx = currentContext.current;
                            const pasted = editor.getValue();
                            if (isGeneratedLua(pasted) || detectSourceKind(pasted) === 'lua') {
                                ctx.setSourceLanguage('lua'); ctx.setNeedsConversion(false);
                                ctx.setStatus({ kind: 'info', message: 'Pasted Lua.' }); return;
                            }
                            ctx.setSourceLanguage('jass'); updateDiagnostics(pasted);
                            if (!pasted.trim()) return;
                            ctx.beginAutoOutputSession(ctx.activeTabId);
                            if (ctx.conversionMode === 'paste-copy') {
                                window.clearTimeout(conversionTimer.current);
                                convertEditorSource(ctx, pasted, undefined, {
                                    automatic: true,
                                    pasteSession: true,
                                    copy: ctx.conversionMode === 'paste-copy',
                                });
                            }
                        });
                    }} />
            </div>
        </div>
    </section>;
}

export default function TextAreaComponent() {
    const context = useContext(ConfigContext);
    const scrollLink = useRef<ScrollLink>({ syncing: false });
    const sourceTab = context.tabs.find((tab) => tab.id === context.activeTabId && tab.language === 'jass');
    const luaTabs = context.tabs.filter((tab) => tab.language === 'lua');
    const luaTab = luaTabs.find((tab) => tab.id === context.activeLuaTabId) ?? luaTabs[0];
    const sourceText = sourceTab?.source;
    const outputText = luaTab?.source;
    useEffect(() => {
        scrollLink.current.alignment = sourceText !== undefined && outputText !== undefined
            ? alignSourceLines(sourceText, outputText)
            : undefined;
    }, [sourceText, outputText]);
    useEffect(() => {
        if (luaTab && luaTab.id !== context.activeLuaTabId) context.activateLuaTab(luaTab.id);
    }, [luaTab, context]);
    return <div className="editor-workspace">
        <div className="source-pane-column">
            <EditorPane language="jass" tab={sourceTab} scrollLink={scrollLink} />
            <EditorFooter placement="source" />
        </div>
        <EditorPane language="lua" tab={luaTab} scrollLink={scrollLink} />
    </div>;
}
