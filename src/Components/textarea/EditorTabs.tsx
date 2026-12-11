import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ConfigContext, type EditorTab } from '../../ConfigContext.ts';
import ExportLuaDialog from '../ExportLuaDialog.tsx';
import './editorTabs.css';

const filename = (tab: EditorTab) => tab.name + (tab.language === 'lua' ? '.lua' : '.j');

interface MenuTarget {
    language: EditorTab['language'];
    tab?: EditorTab;
    trigger: HTMLElement;
    x: number;
    y: number;
}

function RenameTabDialog({ tab, onSave, onClose }: {
    tab: EditorTab;
    onSave: (name: string) => void;
    onClose: () => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState(tab.name);
    const name = value.trim().replace(/\.j$/iu, '');
    const valid = Boolean(name) && !/[<>:"/\\|?*]/u.test(name) && ![...name].some((character) => (character.codePointAt(0) ?? 0) < 32) && !/[. ]$/u.test(name);
    useEffect(() => {
        if (!dialog.current?.open) dialog.current?.showModal();
        input.current?.select();
    }, []);
    return (
        <dialog ref={dialog} className="export-dialog rename-tab-dialog" aria-labelledby="rename-tab-title" onClose={onClose}>
            <form onSubmit={(event) => {
                event.preventDefault();
                if (valid) {
                    dialog.current?.close();
                    onSave(name);
                }
            }}>
                <h2 id="rename-tab-title">Rename vJASS file</h2>
                <label htmlFor="rename-tab-input">File name</label>
                <div className="rename-tab-field">
                    <input ref={input} id="rename-tab-input" value={value}
                        aria-describedby="rename-tab-suffix" onChange={(event) => setValue(event.target.value)} />
                    <span id="rename-tab-suffix">.j</span>
                </div>
                {!valid && <p>Enter a valid filename.</p>}
                <footer>
                    <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
                    <button type="submit" className="export-download" disabled={!valid}>Rename</button>
                </footer>
            </form>
        </dialog>
    );
}

export default function EditorTabs({ language }: { language: EditorTab['language'] }) {
    const context = useContext(ConfigContext);
    const groupsRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [menu, setMenu] = useState<MenuTarget>();
    const [rename, setRename] = useState<MenuTarget>();
    const [share, setShare] = useState<MenuTarget>();

    useEffect(() => {
        const tab = groupsRef.current?.querySelector('[aria-selected="true"]')?.parentElement;
        const strip = tab?.parentElement;
        if (!tab || !strip) return;
        const visible = strip.getBoundingClientRect();
        const bounds = tab.getBoundingClientRect();
        if (bounds.left < visible.left) strip.scrollLeft += bounds.left - visible.left;
        else if (bounds.right > visible.right) strip.scrollLeft += bounds.right - visible.right;
    }, [context.activeTabId]);

    useLayoutEffect(() => {
        const element = menuRef.current;
        if (!menu || !element) return;
        const { width, height } = element.getBoundingClientRect();
        element.style.left = Math.max(8, Math.min(menu.x, window.innerWidth - width - 8)) + 'px';
        element.style.top = Math.max(8, Math.min(menu.y, window.innerHeight - height - 8)) + 'px';
        element.querySelector('button')?.focus();
    }, [menu]);

    useEffect(() => {
        if (!menu) return;
        const dismiss = (event: PointerEvent) => {
            if (!menuRef.current?.contains(event.target as Node)) setMenu(undefined);
        };
        window.addEventListener('pointerdown', dismiss, true);
        return () => window.removeEventListener('pointerdown', dismiss, true);
    }, [menu]);

    const open = (language: EditorTab['language'], trigger: HTMLElement, tab?: EditorTab, point?: { x: number; y: number }) => {
        const rect = trigger.getBoundingClientRect();
        setMenu({ language, trigger, tab, x: point?.x ?? rect.left, y: point?.y ?? rect.bottom });
    };
    const closeMenu = () => {
        setMenu(undefined);
        menu?.trigger.focus();
    };
    const copy = async (tab: EditorTab) => {
        closeMenu();
        try {
            await navigator.clipboard.writeText(tab.source);
            context.setStatus({ kind: 'success', message: 'Copied ' + filename(tab) + ' to clipboard.' });
        } catch {
            context.setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
        }
    };
    const tabs = context.tabs.filter((tab) => tab.language === language);
    const shareableTabs = tabs.filter((tab) => tab.source.trim());
    const menuTab = menu?.tab;
    const renameTarget = rename;
    const renameTab = renameTarget?.tab;
    const label = language === 'jass' ? 'vJASS' : 'Lua';
    const activeId = language === 'jass' ? context.activeTabId : context.activeLuaTabId;
    return (
        <div className="editor-tab-groups" ref={groupsRef}>
            <section className="editor-tab-group" aria-label={label}
                        onContextMenu={(event) => {
                            event.preventDefault();
                            const trigger = event.currentTarget.querySelector<HTMLButtonElement>('.editor-tab-group-label');
                            if (trigger) open(language, trigger, undefined, { x: event.clientX, y: event.clientY });
                        }}>
                        <button type="button" className="editor-tab-group-label"
                            title={label + ' file actions'} aria-haspopup="menu" aria-expanded={menu?.language === language && !menu.tab}
                            onClick={(event) => open(language, event.currentTarget)} aria-label={label + ' menu'}>
                            <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                                <circle cx="8" cy="3" r="1.25" /><circle cx="8" cy="8" r="1.25" /><circle cx="8" cy="13" r="1.25" />
                            </svg>
                        </button>
                        <div className="editor-tabs" role="tablist" aria-label={label}>
                            {tabs.map((tab) => {
                                const active = tab.id === activeId;
                                return (
                                    <div className={'editor-tab' + (active ? ' active' : '')} key={tab.id}
                                        data-tab-id={tab.id}
                                        onContextMenu={(event) => {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            const trigger = event.currentTarget.querySelector<HTMLButtonElement>('[role="tab"]');
                                            if (trigger) open(language, trigger, tab, { x: event.clientX, y: event.clientY });
                                        }}>
                                        <button type="button" role="tab" aria-selected={active} aria-haspopup="menu"
                                            title={filename(tab) + ' · right-click for file actions'}
                                            onClick={(event) => active ? open(language, event.currentTarget, tab) : context.activateTab(tab.id)}
                                            onKeyDown={(event) => {
                                                if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;
                                                event.preventDefault();
                                                open(language, event.currentTarget, tab);
                                            }}>{filename(tab)}</button>
                                        <button type="button" className="editor-tab-close" aria-label={'Close ' + filename(tab)}
                                            onClick={() => context.closeTab(tab.id)}>x</button>
                                    </div>
                                );
                            })}
                        </div>
                        {language === 'jass' && <button type="button" className="editor-tab-add" onClick={context.addTab}
                            aria-label="Add source tab" title="Add source tab">+</button>}
                    </section>
            {menu && createPortal(
                <div ref={menuRef} className="editor-tab-menu" role="menu"
                    aria-label={menu.tab ? filename(menu.tab) + ' actions' : menu.language + ' group actions'}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            event.preventDefault();
                            closeMenu();
                            return;
                        }
                        if (event.key === 'Tab') {
                            closeMenu();
                            return;
                        }
                        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
                        event.preventDefault();
                        const items = [...event.currentTarget.querySelectorAll('button')];
                        const index = items.indexOf(document.activeElement as HTMLButtonElement);
                        const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
                            : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
                        items[next]?.focus();
                    }}>
                    {menu.tab && menu.language === 'jass' && (
                        <button type="button" role="menuitem" onClick={() => { setRename(menu); setMenu(undefined); }}>Rename file…</button>
                    )}
                    {menu.language === 'lua' && <>
                        {menuTab?.source.trim() && <button type="button" role="menuitem" onClick={() => void copy(menuTab)}>
                            Copy {filename(menuTab)} to clipboard
                        </button>}
                        {shareableTabs.length > 0 && <button type="button" role="menuitem" onClick={() => { setShare(menu); setMenu(undefined); }}>Share Lua…</button>}
                    </>}
                    {menuTab && <button type="button" role="menuitem" onClick={() => {
                        setMenu(undefined);
                        context.closeTab(menuTab.id);
                    }}>Close tab</button>}
                    <button type="button" role="menuitem" onClick={() => {
                        setMenu(undefined);
                        context.closeTabGroup(menu.language);
                    }}>Close all tabs in group</button>
                </div>, document.body)}
            {renameTab && renameTarget && <RenameTabDialog tab={renameTab} onSave={(name) => {
                context.renameTab(renameTab.id, name);
                setRename(undefined);
                renameTarget.trigger.focus();
            }} onClose={() => {
                setRename(undefined);
                renameTarget.trigger.focus();
            }} />}
            {share && shareableTabs.length > 0 && <ExportLuaDialog tabs={shareableTabs} onClose={() => {
                setShare(undefined);
                share.trigger.focus();
            }} />}
        </div>
    );
}
