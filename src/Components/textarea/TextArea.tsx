import { useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ChangeEvent, type ClipboardEvent, type KeyboardEvent, type MouseEvent, type MutableRefObject, type TouchEvent } from 'react';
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
    jassNative?: HTMLTextAreaElement;
    luaNative?: HTMLTextAreaElement;
    syncing: boolean;
    alignment?: SourceAlignment;
};

const options = { selectOnLineNumbers: true, roundedSelection: false, readOnly: false,
    cursorStyle: 'line', automaticLayout: true, autoIndent: 'full', formatOnType: true, tabSize: 4,
    insertSpaces: true, detectIndentation: false, tabFocusMode: false } as const;
const blockEnd = /^end(?:function|method|struct|module|interface|library|scope|globals|loop)|^endif|^\}/iu;
const blockStart = /^(?:(?:private|public|static|constant)\s+)*(?:function|method|loop|globals|library|scope|struct|module|interface)\b|\bif\b.*\bthen\s*$|\{\s*$/iu;

const textareaOffsetAtPoint = (textarea: HTMLTextAreaElement, clientX: number, clientY: number) => {
    const bounds = textarea.getBoundingClientRect();
    const style = getComputedStyle(textarea);
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return 0;
    context.font = `${style.fontSize} ${style.fontFamily}`;
    const charWidth = context.measureText('M').width || 1;
    const lineHeight = Number.parseFloat(style.lineHeight) || 22;
    const paddingLeft = Number.parseFloat(style.paddingLeft) || 0;
    const paddingTop = Number.parseFloat(style.paddingTop) || 0;
    const lineNumber = Math.max(0, Math.floor((clientY - bounds.top + textarea.scrollTop - paddingTop) / lineHeight));
    const column = Math.max(0, Math.round((clientX - bounds.left + textarea.scrollLeft - paddingLeft) / charWidth));
    const lines = textarea.value.split('\n');
    const safeLine = Math.min(lineNumber, lines.length - 1);
    const start = lines.slice(0, safeLine).reduce((sum, line) => sum + line.length + 1, 0);
    return Math.min(start + Math.min(column, lines[safeLine]?.length ?? 0), textarea.value.length);
};

const selectWordAtPoint = (textarea: HTMLTextAreaElement, clientX: number, clientY: number) => {
    const text = textarea.value;
    let offset = textareaOffsetAtPoint(textarea, clientX, clientY);
    const isWord = (character: string | undefined) => Boolean(character && /[\w$]/u.test(character));
    if (!isWord(text[offset]) && offset > 0 && isWord(text[offset - 1])) offset -= 1;
    if (!isWord(text[offset])) return;
    let start = offset;
    let end = offset + 1;
    while (start > 0 && isWord(text[start - 1])) start -= 1;
    while (end < text.length && isWord(text[end])) end += 1;
    textarea.focus();
    textarea.setSelectionRange(start, end);
};

function EditorPane({ language, tab, scrollLink, alignment }: { language: EditorTab['language']; tab?: EditorTab; scrollLink: MutableRefObject<ScrollLink>; alignment?: SourceAlignment }) {
    const context = useContext(ConfigContext);
    const currentContext = useRef(context);
    currentContext.current = context;
    const [nativeTouchEditor, setNativeTouchEditor] = useState(false);
    const [nativeTextMetrics, setNativeTextMetrics] = useState({ left: 64, top: 0, fontSize: 14, lineHeight: 19, fontFamily: 'monospace' });
    const [semanticMarkers, setSemanticMarkers] = useState<Array<{ id: string; top: number; height: number; name: string }>>([]);
    const nativeScrollPosition = useRef({ left: 0, top: 0 });
    const nativeTouchRef = useRef(nativeTouchEditor);
    nativeTouchRef.current = nativeTouchEditor;
    const alignmentRef = useRef(alignment);
    alignmentRef.current = alignment;
    const editorRef = useRef<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
    const nativeTextareaRef = useRef<HTMLTextAreaElement | null>(null);
    const nativeTapRef = useRef<{ x: number; y: number; at: number; count: number }>();
    const nativeTouchStartRef = useRef<{ x: number; y: number; at: number }>();
    const conversionTimer = useRef<number>();
    const editorLanguage = language === 'lua' ? 'lua' : 'jass';
    const content = language === 'lua' ? tab?.source ?? '' : context.codeInput;
    useEffect(() => {
        const textarea = nativeTextareaRef.current;
        if (!textarea || language === 'jass' && document.activeElement === textarea) return;
        if (textarea.value !== content) textarea.value = content;
    }, [content, language, nativeTouchEditor]);
    useLayoutEffect(() => {
        const textarea = nativeTextareaRef.current;
        if (!textarea || document.activeElement !== textarea) return;
        if (Math.abs(textarea.scrollLeft - nativeScrollPosition.current.left) > 1) textarea.scrollLeft = nativeScrollPosition.current.left;
        if (Math.abs(textarea.scrollTop - nativeScrollPosition.current.top) > 1) textarea.scrollTop = nativeScrollPosition.current.top;
    }, [content, semanticMarkers]);
    const updateNativeSource = (source: string) => {
        if (language === 'jass' && editorRef.current && editorRef.current.getValue() !== source) editorRef.current.setValue(source);
        updateSource(source);
    };
    const updateSemanticMarkers = useCallback(() => {
        const editor = editorRef.current;
        if (!editor) return;
        const ranges = (alignmentRef.current?.semanticRanges ?? []).filter((range) =>
            language === 'lua' ? range.outputMarker !== false : range.sourceMarker !== false,
        );
        const viewportHeight = editor.getLayoutInfo().height;
        const visibleMarkers = ranges.map((range) => {
            const startLine = language === 'lua' ? range.outputStartLine : range.sourceStartLine;
            const endLine = language === 'lua' ? range.outputEndLine : range.sourceEndLine;
            const lastLine = Math.min(endLine + 1, editor.getModel()?.getLineCount() ?? endLine + 1);
            const top = editor.getTopForLineNumber(startLine) - editor.getScrollTop();
            const bottom = editor.getTopForLineNumber(lastLine) - editor.getScrollTop();
            const lineHeight = editor.getTopForLineNumber(2) - editor.getTopForLineNumber(1) || 19;
            return { id: range.id, top, height: Math.max(lineHeight, bottom - top), name: range.name };
        }).filter((marker) => marker.top + marker.height >= -viewportHeight && marker.top <= viewportHeight * 2);
        setSemanticMarkers((previous) => {
            if (previous.length === visibleMarkers.length && previous.every((marker, index) => {
                const next = visibleMarkers[index];
                return marker.id === next.id && Math.abs(marker.top - next.top) < 1 && Math.abs(marker.height - next.height) < 1;
            })) return previous;
            return visibleMarkers;
        });
    }, [language]);
    useEffect(() => {
        if (!editorRef.current) return;
        const frame = window.requestAnimationFrame(updateSemanticMarkers);
        return () => window.cancelAnimationFrame(frame);
    }, [alignment, content, language, nativeTouchEditor, updateSemanticMarkers]);
    useEffect(() => {
        const touchPointer = window.matchMedia('(any-pointer: coarse)');
        const updateInputMode = () => setNativeTouchEditor(touchPointer.matches || navigator.maxTouchPoints > 0);
        updateInputMode();
        touchPointer.addEventListener('change', updateInputMode);
        window.addEventListener('orientationchange', updateInputMode);
        return () => {
            touchPointer.removeEventListener('change', updateInputMode);
            window.removeEventListener('orientationchange', updateInputMode);
        };
    }, []);
    useEffect(() => {
        if (language !== 'jass' || !context.focusLine) return;
        if (nativeTouchEditor && nativeTextareaRef.current) {
            const textarea = nativeTextareaRef.current;
            const lineHeight = Number.parseFloat(getComputedStyle(textarea).lineHeight) || 22;
            textarea.scrollTop = Math.max(0, (context.focusLine - 1) * lineHeight);
            const lineStart = content.split('\n').slice(0, context.focusLine - 1).join('\n').length + (context.focusLine > 1 ? 1 : 0);
            textarea.setSelectionRange(lineStart, lineStart);
            textarea.focus();
        } else if (editorRef.current) {
            editorRef.current.revealLineInCenter(context.focusLine);
            editorRef.current.setPosition({ lineNumber: context.focusLine, column: 1 });
            editorRef.current.focus();
        }
    }, [content, context.focusLine, language, nativeTouchEditor]);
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
    const handleNativeChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        const textarea = event.currentTarget;
        let nextSource = textarea.value;
        let nextSelectionStart = textarea.selectionStart;
        let nextSelectionEnd = textarea.selectionEnd;
        if (language === 'jass' && nextSelectionStart === nextSelectionEnd) {
            const lineStart = nextSource.lastIndexOf('\n', Math.max(0, nextSelectionStart - 1)) + 1;
            const lineEndIndex = nextSource.indexOf('\n', nextSelectionStart);
            const lineEnd = lineEndIndex < 0 ? nextSource.length : lineEndIndex;
            const currentLine = nextSource.slice(lineStart, lineEnd);
            const previousLine = (content.split('\n')[nextSource.slice(0, lineStart).split('\n').length - 1] ?? '').trim();
            const trimmedLine = currentLine.trim();
            if (blockEnd.test(trimmedLine) && previousLine !== trimmedLine) {
                const leading = currentLine.match(/^[ \t]*/u)?.[0] ?? '';
                const unit = options.insertSpaces ? ' '.repeat(options.tabSize) : '\t';
                const reduced = leading.endsWith(unit) ? leading.slice(0, -unit.length) : leading.replace(/[ \t]{1,4}$/u, '');
                if (reduced !== leading) {
                    nextSource = nextSource.slice(0, lineStart) + reduced + nextSource.slice(lineStart + leading.length);
                    const removed = leading.length - reduced.length;
                    nextSelectionStart = Math.max(lineStart + reduced.length, nextSelectionStart - removed);
                    nextSelectionEnd = Math.max(lineStart + reduced.length, nextSelectionEnd - removed);
                    window.requestAnimationFrame(() => textarea.setSelectionRange(nextSelectionStart, nextSelectionEnd));
                }
            }
        }
        if (textarea.value !== nextSource) {
            textarea.value = nextSource;
            window.requestAnimationFrame(() => textarea.setSelectionRange(nextSelectionStart, nextSelectionEnd));
        }
        updateNativeSource(nextSource);
    };
    const handleNativeKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (language !== 'jass' || event.key !== 'Enter' || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        const textarea = event.currentTarget;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const before = textarea.value.slice(0, start);
        const lineStart = before.lastIndexOf('\n') + 1;
        const currentLine = textarea.value.slice(lineStart, start);
        const leading = currentLine.match(/^[ \t]*/u)?.[0] ?? '';
        const trimmedLine = currentLine.trim();
        const unit = options.insertSpaces ? ' '.repeat(options.tabSize) : '\t';
        let nextIndent = leading;
        if (blockEnd.test(trimmedLine)) nextIndent = leading.endsWith(unit) ? leading.slice(0, -unit.length) : leading.replace(/[ \t]{1,4}$/u, '');
        else if (blockStart.test(trimmedLine)) nextIndent += unit;
        const insertion = `\n${nextIndent}`;
        const nextSource = textarea.value.slice(0, start) + insertion + textarea.value.slice(end);
        const nextCaret = start + insertion.length;
        textarea.value = nextSource;
        updateNativeSource(nextSource);
        window.requestAnimationFrame(() => textarea.setSelectionRange(nextCaret, nextCaret));
    };
    const handleNativePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
        if (language !== 'jass') return;
        const textarea = event.currentTarget;
        window.setTimeout(() => {
            const ctx = currentContext.current;
            const pasted = textarea.value;
            if (isGeneratedLua(pasted) || detectSourceKind(pasted) === 'lua') {
                ctx.setSourceLanguage('lua');
                ctx.setNeedsConversion(false);
                ctx.setStatus({ kind: 'info', message: 'Pasted Lua.' });
                return;
            }
            ctx.setSourceLanguage('jass');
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
        }, 0);
    };
    const handleNativeDoubleClick = (event: MouseEvent<HTMLTextAreaElement>) => {
        selectWordAtPoint(event.currentTarget, event.clientX, event.clientY);
    };
    const handleNativeTouchStart = (event: TouchEvent<HTMLTextAreaElement>) => {
        const point = event.touches[0];
        if (point) nativeTouchStartRef.current = { x: point.clientX, y: point.clientY, at: Date.now() };
    };
    const handleNativeTouchEnd = (event: TouchEvent<HTMLTextAreaElement>) => {
        const start = nativeTouchStartRef.current;
        const point = event.changedTouches[0];
        if (!start || !point) return;
        const now = Date.now();
        const duration = now - start.at;
        const distance = Math.hypot(point.clientX - start.x, point.clientY - start.y);
        if (duration > 350 || distance > 18) {
            nativeTapRef.current = undefined;
            return;
        }
        const previous = nativeTapRef.current;
        const sameTap = previous && now - previous.at < 450 && Math.hypot(point.clientX - previous.x, point.clientY - previous.y) < 22;
        const count = sameTap ? previous.count + 1 : 1;
        if (count === 3) {
            const textarea = event.currentTarget;
            const offset = textareaOffsetAtPoint(textarea, point.clientX, point.clientY);
            const lineStart = textarea.value.lastIndexOf('\n', Math.max(0, offset - 1)) + 1;
            const lineEndIndex = textarea.value.indexOf('\n', offset);
            textarea.focus();
            textarea.setSelectionRange(lineStart, lineEndIndex < 0 ? textarea.value.length : lineEndIndex);
            nativeTapRef.current = undefined;
            return;
        }
        if (count === 2) selectWordAtPoint(event.currentTarget, point.clientX, point.clientY);
        nativeTapRef.current = { x: point.clientX, y: point.clientY, at: now, count };
    };
    const syncNativeScroll = (textarea: HTMLTextAreaElement) => {
        nativeScrollPosition.current = { left: textarea.scrollLeft, top: textarea.scrollTop };
        const link = scrollLink.current;
        if (link.syncing) return;
        const peerLanguage = language === 'jass' ? 'lua' : 'jass';
        const peerTextarea = peerLanguage === 'jass' ? link.jassNative : link.luaNative;
        const peerEditor = peerLanguage === 'jass' ? link.jass : link.lua;
        if (!peerTextarea && !peerEditor) return;
        const lineHeight = Number.parseFloat(getComputedStyle(textarea).lineHeight) || 22;
        const line = Math.max(1, Math.floor(textarea.scrollTop / lineHeight) + 1);
        const mapping = language === 'jass' ? link.alignment?.sourceToOutput : link.alignment?.outputToSource;
        const mappedLine = mapping?.[line - 1] ?? line;
        const lineOffset = textarea.scrollTop - (line - 1) * lineHeight;
        link.syncing = true;
        try {
            if (editorRef.current) {
                editorRef.current.setScrollTop(textarea.scrollTop);
                editorRef.current.setScrollLeft(textarea.scrollLeft);
            }
            if (peerTextarea) {
                const peerLineHeight = Number.parseFloat(getComputedStyle(peerTextarea).lineHeight) || 22;
                peerTextarea.scrollTop = Math.min(peerTextarea.scrollHeight - peerTextarea.clientHeight,
                    Math.max(0, (mappedLine - 1) * peerLineHeight + lineOffset));
                peerTextarea.scrollLeft = Math.min(textarea.scrollLeft, peerTextarea.scrollWidth - peerTextarea.clientWidth);
                if (peerEditor) {
                    peerEditor.setScrollTop(peerTextarea.scrollTop);
                    peerEditor.setScrollLeft(peerTextarea.scrollLeft);
                }
            } else if (peerEditor) {
                peerEditor.setScrollTop(peerEditor.getTopForLineNumber(mappedLine) + lineOffset);
                peerEditor.setScrollLeft(textarea.scrollLeft);
            }
        } finally {
            link.syncing = false;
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
        <div className={'editor-shell' + (nativeTouchEditor ? ' editor-shell-native-touch' : '')} data-testid={language === 'lua' ? 'lua-editor' : 'jass-editor'} data-language={editorLanguage}>
            <div className="editor-mount">
                <MonacoEditor width="100%" height="100%" language={editorLanguage}
                    path={`file:///workspace/${language}/${tab?.id ?? (language === 'lua' ? 'empty' : context.activeTabId)}`}
                    theme={language === 'lua' ? 'vs-dark' : 'vjass-dark'} value={content}
                    options={{ ...options, contextmenu: !nativeTouchEditor, readOnly: language === 'lua' || nativeTouchEditor, ariaLabel: language === 'lua' ? 'Lua source editor' : 'vJASS source editor' }}
                    beforeMount={(monaco) => { registerJassLanguage(monaco); registerLuaLanguage(monaco); }}
                    onMount={(editor, monaco) => {
                        editorRef.current = editor;
                        const updateNativeTextMetrics = () => {
                            const firstCharacter = editor.getScrolledVisiblePosition({ lineNumber: 1, column: 1 });
                            setNativeTextMetrics({
                                left: firstCharacter?.left ?? editor.getLayoutInfo().contentLeft,
                                top: firstCharacter?.top ?? 0,
                                fontSize: editor.getOption(monaco.editor.EditorOption.fontSize),
                                lineHeight: editor.getOption(monaco.editor.EditorOption.lineHeight),
                                fontFamily: editor.getOption(monaco.editor.EditorOption.fontFamily),
                            });
                        };
                        updateNativeTextMetrics();
                        updateSemanticMarkers();
                        editor.onDidLayoutChange(updateNativeTextMetrics);
                        editor.onDidChangeConfiguration(updateNativeTextMetrics);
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
                        editor.onDidScrollChange((event) => {
                            if (nativeTouchRef.current) return;
                            const link = scrollLink.current;
                            if (link.syncing) return;
                            const peer = language === 'jass' ? link.lua : link.jass;
                            const peerTextarea = language === 'jass' ? link.luaNative : link.jassNative;
                            if (!peer && !peerTextarea) return;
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
                                if (peerTextarea) {
                                    const lineHeight = Number.parseFloat(getComputedStyle(peerTextarea).lineHeight) || 22;
                                    const mappedScrollTop = Math.min(peerTextarea.scrollHeight - peerTextarea.clientHeight,
                                        Math.max(0, (mappedLine - 1) * lineHeight + lineOffset));
                                    if (Math.abs(peerTextarea.scrollTop - mappedScrollTop) > 1) peerTextarea.scrollTop = mappedScrollTop;
                                    if (peer) peer.setScrollTop(mappedScrollTop);
                                } else if (peer) {
                                    const maxVertical = Math.max(0, peer.getScrollHeight() - peer.getLayoutInfo().height);
                                    const mappedScrollTop = Math.min(maxVertical, Math.max(0, peer.getTopForLineNumber(mappedLine) + lineOffset));
                                    if (Math.abs(peer.getScrollTop() - mappedScrollTop) > 1) peer.setScrollTop(mappedScrollTop);
                                }

                                const currentMaxHorizontal = Math.max(0, editor.getScrollWidth() - editor.getLayoutInfo().width);
                                const peerMaxHorizontal = peerTextarea
                                    ? Math.max(0, peerTextarea.scrollWidth - peerTextarea.clientWidth)
                                    : peer ? Math.max(0, peer.getScrollWidth() - peer.getLayoutInfo().width) : 0;
                                const syncHorizontal = () => {
                                    link.syncing = true;
                                    try {
                                        if (peer) peer.layout();
                                        const maxHorizontal = peerTextarea
                                            ? Math.max(0, peerTextarea.scrollWidth - peerTextarea.clientWidth)
                                            : peer ? Math.max(0, peer.getScrollWidth() - peer.getLayoutInfo().width) : 0;
                                        const mappedScrollLeft = Math.min(event.scrollLeft, maxHorizontal);
                                        if (peerTextarea) peerTextarea.scrollLeft = mappedScrollLeft;
                                        else if (peer && Math.abs(peer.getScrollLeft() - mappedScrollLeft) > 1) peer.setScrollLeft(mappedScrollLeft);
                                        if (peerTextarea && peer) peer.setScrollLeft(mappedScrollLeft);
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
                {nativeTouchEditor && <textarea
                    ref={(element) => {
                        nativeTextareaRef.current = element;
                        if (language === 'jass') scrollLink.current.jassNative = element ?? undefined;
                        else scrollLink.current.luaNative = element ?? undefined;
                    }}
                    className="mobile-native-editor"
                    aria-label={language === 'lua' ? 'Lua source editor' : 'vJASS source editor'}
                    spellCheck={false} autoCorrect="off" autoCapitalize="off" autoComplete="off" wrap="off"
                    defaultValue={content} readOnly={language === 'lua'}
                    onChange={handleNativeChange} onKeyDown={handleNativeKeyDown} onPaste={handleNativePaste}
                    onDoubleClick={handleNativeDoubleClick} onTouchStart={handleNativeTouchStart} onTouchEnd={handleNativeTouchEnd}
                    onBlur={(event) => {
                        if (language === 'jass' && event.currentTarget.value !== currentContext.current.codeInput) {
                            event.currentTarget.value = currentContext.current.codeInput;
                        }
                    }}
                    onScroll={(event) => syncNativeScroll(event.currentTarget)}
                    style={{ paddingLeft: nativeTextMetrics.left, paddingTop: nativeTextMetrics.top,
                        fontFamily: nativeTextMetrics.fontFamily, fontSize: nativeTextMetrics.fontSize,
                        lineHeight: `${nativeTextMetrics.lineHeight}px` }}
                />}
                <div className={'semantic-mapping-gutter semantic-mapping-' + language} aria-hidden="true" data-testid={`semantic-mapping-${language}`}>
                    {semanticMarkers.map((marker) => <span key={marker.id} data-range-id={marker.id} className="semantic-mapping-range" title={`${marker.name} semantic mapping`} style={{ top: marker.top, height: marker.height }} />)}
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
                const paths = (alignment?.semanticRanges ?? []).flatMap((range) => {
                    if (range.sourceMarker === false || range.outputMarker === false) return [];
                    const sourceMarker = sourceMarkers.get(range.id);
                    const outputMarker = outputMarkers.get(range.id);
                    if (!sourceMarker || !outputMarker) return [];
                    const source = sourceMarker.getBoundingClientRect();
                    const output = outputMarker.getBoundingClientRect();
                    const x1 = sourceBounds.right - bounds.left;
                    const x2 = outputBounds.left - bounds.left;
                    const sourceTop = source.top - bounds.top;
                    const sourceBottom = source.bottom - bounds.top;
                    const outputTop = output.top - bounds.top;
                    const outputBottom = output.bottom - bounds.top;
                    return [{ id: range.id, d: `M ${x1} ${sourceTop} L ${x2} ${outputTop} L ${x2} ${outputBottom} L ${x1} ${sourceBottom} Z` }];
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
            <stop offset="0%" stopColor="#e35b62" /><stop offset="100%" stopColor="#55c98b" />
        </linearGradient></defs>
        {geometry.paths.map((path) => <path key={path.id} d={path.d} className="semantic-mapping-connector" />)}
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
    useEffect(() => { scrollLink.current.alignment = alignment; }, [alignment]);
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
