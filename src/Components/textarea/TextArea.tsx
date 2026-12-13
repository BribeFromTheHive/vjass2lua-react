import { Fragment, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type TouchEvent as ReactTouchEvent } from 'react';
import { createPortal } from 'react-dom';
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
    expectedVertical?: { editor: import('monaco-editor').editor.IStandaloneCodeEditor; top: number; left: number };
    ignoreVerticalFor?: import('monaco-editor').editor.IStandaloneCodeEditor;
};

type TouchScrollDrag = {
    kind: 'scrollbar' | 'minimap';
    startY: number;
    startThumbTop: number;
    thumbTravel: number;
    maxScrollTop: number;
    minimapTop?: number;
    minimapHeight?: number;
    sliderGrab?: boolean;
};

type SemanticMarker = {
    id: string;
    kind: string;
    top: number;
    height: number;
    name: string;
    gutterVisible: boolean;
    separatedBefore: boolean;
    minimap?: { top: number; height: number; left: number };
};

type TouchPoint = { lineNumber: number; column: number };
type TouchSelectionMenuState = { x: number; y: number; position: TouchPoint };
type TouchGesture = {
    x: number;
    y: number;
    position?: TouchPoint;
    moved: boolean;
    longPressed: boolean;
    timer: number;
};
type SelectionHandlePoint = { x: number; y: number };
type SelectionHandleDrag = { edge: 'start' | 'end'; fixed: TouchPoint; moving: TouchPoint; pointerId: number; screenX: number; screenY: number };

const isPositionInsideSelection = (position: TouchPoint, selection: import('monaco-editor').Selection) => {
    const afterStart = position.lineNumber > selection.startLineNumber ||
        (position.lineNumber === selection.startLineNumber && position.column >= selection.startColumn);
    const beforeEnd = position.lineNumber < selection.endLineNumber ||
        (position.lineNumber === selection.endLineNumber && position.column <= selection.endColumn);
    return afterStart && beforeEnd;
};

const options = { selectOnLineNumbers: true, roundedSelection: false, readOnly: false,
    cursorStyle: 'line', automaticLayout: true, autoIndent: 'full', formatOnType: true, tabSize: 4,
    insertSpaces: true, detectIndentation: false, tabFocusMode: false } as const;

