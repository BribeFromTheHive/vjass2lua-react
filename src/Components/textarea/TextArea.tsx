import { useCallback, useContext, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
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
    expectedVertical?: { editor: import('monaco-editor').editor.IStandaloneCodeEditor; top: number };
    ignoreVerticalFor?: import('monaco-editor').editor.IStandaloneCodeEditor;
};

const options = { selectOnLineNumbers: true, roundedSelection: false, readOnly: false,
    cursorStyle: 'line', automaticLayout: true, autoIndent: 'full', formatOnType: true, tabSize: 4,
    insertSpaces: true, detectIndentation: false, tabFocusMode: false } as const;

function EditorPane({ language, tab, scrollLink, alignment }: { language: EditorTab['language']; tab?: EditorTab; scrollLink: MutableRefObject<ScrollLink>; alignment?: SourceAlignment }) {
    const context = useContext(ConfigContext);
    const currentContext = useRef(context);
    currentContext.current = context;
    const [semanticMarkers, setSemanticMarkers] = useState<Array<{ id: string; kind: string; top: number; height: number; name: string }>>([]);
    const alignmentRef = useRef(alignment);
    alignmentRef.current = alignment;
    const editorRef = useRef<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
    const conversionTimer = useRef<number>();
    const editorLanguage = language === 'lua' ? 'lua' : 'jass';
    const compactEditor = navigator.maxTouchPoints > 0 || window.matchMedia('(max-width: 700px)').matches;
    const content = language === 'lua' ? tab?.source ?? '' : context.codeInput;
    const updateSemanticMarkers = useCallback(() => {
        const editor = editorRef.current;
        if (!editor) return;
        const ranges = (alignmentRef.current?.semanticRanges ?? []).filter((range) =>
            language === 'lua' ? range.outputMarker !== false : range.sourceMarker !== false,
        );
        const viewportHeight = editor.getLayoutInfo().height;
        const visibleMarkers = ranges.map((range) => {
            const anchorLine = language === 'lua' ? range.outputAnchorLine : range.sourceAnchorLine;
            const startLine = language === 'lua'
                ? range.outputMarkerStartLine ?? anchorLine ?? range.outputStartLine
                : range.sourceMarkerStartLine ?? anchorLine ?? range.sourceStartLine;
            const endLine = language === 'lua'
                ? range.outputMarkerEndLine ?? anchorLine ?? range.outputEndLine
                : range.sourceMarkerEndLine ?? anchorLine ?? range.sourceEndLine;
            const lineElement = editor.getDomNode()?.querySelector<HTMLElement>('.view-line');
            const lineHeight = Number.parseFloat(lineElement ? window.getComputedStyle(lineElement).lineHeight : '') || 19;
            const top = editor.getTopForLineNumber(startLine) - editor.getScrollTop();
            const height = lineHeight * Math.max(1, endLine - startLine + 1);
            return { id: range.id, kind: range.kind, top, height, name: range.name };
        }).filter((marker) => marker.top + marker.height >= -viewportHeight && marker.top <= viewportHeight * 2);
        setSemanticMarkers((previous) => {
            if (previous.length === visibleMarkers.length && previous.every((marker, index) => {
                const next = visibleMarkers[index];
                return marker.id === next.id && marker.kind === next.kind && Math.abs(marker.top - next.top) < 1 && Math.abs(marker.height - next.height) < 1;
            })) return previous;
            return visibleMarkers;
        });
    }, [language]);
    useEffect(() => {
        if (!editorRef.current) return;
        const frame = window.requestAnimationFrame(updateSemanticMarkers);
        return () => window.cancelAnimationFrame(frame);
    }, [alignment, content, language, updateSemanticMarkers]);
    useEffect(() => {
        if (language !== 'jass' || !context.focusLine) return;
        if (editorRef.current) {
            editorRef.current.revealLineInCenter(context.focusLine);
            editorRef.current.setPosition({ lineNumber: context.focusLine, column: 1 });
            editorRef.current.focus();
        }
    }, [content, context.focusLine, language]);
    useEffect(() => () => window.clearTimeout(conversionTimer.current), []);
    const updateSource = (source: string) => {
        const ctx = currentContext.current;
        if (language !== 'jass' || source === ctx.codeInput) return;
        ctx.setCodeInput(source);
        const activeTab = ctx.tabs.find((item) => item.id === ctx.activeTabId);
        const output = ctx.tabs.find((item) => item.sourceTabId === activeTab?.id && item.name === activeTab?.name);
        ctx.setNeedsConversion(Boolean(source.trim()) && !isGeneratedLua(source) &&
            output?.sourceSnapshot?.replace(/\r\n?/gu, '\n') !== source.replace(/\r\n?/gu, '\n') && ctx.sourceLanguage === 'jass');
        window.clearTimeout(conversionTimer.current);
        if (ctx.conversionMode === 'automatic' && source.trim() && !isGeneratedLua(source)) {
            conversionTimer.current = window.setTimeout(() => {
                const latest = currentContext.current;
                if (latest.conversionMode === 'automatic') convertEditorSource(latest, undefined, undefined, { automatic: true });
            }, 600);
        }
    };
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
                    options={{ ...options, contextmenu: true, readOnly: language === 'lua', wordWrap: 'off',
                        fontSize: compactEditor ? 16 : 14,
                        minimap: { enabled: !compactEditor },
                        overviewRulerLanes: compactEditor ? 0 : 3,
                        scrollbar: {
                            vertical: compactEditor ? 'visible' : 'auto',
                            verticalScrollbarSize: compactEditor ? 16 : 14,
                        },
                        ariaLabel: language === 'lua' ? 'Lua source editor' : 'vJASS source editor' }}
                    beforeMount={(monaco) => { registerJassLanguage(monaco); registerLuaLanguage(monaco); }}
                    onMount={(editor, monaco) => {
                        editorRef.current = editor;
                        updateSemanticMarkers();
                        const editorNode = editor.getDomNode();
                        let verticalTouchDrag: { startY: number; startThumbTop: number; thumbTravel: number; maxScrollTop: number } | undefined;
                        const onVerticalScrollbarTouchStart = (event: TouchEvent) => {
                            const target = event.target;
                            if (!(target instanceof Element) || !editorNode?.contains(target)) return;
                            const touch = event.touches[0];
                            if (!touch) return;
                            const scrollbar = target.closest<HTMLElement>('.scrollbar.vertical:not(.invisible)') ??
                                [...editorNode.querySelectorAll<HTMLElement>('.scrollbar.vertical')].find((candidate) => {
                                    if (candidate.classList.contains('invisible')) return false;
                                    const bounds = candidate.getBoundingClientRect();
                                    return touch.clientX >= bounds.left && touch.clientX <= bounds.right &&
                                        touch.clientY >= bounds.top && touch.clientY <= bounds.bottom;
                                });
                            const slider = scrollbar?.querySelector<HTMLElement>('.slider');
                            if (!slider || !scrollbar) return;
                            const trackBounds = scrollbar.getBoundingClientRect();
                            const thumbBounds = slider.getBoundingClientRect();
                            const thumbTravel = Math.max(0, trackBounds.height - thumbBounds.height);
                            const maxScrollTop = Math.max(0, editor.getScrollHeight() - editor.getLayoutInfo().height);
                            if (!thumbTravel || !maxScrollTop) return;
                            verticalTouchDrag = {
                                startY: touch.clientY,
                                startThumbTop: thumbBounds.top - trackBounds.top,
                                thumbTravel,
                                maxScrollTop,
                            };
                        };
                        const onVerticalScrollbarTouchMove = (event: TouchEvent) => {
                            const drag = verticalTouchDrag;
                            const touch = event.touches[0];
                            if (!drag || !touch) return;
                            event.preventDefault();
                            event.stopImmediatePropagation();
                            const thumbTop = Math.min(drag.thumbTravel, Math.max(0, drag.startThumbTop + touch.clientY - drag.startY));
                            editor.setScrollTop(thumbTop / drag.thumbTravel * drag.maxScrollTop);
                        };
                        const endVerticalScrollbarTouch = () => { verticalTouchDrag = undefined; };
                        if (editorNode) {
                            document.addEventListener('touchstart', onVerticalScrollbarTouchStart, { capture: true, passive: true });
                            document.addEventListener('touchmove', onVerticalScrollbarTouchMove, { capture: true, passive: false });
                            document.addEventListener('touchend', endVerticalScrollbarTouch, true);
                            document.addEventListener('touchcancel', endVerticalScrollbarTouch, true);
                            editor.onDidDispose(() => {
                                document.removeEventListener('touchstart', onVerticalScrollbarTouchStart, true);
                                document.removeEventListener('touchmove', onVerticalScrollbarTouchMove, true);
                                document.removeEventListener('touchend', endVerticalScrollbarTouch, true);
                                document.removeEventListener('touchcancel', endVerticalScrollbarTouch, true);
                            });
                        }
                        editor.onDidLayoutChange(updateSemanticMarkers);
                        editor.onDidChangeConfiguration(updateSemanticMarkers);
                        editor.onDidScrollChange(updateSemanticMarkers);
                        editor.onDidChangeModelContent(() => window.requestAnimationFrame(updateSemanticMarkers));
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
                        const syncVerticalFrom = (
                            sourceEditor: import('monaco-editor').editor.IStandaloneCodeEditor,
                            targetEditor: import('monaco-editor').editor.IStandaloneCodeEditor,
                            sourceLanguage: 'jass' | 'lua',
                            sourceScrollTop: number,
                        ) => {
                            const link = scrollLink.current;
                            const visibleRange = sourceEditor.getVisibleRanges()[0];
                            if (!visibleRange || !link.alignment) return;
                            const viewportCenterLine = Math.round((visibleRange.startLineNumber + visibleRange.endLineNumber) / 2);
                            const semanticAnchor = link.alignment.semanticAnchors
                                .filter((anchor) => {
                                    const line = sourceLanguage === 'jass' ? anchor.sourceLine : anchor.outputLine;
                                    return line >= visibleRange.startLineNumber && line <= visibleRange.endLineNumber;
                                })
                                .sort((left, right) => Math.abs((sourceLanguage === 'jass' ? left.sourceLine : left.outputLine) - viewportCenterLine) -
                                    Math.abs((sourceLanguage === 'jass' ? right.sourceLine : right.outputLine) - viewportCenterLine))[0];
                            const semanticAnchorTolerance = Math.max(3, Math.floor((visibleRange.endLineNumber - visibleRange.startLineNumber) / 4));
                            const nearbyAnchor = semanticAnchor && Math.abs(
                                (sourceLanguage === 'jass' ? semanticAnchor.sourceLine : semanticAnchor.outputLine) - viewportCenterLine,
                            ) <= semanticAnchorTolerance ? semanticAnchor : undefined;
                            const sourceLine = nearbyAnchor
                                ? sourceLanguage === 'jass' ? nearbyAnchor.sourceLine : nearbyAnchor.outputLine
                                : viewportCenterLine;
                            const mapping = sourceLanguage === 'jass' ? link.alignment.sourceToOutput : link.alignment.outputToSource;
                            const targetLine = nearbyAnchor
                                ? sourceLanguage === 'jass' ? nearbyAnchor.outputLine : nearbyAnchor.sourceLine
                                : mapping[sourceLine - 1] ?? sourceLine;
                            if (targetLine > (targetEditor.getModel()?.getLineCount() ?? 0)) return;
                            const lineOffset = sourceScrollTop - sourceEditor.getTopForLineNumber(sourceLine);
                            const maxVertical = Math.max(0, targetEditor.getScrollHeight() - targetEditor.getLayoutInfo().height);
                            const targetScrollTop = Math.min(maxVertical, Math.max(0, targetEditor.getTopForLineNumber(targetLine) + lineOffset));
                            if (Math.abs(targetEditor.getScrollTop() - targetScrollTop) > 1) {
                                link.expectedVertical = { editor: targetEditor, top: targetScrollTop };
                                targetEditor.setScrollTop(targetScrollTop);
                            }
                        };
                        const syncHorizontalFrom = (
                            sourceEditor: import('monaco-editor').editor.IStandaloneCodeEditor,
                            targetEditor: import('monaco-editor').editor.IStandaloneCodeEditor,
                        ) => {
                            const link = scrollLink.current;
                            const sourceMax = Math.max(0, sourceEditor.getScrollWidth() - sourceEditor.getLayoutInfo().width);
                            if (sourceMax <= 0) return;
                            targetEditor.layout();
                            const targetMax = Math.max(0, targetEditor.getScrollWidth() - targetEditor.getLayoutInfo().width);
                            const targetLeft = Math.min(sourceEditor.getScrollLeft(), targetMax);
                            if (Math.abs(targetEditor.getScrollLeft() - targetLeft) > 1) {
                                link.syncing = true;
                                try {
                                    targetEditor.setScrollLeft(targetLeft);
                                } finally {
                                    link.syncing = false;
                                }
                            }
                        };
                        if (language === 'lua') editor.onDidChangeModel(() => {
                            const link = scrollLink.current;
                            link.ignoreVerticalFor = editor;
                            window.setTimeout(() => {
                                if (link.ignoreVerticalFor === editor) link.ignoreVerticalFor = undefined;
                            }, 1000);
                            window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
                                const currentLink = scrollLink.current;
                                if (currentLink.jass && currentLink.lua) {
                                    syncVerticalFrom(currentLink.jass, currentLink.lua, 'jass', currentLink.jass.getScrollTop());
                                    syncHorizontalFrom(currentLink.jass, currentLink.lua);
                                }
                            }));
                        });
                        editor.onDidScrollChange((event) => {
                            const link = scrollLink.current;
                            if (link.ignoreVerticalFor === editor) {
                                if (event.scrollTop === 0 && event.scrollLeft === 0) return;
                                link.ignoreVerticalFor = undefined;
                            }
                            if (link.expectedVertical?.editor === editor) {
                                const expected = link.expectedVertical;
                                link.expectedVertical = undefined;
                                if (Math.abs(event.scrollTop - expected.top) <= 1) return;
                            }
                            if (link.syncing) return;
                            const peer = language === 'jass' ? link.lua : link.jass;
                            if (!peer) return;
                            link.syncing = true;
                            try {
                                syncVerticalFrom(editor, peer, language, event.scrollTop);

                                const currentMaxHorizontal = Math.max(0, editor.getScrollWidth() - editor.getLayoutInfo().width);
                                const peerMaxHorizontal = Math.max(0, peer.getScrollWidth() - peer.getLayoutInfo().width);
                                const syncHorizontal = () => {
                                    link.syncing = true;
                                    try {
                                        if (peer) peer.layout();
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
                            if (language === 'lua') {
                                const link = scrollLink.current;
                                link.ignoreVerticalFor = editor;
                                window.setTimeout(() => {
                                    if (link.ignoreVerticalFor === editor) link.ignoreVerticalFor = undefined;
                                }, 1000);
                                window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
                                    const currentLink = scrollLink.current;
                                    if (currentLink.jass && currentLink.lua) {
                                        syncVerticalFrom(currentLink.jass, currentLink.lua, 'jass', currentLink.jass.getScrollTop());
                                        syncHorizontalFrom(currentLink.jass, currentLink.lua);
                                    }
                                }));
                            }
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
                            if (language === 'jass' && source !== ctx.codeInput) updateSource(source);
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
                <div className={'semantic-mapping-gutter semantic-mapping-' + language} aria-hidden="true" data-testid={`semantic-mapping-${language}`}>
                    {semanticMarkers.map((marker) => <span key={marker.id} data-range-id={marker.id} data-range-kind={marker.kind} className="semantic-mapping-range" title={`${marker.name} semantic mapping`} style={{ top: marker.top, height: marker.height }} />)}
                </div>
            </div>
        </div>
    </section>;
}

function SemanticMappingConnectors({ alignment }: { alignment?: SourceAlignment }) {
    const [geometry, setGeometry] = useState<{ width: number; height: number; paths: Array<{ id: string; d: string }> }>({ width: 0, height: 0, paths: [] });
    useEffect(() => {
        const workspace = document.querySelector<HTMLElement>('.editor-workspace');
        if (!workspace) return;
        let frame = 0;
        const update = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                const bounds = workspace.getBoundingClientRect();
                const sourcePane = workspace.querySelector<HTMLElement>('[data-testid="jass-editor"] .editor-mount');
                const outputPane = workspace.querySelector<HTMLElement>('[data-testid="lua-editor"] .editor-mount');
                if (!sourcePane || !outputPane) return;
                const sourceBounds = sourcePane.getBoundingClientRect();
                const outputBounds = outputPane.getBoundingClientRect();
                if (outputBounds.left <= sourceBounds.right || outputBounds.top > sourceBounds.top + 2) {
                    setGeometry((current) => current.paths.length ? { ...current, paths: [] } : current);
                    return;
                }
                const sourceMarkers = new Map([...sourcePane.querySelectorAll<HTMLElement>('[data-range-id]')]
                    .map((marker) => [marker.dataset.rangeId ?? '', marker]));
                const outputMarkers = new Map([...outputPane.querySelectorAll<HTMLElement>('[data-range-id]')]
                    .map((marker) => [marker.dataset.rangeId ?? '', marker]));
                const semanticRanges = (alignment?.semanticRanges ?? []).filter((range) =>
                    range.sourceMarker !== false && range.outputMarker !== false,
                );
                const markerLineRange = (range: SourceAlignment['semanticRanges'][number], side: 'source' | 'output') => {
                    const anchorLine = side === 'source' ? range.sourceAnchorLine : range.outputAnchorLine;
                    const startLine = side === 'source'
                        ? range.sourceMarkerStartLine ?? anchorLine ?? range.sourceStartLine
                        : range.outputMarkerStartLine ?? anchorLine ?? range.outputStartLine;
                    const endLine = side === 'source'
                        ? range.sourceMarkerEndLine ?? anchorLine ?? range.sourceEndLine
                        : range.outputMarkerEndLine ?? anchorLine ?? range.outputEndLine;
                    return [startLine, endLine] as const;
                };
                const connectorRanges = semanticRanges.filter((range) => !semanticRanges.some((parent) => {
                    if (parent.id === range.id || !['function', 'method'].includes(parent.kind)) return false;
                    const [parentSourceStart, parentSourceEnd] = markerLineRange(parent, 'source');
                    const [parentOutputStart, parentOutputEnd] = markerLineRange(parent, 'output');
                    const [sourceStart, sourceEnd] = markerLineRange(range, 'source');
                    const [outputStart, outputEnd] = markerLineRange(range, 'output');
                    return parentSourceStart <= sourceStart && parentSourceEnd >= sourceEnd &&
                        parentOutputStart <= outputStart && parentOutputEnd >= outputEnd;
                }));
                const paths = connectorRanges.flatMap((range) => {
                    const sourceMarker = sourceMarkers.get(range.id);
                    const outputMarker = outputMarkers.get(range.id);
                    if (!sourceMarker || !outputMarker) return [];
                    const source = sourceMarker.getBoundingClientRect();
                    const output = outputMarker.getBoundingClientRect();
                    if (source.bottom <= sourceBounds.top || source.top >= sourceBounds.bottom ||
                        output.bottom <= outputBounds.top || output.top >= outputBounds.bottom) return [];
                    const x1 = sourceBounds.right - bounds.left;
                    const x2 = outputBounds.left - bounds.left;
                    const sourceTop = Math.max(sourceBounds.top, Math.min(sourceBounds.bottom, source.top)) - bounds.top;
                    const sourceBottom = Math.max(sourceBounds.top, Math.min(sourceBounds.bottom, source.bottom)) - bounds.top;
                    const outputTop = Math.max(outputBounds.top, Math.min(outputBounds.bottom, output.top)) - bounds.top;
                    const outputBottom = Math.max(outputBounds.top, Math.min(outputBounds.bottom, output.bottom)) - bounds.top;
                    const curve = Math.min(20, Math.max(8, (x2 - x1) * 0.45));
                    return [{ id: range.id, d: `M ${x1} ${sourceTop} C ${x1 + curve} ${sourceTop}, ${x2 - curve} ${outputTop}, ${x2} ${outputTop} L ${x2} ${outputBottom} C ${x2 - curve} ${outputBottom}, ${x1 + curve} ${sourceBottom}, ${x1} ${sourceBottom} Z` }];
                });
                setGeometry((current) => {
                    const unchanged = current.width === bounds.width && current.height === bounds.height && current.paths.length === paths.length &&
                        current.paths.every((path, index) => path.id === paths[index]?.id && path.d === paths[index]?.d);
                    return unchanged ? current : { width: bounds.width, height: bounds.height, paths };
                });
            });
        };
        const observer = new MutationObserver(update);
        observer.observe(workspace, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
        window.addEventListener('resize', update);
        update();
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', update);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [alignment]);
    if (!geometry.paths.length) return null;
    return <svg className="semantic-mapping-connectors" aria-hidden="true" viewBox={`0 0 ${geometry.width} ${geometry.height}`} preserveAspectRatio="none">
        <defs><linearGradient id="semantic-mapping-gradient" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#73b88d" /><stop offset="100%" stopColor="#73b88d" />
        </linearGradient></defs>
        {geometry.paths.map((path) => <path key={path.id} data-range-id={path.id} d={path.d} className="semantic-mapping-connector" />)}
    </svg>;
}

export default function TextAreaComponent() {
    const context = useContext(ConfigContext);
    const scrollLink = useRef<ScrollLink>({ syncing: false });
    const sourceTab = context.tabs.find((tab) => tab.id === context.activeTabId && tab.language === 'jass');
    const luaTabs = context.tabs.filter((tab) => tab.language === 'lua');
    const luaTab = luaTabs.find((tab) => tab.id === context.activeLuaTabId) ?? luaTabs[0];
    const sourceText = context.codeInput;
    const outputText = luaTab?.source;
    const alignment = useMemo(() => sourceText !== undefined && outputText !== undefined
        ? alignSourceLines(sourceText, outputText) : undefined, [sourceText, outputText]);
    scrollLink.current.alignment = alignment;
    useEffect(() => {
        if (luaTab && luaTab.id !== context.activeLuaTabId) context.activateLuaTab(luaTab.id);
    }, [luaTab, context]);
    return <div className="editor-workspace">
        <div className="source-pane-column">
            <EditorPane language="jass" tab={sourceTab} scrollLink={scrollLink} alignment={alignment} />
            <EditorFooter placement="source" />
        </div>
        <EditorPane language="lua" tab={luaTab} scrollLink={scrollLink} alignment={alignment} />
        <SemanticMappingConnectors alignment={alignment} />
    </div>;
}