function EditorPane({ language, tab, scrollLink, alignment }: { language: EditorTab['language']; tab?: EditorTab; scrollLink: MutableRefObject<ScrollLink>; alignment?: SourceAlignment }) {
    const context = useContext(ConfigContext);
    const currentContext = useRef(context);
    currentContext.current = context;
    const [semanticMarkers, setSemanticMarkers] = useState<SemanticMarker[]>([]);
    const [minimapZoomed, setMinimapZoomed] = useState(false);
    const [mountedEditor, setMountedEditor] = useState<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
    const alignmentRef = useRef(alignment);
    alignmentRef.current = alignment;
    const editorRef = useRef<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
    const conversionTimer = useRef<number>();
    const minimapRestoreTimer = useRef<number>();
    const touchSelectionMenuTimer = useRef<number>();
    const touchCleanupRef = useRef<Array<() => void>>([]);
    const touchDragRef = useRef<{ editor: import('monaco-editor').editor.IStandaloneCodeEditor; drag: TouchScrollDrag } | null>(null);
    const [touchSelectionMenu, setTouchSelectionMenu] = useState<TouchSelectionMenuState | null>(null);
    const [touchMenuPage, setTouchMenuPage] = useState(0);
    const touchSelectionMenuRef = useRef(touchSelectionMenu);
    touchSelectionMenuRef.current = touchSelectionMenu;
    const touchMenuInteractionRef = useRef(false);
    const [selectionHandles, setSelectionHandles] = useState<{ start: SelectionHandlePoint; end: SelectionHandlePoint } | null>(null);
    const selectionHandlesVisible = useRef(false);
    const touchGestureRef = useRef<TouchGesture | null>(null);
    const tapSequenceRef = useRef<{ x: number; y: number; at: number; count: number } | null>(null);
    const selectionHandleDragRef = useRef<SelectionHandleDrag | null>(null);
    const editorLanguage = language === 'lua' ? 'lua' : 'jass';
    const compactEditor = navigator.maxTouchPoints > 0 || window.matchMedia('(max-width: 700px)').matches;
    const content = language === 'lua' ? tab?.source ?? '' : context.codeInput;
    const getTouchPosition = (editor: import('monaco-editor').editor.IStandaloneCodeEditor, x: number, y: number): TouchPoint | undefined => {
        const target = editor.getTargetAtClientPoint(x, y);
        return target?.position ? { lineNumber: target.position.lineNumber, column: target.position.column } : undefined;
    };
    const focusEditorForTouch = (editor: import('monaco-editor').editor.IStandaloneCodeEditor) => {
        editor.focus();
        editor.getDomNode()?.querySelector<HTMLTextAreaElement>('textarea.inputarea')?.focus({ preventScroll: true });
    };
    const applyTouchSelection = (editor: import('monaco-editor').editor.IStandaloneCodeEditor,
        start: TouchPoint, end: TouchPoint) => {
        const before = start.lineNumber < end.lineNumber || (start.lineNumber === end.lineNumber && start.column <= end.column);
        editor.setSelection({
            startLineNumber: before ? start.lineNumber : end.lineNumber,
            startColumn: before ? start.column : end.column,
            endLineNumber: before ? end.lineNumber : start.lineNumber,
            endColumn: before ? end.column : start.column,
        }, 'mobile-touch-selection');
        editor.revealRangeInCenterIfOutsideViewport({
            startLineNumber: before ? start.lineNumber : end.lineNumber,
            startColumn: before ? start.column : end.column,
            endLineNumber: before ? end.lineNumber : start.lineNumber,
            endColumn: before ? end.column : start.column,
        });
        editor.focus();
        selectionHandlesVisible.current = true;
        updateSelectionHandles();
    };
    const applyTouchSelectionRef = useRef(applyTouchSelection);
    applyTouchSelectionRef.current = applyTouchSelection;
    const selectTouchWord = (editor: import('monaco-editor').editor.IStandaloneCodeEditor, position?: TouchPoint) => {
        const model = editor.getModel();
        if (!model || !position) return;
        const word = model.getWordAtPosition(position);
        if (word) applyTouchSelection(editor,
            { lineNumber: position.lineNumber, column: word.startColumn },
            { lineNumber: position.lineNumber, column: word.endColumn });
        else editor.setPosition(position, 'mobile-touch-caret');
    };
    const selectTouchLine = (editor: import('monaco-editor').editor.IStandaloneCodeEditor, position?: TouchPoint) => {
        const model = editor.getModel();
        if (!model || !position) return;
        const lineNumber = position.lineNumber;
        applyTouchSelection(editor, { lineNumber, column: 1 }, { lineNumber, column: model.getLineMaxColumn(lineNumber) });
    };
    const openTouchSelectionMenu = (position: TouchPoint, x: number, y: number) => {
        setTouchMenuPage(0);
        setTouchSelectionMenu({
            position,
            x: x + 12,
            y: y + 12,
        });
    };
    const openTouchSelectionMenuAfter = (position: TouchPoint, x: number, y: number, delay = 240) => {
        window.clearTimeout(touchSelectionMenuTimer.current);
        touchSelectionMenuTimer.current = window.setTimeout(() => openTouchSelectionMenu(position, x, y), delay);
    };
    const openTouchSelectionMenuAfterRef = useRef(openTouchSelectionMenuAfter);
    openTouchSelectionMenuAfterRef.current = openTouchSelectionMenuAfter;
    const updateSelectionHandles = useCallback(() => {
        const editor = editorRef.current;
        if (!editor || !selectionHandlesVisible.current) {
            setSelectionHandles(null);
            return;
        }
        const selection = editor.getSelection();
        const node = editor.getDomNode();
        if (!selection || selection.isEmpty() || !node) {
            setSelectionHandles(null);
            return;
        }
        const bounds = node.getBoundingClientRect();
        const drag = selectionHandleDragRef.current;
        const dragMovingBeforeFixed = drag && (drag.moving.lineNumber < drag.fixed.lineNumber ||
            (drag.moving.lineNumber === drag.fixed.lineNumber && drag.moving.column <= drag.fixed.column));
        const startPosition = drag ? (dragMovingBeforeFixed ? drag.moving : drag.fixed)
            : { lineNumber: selection.startLineNumber, column: selection.startColumn };
        const endPosition = drag ? (dragMovingBeforeFixed ? drag.fixed : drag.moving)
            : { lineNumber: selection.endLineNumber, column: selection.endColumn };
        const start = editor.getScrolledVisiblePosition(startPosition);
        const end = editor.getScrolledVisiblePosition(endPosition);
        if (!start || !end) {
            setSelectionHandles(null);
            return;
        }
        setSelectionHandles({
            start: { x: bounds.left + start.left, y: bounds.top + start.top + start.height },
            end: { x: bounds.left + end.left, y: bounds.top + end.top + end.height },
        });
    }, []);
    useEffect(() => {
        const onPointerMove = (event: PointerEvent) => {
            const drag = selectionHandleDragRef.current;
            const editor = editorRef.current;
            if (!drag || drag.pointerId !== event.pointerId || !editor) return;
            const position = getTouchPosition(editor, event.clientX, event.clientY);
            if (!position) return;
            drag.moving = position;
            drag.screenX = event.clientX;
            drag.screenY = event.clientY;
            applyTouchSelectionRef.current(editor, drag.edge === 'start' ? position : drag.fixed, drag.edge === 'end' ? position : drag.fixed);
            event.preventDefault();
        };
        const onPointerEnd = (event: PointerEvent) => {
            if (selectionHandleDragRef.current?.pointerId !== event.pointerId) return;
            const drag = selectionHandleDragRef.current;
            selectionHandleDragRef.current = null;
            updateSelectionHandles();
            const editor = editorRef.current;
            if (event.type === 'pointerup' && drag && editor?.getSelection() && !editor.getSelection()?.isEmpty()) {
                openTouchSelectionMenuAfterRef.current(drag.moving, drag.screenX, drag.screenY);
            }
        };
        window.addEventListener('pointermove', onPointerMove, { capture: true, passive: false });
        window.addEventListener('pointerup', onPointerEnd, true);
        window.addEventListener('pointercancel', onPointerEnd, true);
        return () => {
            window.removeEventListener('pointermove', onPointerMove, true);
            window.removeEventListener('pointerup', onPointerEnd, true);
            window.removeEventListener('pointercancel', onPointerEnd, true);
        };
    }, [updateSelectionHandles]);
    useEffect(() => {
        if (!mountedEditor) return;
        const selection = mountedEditor.onDidChangeCursorSelection(updateSelectionHandles);
        const scroll = mountedEditor.onDidScrollChange(updateSelectionHandles);
        const layout = mountedEditor.onDidLayoutChange(updateSelectionHandles);
        const model = mountedEditor.onDidChangeModel(() => {
            selectionHandlesVisible.current = false;
            setSelectionHandles(null);
            setTouchSelectionMenu(null);
        });
        const blur = mountedEditor.onDidBlurEditorText(() => {
            // Monaco reports blur before the browser updates activeElement for
            // a tapped menu button. Defer the decision until focus has settled.
            window.requestAnimationFrame(() => {
                if (touchSelectionMenuRef.current) return;
                if (touchMenuInteractionRef.current) return;
                if (document.activeElement instanceof Element && document.activeElement.closest('.touch-selection-menu')) return;
                if (mountedEditor.hasTextFocus()) return;
                selectionHandlesVisible.current = false;
                setSelectionHandles(null);
                setTouchSelectionMenu(null);
            });
        });
        const updateViewport = () => updateSelectionHandles();
        window.addEventListener('resize', updateViewport);
        window.addEventListener('scroll', updateViewport, true);
        window.visualViewport?.addEventListener('resize', updateViewport);
        window.visualViewport?.addEventListener('scroll', updateViewport);
        updateSelectionHandles();
        return () => {
            selection.dispose(); scroll.dispose(); layout.dispose(); model.dispose(); blur.dispose();
            window.removeEventListener('resize', updateViewport);
            window.removeEventListener('scroll', updateViewport, true);
            window.visualViewport?.removeEventListener('resize', updateViewport);
            window.visualViewport?.removeEventListener('scroll', updateViewport);
        };
    }, [mountedEditor, updateSelectionHandles]);
    useEffect(() => {
        if (!touchSelectionMenu) return;
        const dismiss = (event: PointerEvent) => {
            const target = event.target;
            if (target instanceof Element && target.closest('.touch-selection-menu')) return;
            window.clearTimeout(touchSelectionMenuTimer.current);
            setTouchSelectionMenu(null);
        };
        document.addEventListener('pointerdown', dismiss, true);
        return () => document.removeEventListener('pointerdown', dismiss, true);
    }, [touchSelectionMenu]);
    useLayoutEffect(() => {
        const menu = document.querySelector<HTMLElement>('[data-testid="touch-selection-menu"]');
        if (!menu || !touchSelectionMenu) return;
        const viewport = window.visualViewport;
        const left = viewport?.offsetLeft ?? 0;
        const top = viewport?.offsetTop ?? 0;
        const width = viewport?.width ?? window.innerWidth;
        const height = viewport?.height ?? window.innerHeight;
        const box = menu.getBoundingClientRect();
        const editor = editorRef.current;
        const selection = editor?.getSelection();
        let anchorTop = touchSelectionMenu.y;
        let anchorBottom = touchSelectionMenu.y;
        if (editor && selection && !selection.isEmpty()) {
            const node = editor.getDomNode();
            const bounds = node?.getBoundingClientRect();
            const a = editor.getScrolledVisiblePosition({ lineNumber: selection.startLineNumber, column: selection.startColumn });
            const b = editor.getScrolledVisiblePosition({ lineNumber: selection.endLineNumber, column: selection.endColumn });
            if (bounds && a && b) {
                anchorTop = bounds.top + Math.min(a.top, b.top);
                anchorBottom = bounds.top + Math.max(a.top + a.height, b.top + b.height);
            }
        }
        const above = anchorTop - box.height - 8;
        const below = anchorBottom + 8;
        const y = above >= top + 8 ? above : below + box.height <= top + height - 8 ? below : Math.max(top + 8, Math.min(top + height - box.height - 8, above));
        const x = Math.max(left + 8, Math.min(left + width - box.width - 8, touchSelectionMenu.x));
        if (Math.abs(x - touchSelectionMenu.x) > .5 || Math.abs(y - touchSelectionMenu.y) > .5) setTouchSelectionMenu({ ...touchSelectionMenu, x, y });
    }, [touchSelectionMenu]);
    useEffect(() => {
        if (!touchSelectionMenu) return;
        const reposition = () => setTouchSelectionMenu((current) => current ? { ...current } : current);
        window.addEventListener('resize', reposition);
        window.addEventListener('scroll', reposition, true);
        window.visualViewport?.addEventListener('resize', reposition);
        window.visualViewport?.addEventListener('scroll', reposition);
        return () => {
            window.removeEventListener('resize', reposition);
            window.removeEventListener('scroll', reposition, true);
            window.visualViewport?.removeEventListener('resize', reposition);
            window.visualViewport?.removeEventListener('scroll', reposition);
        };
    }, [touchSelectionMenu]);
    const updateSemanticMarkers = useCallback(() => {
        const editor = editorRef.current;
        if (!editor) return;
        const editorNode = editor.getDomNode();
        const mountNode = editorNode?.parentElement;
        const minimapNode = editorNode?.querySelector<HTMLElement>('.minimap');
        const minimapBounds = minimapNode?.getBoundingClientRect();
        const mountBounds = mountNode?.getBoundingClientRect();
        const lineCount = Math.max(1, editor.getModel()?.getLineCount() ?? 1);
        const ranges = (alignmentRef.current?.semanticRanges ?? []).filter((range) =>
            language === 'lua' ? range.outputMarker !== false : range.sourceMarker !== false,
        ).sort((left, right) => left.sourceStartLine - right.sourceStartLine);
        const viewportHeight = editor.getLayoutInfo().height;
        const visibleMarkers = ranges.map((range, index) => {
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
            const sourceStart = range.sourceMarkerStartLine ?? range.sourceAnchorLine ?? range.sourceStartLine;
            const sourceEnd = range.sourceMarkerEndLine ?? range.sourceAnchorLine ?? range.sourceEndLine;
            const outputStart = range.outputMarkerStartLine ?? range.outputAnchorLine ?? range.outputStartLine;
            const outputEnd = range.outputMarkerEndLine ?? range.outputAnchorLine ?? range.outputEndLine;
            const previous = ranges[index - 1];
            const previousSourceEnd = previous && (previous.sourceMarkerEndLine ?? previous.sourceAnchorLine ?? previous.sourceEndLine);
            const previousOutputEnd = previous && (previous.outputMarkerEndLine ?? previous.outputAnchorLine ?? previous.outputEndLine);
            const previousSourceStart = previous && (previous.sourceMarkerStartLine ?? previous.sourceAnchorLine ?? previous.sourceStartLine);
            const previousOutputStart = previous && (previous.outputMarkerStartLine ?? previous.outputAnchorLine ?? previous.outputStartLine);
            const separatedBefore = Boolean(previous && previousSourceEnd !== undefined && previousOutputEnd !== undefined &&
                previousSourceStart !== undefined && previousOutputStart !== undefined &&
                sourceStart === previousSourceEnd + 1 && outputStart === previousOutputEnd + 1);
            const sourceSpan = sourceEnd - sourceStart + 1;
            const outputSpan = outputEnd - outputStart + 1;
            const miniStartLine = language === 'lua' ? outputStart : sourceStart;
            const miniEndLine = language === 'lua' ? outputEnd : sourceEnd;
            const minimap = minimapBounds && mountBounds && minimapBounds.height > 0 && sourceSpan !== outputSpan && {
                top: minimapBounds.top - mountBounds.top + (miniStartLine - 1) / lineCount * minimapBounds.height,
                height: Math.max(2, (miniEndLine - miniStartLine + 1) / lineCount * minimapBounds.height),
                left: minimapBounds.right - mountBounds.left - 3,
            };
            const gutterVisible = top + height >= -viewportHeight && top <= viewportHeight * 2;
            return { id: range.id, kind: range.kind, top, height, name: range.name, gutterVisible, separatedBefore, minimap: minimap || undefined };
        }).filter((marker) => marker.gutterVisible || marker.minimap);
        setSemanticMarkers((previous) => {
            if (previous.length === visibleMarkers.length && previous.every((marker, index) => {
                const next = visibleMarkers[index];
                return marker.id === next.id && marker.kind === next.kind && marker.gutterVisible === next.gutterVisible &&
                    marker.separatedBefore === next.separatedBefore && Math.abs(marker.top - next.top) < 1 &&
                    Math.abs(marker.height - next.height) < 1 && Math.abs((marker.minimap?.top ?? 0) - (next.minimap?.top ?? 0)) < 1 &&
                    Math.abs((marker.minimap?.height ?? 0) - (next.minimap?.height ?? 0)) < 1 &&
                    Math.abs((marker.minimap?.left ?? 0) - (next.minimap?.left ?? 0)) < 1;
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
    useEffect(() => () => {
        window.clearTimeout(conversionTimer.current);
        window.clearTimeout(touchSelectionMenuTimer.current);
        if (touchGestureRef.current) window.clearTimeout(touchGestureRef.current.timer);
    }, []);
    useEffect(() => () => touchCleanupRef.current.forEach((cleanup) => cleanup()), []);
    useEffect(() => {
        const onTouchMove = (event: TouchEvent) => {
            const active = touchDragRef.current;
            const touch = event.touches[0];
            if (!active || !touch) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            const { editor, drag } = active;
            if (drag.kind === 'minimap' && !drag.sliderGrab) {
                const ratio = Math.min(1, Math.max(0, (touch.clientY - (drag.minimapTop ?? 0)) / (drag.minimapHeight ?? 1)));
                editor.setScrollTop(ratio * drag.maxScrollTop);
            } else {
                const thumbTop = Math.min(drag.thumbTravel, Math.max(0, drag.startThumbTop + touch.clientY - drag.startY));
                editor.setScrollTop(thumbTop / drag.thumbTravel * drag.maxScrollTop);
            }
        };
        const onTouchEnd = () => {
            const wasMinimap = touchDragRef.current?.drag.kind === 'minimap';
            touchDragRef.current = null;
            if (wasMinimap) {
                window.clearTimeout(minimapRestoreTimer.current);
                minimapRestoreTimer.current = window.setTimeout(() => {
                    setMinimapZoomed(false);
                    editorRef.current?.updateOptions({ minimap: { scale: 1, showSlider: compactEditor ? 'always' : 'mouseover' } });
                }, 900);
            }
        };
        document.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
        document.addEventListener('touchend', onTouchEnd, true);
        document.addEventListener('touchcancel', onTouchEnd, true);
        return () => {
            document.removeEventListener('touchmove', onTouchMove, true);
            document.removeEventListener('touchend', onTouchEnd, true);
            document.removeEventListener('touchcancel', onTouchEnd, true);
        };
    }, [compactEditor]);
    const onEditorTouchStartCapture = (event: ReactTouchEvent<HTMLDivElement>) => {
        const editor = editorRef.current;
        const touch = event.touches[0];
        const target = event.target instanceof Element ? event.target : null;
        if (!editor || !touch || !target) return;
        const minimap = target.closest<HTMLElement>('.minimap');
        if (minimap) {
            const bounds = minimap.getBoundingClientRect();
            const sliderBounds = minimap.querySelector<HTMLElement>('.minimap-slider')?.getBoundingClientRect();
            const sliderGrab = Boolean(sliderBounds && touch.clientX >= sliderBounds.left && touch.clientX <= sliderBounds.right &&
                touch.clientY >= sliderBounds.top && touch.clientY <= sliderBounds.bottom);
            const thumbTravel = Math.max(0, bounds.height - (sliderGrab ? sliderBounds?.height ?? 0 : 0));
            const maxScrollTop = Math.max(0, editor.getScrollHeight() - editor.getLayoutInfo().height);
            if (!thumbTravel || !maxScrollTop) return;
            window.clearTimeout(minimapRestoreTimer.current);
            setMinimapZoomed(true);
            editor.updateOptions({ minimap: { scale: 2, showSlider: 'always' } });
            touchDragRef.current = { editor, drag: {
                kind: 'minimap', startY: touch.clientY,
                startThumbTop: sliderGrab && sliderBounds ? sliderBounds.top - bounds.top : 0,
                thumbTravel, maxScrollTop, minimapTop: bounds.top, minimapHeight: bounds.height, sliderGrab,
            } };
            event.preventDefault();
            event.stopPropagation();
            if (!sliderGrab) {
                const ratio = Math.min(1, Math.max(0, (touch.clientY - bounds.top) / bounds.height));
                editor.setScrollTop(ratio * maxScrollTop);
            }
            return;
        }
        const scrollbar = target.closest<HTMLElement>('.scrollbar.vertical:not(.invisible)');
        const slider = scrollbar?.querySelector<HTMLElement>('.slider');
        if (scrollbar && slider) {
            const trackBounds = scrollbar.getBoundingClientRect();
            const thumbBounds = slider.getBoundingClientRect();
            const thumbTravel = Math.max(0, trackBounds.height - thumbBounds.height);
            const maxScrollTop = Math.max(0, editor.getScrollHeight() - editor.getLayoutInfo().height);
            if (thumbTravel && maxScrollTop) {
                touchDragRef.current = { editor, drag: {
                    kind: 'scrollbar', startY: touch.clientY, startThumbTop: thumbBounds.top - trackBounds.top,
                    thumbTravel, maxScrollTop,
                } };
                event.preventDefault();
                event.stopPropagation();
                return;
            }
        }
        const editorTextSurface = target.closest('.monaco-editor');
        const editorControl = target.closest('.minimap, .scrollbar, .margin, .suggest-widget, .monaco-editor-hover, .monaco-editor-overlaymessage, .touch-selection-menu, .touch-selection-handle');
        if (!compactEditor || !editorTextSurface || editorControl) return;
        // Monaco's mobile editor relies on its hidden input receiving focus to
        // request the on-screen keyboard. Blank lines have no .view-lines text
        // target, so focus any editor surface synchronously during the trusted
        // gesture instead of requiring a rendered token or existing text.
        if (language === 'jass') focusEditorForTouch(editor);
        window.clearTimeout(touchSelectionMenuTimer.current);
        setTouchSelectionMenu(null);
        const position = getTouchPosition(editor, touch.clientX, touch.clientY);
        const gesture: TouchGesture = {
            x: touch.clientX, y: touch.clientY, position, moved: false, longPressed: false, timer: 0,
        };
        gesture.timer = window.setTimeout(() => {
            if (touchGestureRef.current !== gesture || gesture.moved || !gesture.position) return;
            gesture.longPressed = true;
            const selection = editor.getSelection();
            if (!selection || selection.isEmpty()) selectTouchWord(editor, gesture.position);
            else {
                selectionHandlesVisible.current = true;
                updateSelectionHandles();
            }
            openTouchSelectionMenuAfter(gesture.position, gesture.x, gesture.y);
        }, 480);
        touchGestureRef.current = gesture;
    };
    const onEditorPointerDownCapture = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!compactEditor || event.pointerType !== 'touch') return;
        const editor = editorRef.current;
        const target = event.target instanceof Element ? event.target : null;
        if (!editor || !target || target.closest('.suggest-widget, .monaco-editor-hover, .monaco-editor-overlaymessage')) return;
        const selection = editor.getSelection();
        const position = getTouchPosition(editor, event.clientX, event.clientY);
        if (!position) return;
        if (!selection || selection.isEmpty() || isPositionInsideSelection(position, selection)) return;
        editor.setSelection({ startLineNumber: position.lineNumber, startColumn: position.column,
            endLineNumber: position.lineNumber, endColumn: position.column }, 'mobile-touch-caret');
        selectionHandlesVisible.current = false;
        setSelectionHandles(null);
        setTouchSelectionMenu(null);
        tapSequenceRef.current = null;
    };
    const onEditorTouchMoveCapture = (event: ReactTouchEvent<HTMLDivElement>) => {
        const gesture = touchGestureRef.current;
        const touch = event.touches[0];
        if (!gesture || !touch) return;
        if (Math.hypot(touch.clientX - gesture.x, touch.clientY - gesture.y) > 10) {
            gesture.moved = true;
            window.clearTimeout(gesture.timer);
        }
    };
    const onEditorTouchEndCapture = (event: ReactTouchEvent<HTMLDivElement>) => {
        const gesture = touchGestureRef.current;
        if (!gesture) return;
        touchGestureRef.current = null;
        window.clearTimeout(gesture.timer);
        // iOS is stricter than desktop browsers about opening the virtual
        // keyboard from focus(). Reaffirm focus in the trusted touchend event
        // for taps, including blank lines with no Monaco hit-test position.
        if (!gesture.moved && language === 'jass' && editorRef.current) focusEditorForTouch(editorRef.current);
        const position = gesture.position;
        if (gesture.moved || gesture.longPressed || !position) return;
        const touch = event.changedTouches[0];
        if (!touch || Math.hypot(touch.clientX - gesture.x, touch.clientY - gesture.y) > 10) return;
        const now = Date.now();
        const previous = tapSequenceRef.current;
        const isSameSequence = previous && now - previous.at < 600 && Math.hypot(touch.clientX - previous.x, touch.clientY - previous.y) < 28;
        const count = isSameSequence ? previous.count + 1 : 1;
        const editor = editorRef.current;
        if (!editor) return;
        const currentSelection = editor.getSelection();
        if (currentSelection && !currentSelection.isEmpty() && !isPositionInsideSelection(position, currentSelection)) {
            editor.setSelection({ startLineNumber: position.lineNumber, startColumn: position.column,
                endLineNumber: position.lineNumber, endColumn: position.column }, 'mobile-touch-caret');
            selectionHandlesVisible.current = false;
            setSelectionHandles(null);
            setTouchSelectionMenu(null);
            tapSequenceRef.current = null;
            return;
        }
        if (count === 2) window.requestAnimationFrame(() => {
            selectTouchWord(editor, position);
            openTouchSelectionMenuAfter(position, gesture.x, gesture.y);
        });
        else if (count >= 3) {
            window.requestAnimationFrame(() => {
                selectTouchLine(editor, position);
                openTouchSelectionMenuAfter(position, gesture.x, gesture.y);
            });
            tapSequenceRef.current = null;
            return;
        }
        tapSequenceRef.current = { x: touch.clientX, y: touch.clientY, at: now, count };
    };
    const onEditorContextMenuCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
        if (!compactEditor) return;
        const target = event.target instanceof Element ? event.target : null;
        if (!target?.closest('.view-lines, .selected-text')) return;
        const editor = editorRef.current;
        if (!editor) return;
        event.preventDefault();
        event.stopPropagation();
        const position = getTouchPosition(editor, event.clientX, event.clientY);
        if (!position) return;
        if (editor.getSelection()?.isEmpty()) selectTouchWord(editor, position);
        openTouchSelectionMenuAfter(position, event.clientX, event.clientY);
    };
    const runTouchMenuAction = async (action: 'word' | 'line' | 'all' | 'copy' | 'cut' | 'paste') => {
        const editor = editorRef.current;
        const menu = touchSelectionMenu;
        if (!editor || !menu) return;
        touchMenuInteractionRef.current = true;
        const model = editor.getModel();
        if (!model) return;
        if (action === 'word') selectTouchWord(editor, menu.position);
        else if (action === 'line') selectTouchLine(editor, menu.position);
        else if (action === 'all') {
            const lineCount = model.getLineCount();
            applyTouchSelection(editor, { lineNumber: 1, column: 1 }, { lineNumber: lineCount, column: model.getLineMaxColumn(lineCount) });
        } else {
            const selection = editor.getSelection();
            const text = selection ? model.getValueInRange(selection) : '';
            if (action === 'copy' || action === 'cut') {
                try {
                    await navigator.clipboard.writeText(text);
                    if (action === 'cut' && language === 'jass' && selection && !selection.isEmpty()) {
                        editor.executeEdits('mobile-touch-cut', [{ range: selection, text: '' }]);
                    }
                } catch {
                    currentContext.current.setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
                }
            } else if (action === 'paste' && language === 'jass') {
                try {
                    const pasted = await navigator.clipboard.readText();
                    if (selection) editor.executeEdits('mobile-touch-paste', [{ range: selection, text: pasted, forceMoveMarkers: true }]);
                } catch {
                    currentContext.current.setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
                }
            }
        }
        setTouchSelectionMenu(null);
        editor.focus();
        window.requestAnimationFrame(() => { touchMenuInteractionRef.current = false; });
    };
    const startSelectionHandleDrag = (edge: 'start' | 'end', event: ReactPointerEvent<HTMLButtonElement>) => {
        const editor = editorRef.current;
        const selection = editor?.getSelection();
        if (!selection || !editor) return;
        const moving = edge === 'start'
            ? { lineNumber: selection.startLineNumber, column: selection.startColumn }
            : { lineNumber: selection.endLineNumber, column: selection.endColumn };
        selectionHandleDragRef.current = { edge, moving, pointerId: event.pointerId, screenX: event.clientX, screenY: event.clientY, fixed: edge === 'start'
            ? { lineNumber: selection.endLineNumber, column: selection.endColumn }
            : { lineNumber: selection.startLineNumber, column: selection.startColumn } };
        try { event.currentTarget.setPointerCapture(event.pointerId); } catch { /* Synthetic pointer events used by tests have no active pointer. */ }
        event.preventDefault();
        event.stopPropagation();
    };
    const stopSelectionHandleDrag = () => { selectionHandleDragRef.current = null; };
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
        <div className="editor-shell" data-testid={language === 'lua' ? 'lua-editor' : 'jass-editor'} data-language={editorLanguage} data-minimap-zoomed={minimapZoomed}
            onTouchStartCapture={onEditorTouchStartCapture} onTouchMoveCapture={onEditorTouchMoveCapture}
            onTouchEndCapture={onEditorTouchEndCapture} onTouchCancelCapture={onEditorTouchEndCapture}
            onPointerDownCapture={onEditorPointerDownCapture}
            onContextMenuCapture={onEditorContextMenuCapture}>
            <div className="editor-mount">
                <MonacoEditor width="100%" height="100%" language={editorLanguage}
                    path={`file:///workspace/${language}/${tab?.id ?? (language === 'lua' ? 'empty' : context.activeTabId)}`}
                    theme={language === 'lua' ? 'vs-dark' : 'vjass-dark'} value={content}
                    options={{ ...options, contextmenu: true, readOnly: language === 'lua', wordWrap: 'off',
                        quickSuggestions: { other: true, comments: false, strings: false },
                        suggestOnTriggerCharacters: true,
                        wordBasedSuggestions: 'matchingDocuments',
                        fontSize: compactEditor ? 16 : 14,
                        minimap: { enabled: true, scale: minimapZoomed ? 2 : 1, showSlider: compactEditor ? 'always' : 'mouseover' },
                        overviewRulerLanes: compactEditor ? 0 : 3,
                        scrollbar: {
                            vertical: compactEditor ? 'visible' : 'auto',
                            verticalScrollbarSize: compactEditor ? 16 : 14,
                        },
                        ariaLabel: language === 'lua' ? 'Lua source editor' : 'vJASS source editor' }}
                    beforeMount={(monaco) => { registerJassLanguage(monaco); registerLuaLanguage(monaco); }}
                    onMount={(editor, monaco) => {
                        editorRef.current = editor;
                        setMountedEditor(editor);
                        updateSemanticMarkers();
                        const editorNode = editor.getDomNode();
                        const zoomMinimap = (zoomed: boolean) => {
                            window.clearTimeout(minimapRestoreTimer.current);
                            setMinimapZoomed(zoomed);
                            editor.updateOptions({ minimap: { scale: zoomed ? 2 : 1, showSlider: compactEditor ? 'always' : 'mouseover' } });
                        };
                        const restoreMinimapZoomSoon = () => {
                            window.clearTimeout(minimapRestoreTimer.current);
                            minimapRestoreTimer.current = window.setTimeout(() => zoomMinimap(false), 900);
                        };
                        const onMinimapPointerOver = (event: PointerEvent) => {
                            const target = event.target;
                            if (target instanceof Element && target.closest('.minimap-slider')) zoomMinimap(true);
                        };
                        const onMinimapPointerOut = (event: PointerEvent) => {
                            const target = event.target;
                            const related = event.relatedTarget;
                            if (!(target instanceof Element) || !target.closest('.minimap')) return;
                            if (related instanceof Element && related.closest('.minimap-slider')) return;
                            const minimap = target.closest('.minimap');
                            if (related instanceof Element && minimap?.contains(related)) return;
                            restoreMinimapZoomSoon();
                        };
                        if (editorNode) {
                            touchCleanupRef.current.forEach((cleanup) => cleanup());
                            touchCleanupRef.current = [];
                            editorNode.addEventListener('pointerover', onMinimapPointerOver);
                            editorNode.addEventListener('pointerout', onMinimapPointerOut);
                            touchCleanupRef.current.push(() => {
                                editorNode.removeEventListener('pointerover', onMinimapPointerOver);
                                editorNode.removeEventListener('pointerout', onMinimapPointerOut);
                            });
                            editor.onDidDispose(() => {
                                if (editorRef.current === editor) {
                                    editorRef.current = null;
                                    setMountedEditor(null);
                                }
                                window.clearTimeout(minimapRestoreTimer.current);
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
                                link.expectedVertical = { editor: targetEditor, top: targetScrollTop, left: targetEditor.getScrollLeft() };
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
                        editor.onDidChangeCursorPosition(() => {
                            const link = scrollLink.current;
                            const peer = language === 'jass' ? link.lua : link.jass;
                            if (!peer || link.syncing) return;
                            syncHorizontalFrom(editor, peer);
                        });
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
                                if (Math.abs(event.scrollTop - expected.top) <= 1 && Math.abs(event.scrollLeft - expected.left) <= 1) return;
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
                            window.clearTimeout(touchSelectionMenuTimer.current);
                            setTouchSelectionMenu(null);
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
                                if (position && model) {
                                    const line = model.getLineContent(position.lineNumber);
                                    const firstContentColumn = model.getLineFirstNonWhitespaceColumn(position.lineNumber);
                                    if (/^\s*\}\s*$/u.test(line) && firstContentColumn > 1) {
                                        const indentation = line.slice(0, firstContentColumn - 1);
                                        const { insertSpaces, tabSize } = model.getOptions();
                                        const indentUnit = insertSpaces ? ' '.repeat(tabSize) : '\t';
                                        const nextIndentation = indentation.endsWith(indentUnit)
                                            ? indentation.slice(0, -indentUnit.length)
                                            : indentation.replace(/[ \t]{1,4}$/u, '');
                                        editor.executeEdits('vjass-zinc-brace-outdent', [{
                                            range: new monaco.Range(position.lineNumber, 1, position.lineNumber, firstContentColumn),
                                            text: nextIndentation,
                                        }]);
                                    }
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
                    {semanticMarkers.map((marker) => <Fragment key={marker.id}>
                        {marker.gutterVisible && <span data-range-id={marker.id} data-range-kind={marker.kind}
                            className={'semantic-mapping-range' + (marker.separatedBefore ? ' semantic-mapping-separated' : '')}
                            title={`${marker.name} semantic mapping`} style={{ top: marker.top, height: marker.height }} />}
                        {marker.minimap && <span data-minimap-range-id={marker.id} data-range-kind={marker.kind}
                            className={'semantic-minimap-indicator' + (marker.separatedBefore ? ' semantic-mapping-separated' : '')}
                            style={{ top: marker.minimap.top, height: marker.minimap.height, left: marker.minimap.left }} />}
                    </Fragment>)}
                </div>
            </div>
            {compactEditor && touchSelectionMenu && createPortal(<div className="touch-selection-menu" aria-label="Text selection actions"
                data-testid="touch-selection-menu" style={{ left: touchSelectionMenu.x, top: touchSelectionMenu.y }}
                onPointerDown={(event) => { touchMenuInteractionRef.current = true; event.stopPropagation(); }}
                onPointerUp={() => window.requestAnimationFrame(() => { touchMenuInteractionRef.current = false; })}
                onPointerCancel={() => { touchMenuInteractionRef.current = false; }}>
                {touchMenuPage > 0 && <button className="touch-selection-menu-nav" type="button" aria-label="Previous actions" onClick={() => setTouchMenuPage((page) => page - 1)}>‹</button>}
                <div className="touch-selection-menu-items" role="menu">
                {touchMenuPage === 0 && <>
                <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('word')}>Select word</button>
                <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('line')}>Select line</button>
                </>}
                {touchMenuPage === 1 && <>
                <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('all')}>Select all</button>
                <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('copy')}>Copy</button>
                </>}
                {touchMenuPage === 2 && language === 'jass' && <>
                    <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('cut')}>Cut</button>
                    <button type="button" role="menuitem" onClick={() => void runTouchMenuAction('paste')}>Paste</button>
                </>}
                </div>
                {touchMenuPage < (language === 'jass' ? 2 : 1) && <button className="touch-selection-menu-nav" type="button" aria-label="More actions" onClick={() => setTouchMenuPage((page) => page + 1)}>›</button>}
            </div>, document.body)}
            {compactEditor && selectionHandles && createPortal(<>
                {(['start', 'end'] as const).map((edge) => {
                    const point = selectionHandles[edge];
                    return <button key={edge} type="button" className="touch-selection-handle"
                        aria-label={`Move selection ${edge}`} data-testid={`touch-selection-handle-${edge}`}
                        style={{ left: point.x - 22, top: point.y - 5 }}
                        onPointerDown={(event) => startSelectionHandleDrag(edge, event)}
                        onPointerUp={stopSelectionHandleDrag} onPointerCancel={stopSelectionHandleDrag} />;
                })}
            </>, document.body)}
        </div>
    </section>;
}

function SemanticMappingConnectors({ alignment }: { alignment?: SourceAlignment }) {
    const [geometry, setGeometry] = useState<{ width: number; height: number; paths: Array<{ id: string; d: string; separatorD?: string }> }>({ width: 0, height: 0, paths: [] });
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
                })).sort((left, right) => markerLineRange(left, 'source')[0] - markerLineRange(right, 'source')[0]);
                const rawPaths = connectorRanges.flatMap((range) => {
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
                    const [sourceStart, sourceEnd] = markerLineRange(range, 'source');
                    const [outputStart, outputEnd] = markerLineRange(range, 'output');
                    return [{ id: range.id, d: `M ${x1} ${sourceTop} C ${x1 + curve} ${sourceTop}, ${x2 - curve} ${outputTop}, ${x2} ${outputTop} L ${x2} ${outputBottom} C ${x2 - curve} ${outputBottom}, ${x1 + curve} ${sourceBottom}, ${x1} ${sourceBottom} Z`,
                        sourceStart, sourceEnd, outputStart, outputEnd, sourceTop, sourceBottom, outputTop, outputBottom, x1, x2, curve }];
                });
                const paths = rawPaths.map((path, index) => {
                    const next = rawPaths[index + 1];
                    if (!next || path.sourceEnd + 1 !== next.sourceStart || path.outputEnd + 1 !== next.outputStart) return { id: path.id, d: path.d };
                    const sourceY = (path.sourceBottom + next.sourceTop) / 2;
                    const outputY = (path.outputBottom + next.outputTop) / 2;
                    const separatorCurve = Math.min(20, Math.max(8, (path.x2 - path.x1) * 0.45));
                    return { id: path.id, d: path.d,
                        separatorD: `M ${path.x1} ${sourceY} C ${path.x1 + separatorCurve} ${sourceY}, ${path.x2 - separatorCurve} ${outputY}, ${path.x2} ${outputY}` };
                });
                setGeometry((current) => {
                    const unchanged = current.width === bounds.width && current.height === bounds.height && current.paths.length === paths.length &&
                        current.paths.every((path, index) => path.id === paths[index]?.id && path.d === paths[index]?.d &&
                            path.separatorD === paths[index]?.separatorD);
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
        {geometry.paths.map((path) => <Fragment key={path.id}>
            <path data-range-id={path.id} d={path.d} className="semantic-mapping-connector" />
            {path.separatorD && <path d={path.separatorD} data-separates-after={path.id} className="semantic-mapping-separator" />}
        </Fragment>)}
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
