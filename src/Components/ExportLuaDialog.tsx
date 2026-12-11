import { useEffect, useRef, useState } from 'react';
import type { EditorTab } from '../ConfigContext.ts';
import { exportLua, getLuaFiles } from './exportLua.ts';

export default function ExportLuaDialog({ tabs, onClose }: { tabs: EditorTab[]; onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const [feedback, setFeedback] = useState('');
    useEffect(() => {
        const element = dialog.current;
        if (!element) return;
        if (!element.open) element.showModal();
        heading.current?.focus();
        const onEscape = (event: KeyboardEvent) => {
            if (event.key !== 'Escape' || !element.open) return;
            event.preventDefault();
            event.stopPropagation();
            element.close();
        };
        window.addEventListener('keydown', onEscape, true);
        return () => window.removeEventListener('keydown', onEscape, true);
    }, []);

    const files = getLuaFiles(tabs);
    const copy = async (name: string, source: string) => {
        try {
            await navigator.clipboard.writeText(source);
            setFeedback(`Copied ${name} to clipboard.`);
        } catch {
            setFeedback(`Could not copy ${name}. Clipboard access was denied.`);
        }
    };

    return (
        <dialog ref={dialog} className="export-dialog" aria-labelledby="export-title" onClose={onClose}
            onCancel={(event) => {
                event.preventDefault();
                event.currentTarget.close();
            }}>
            <header>
                <h2 id="export-title" ref={heading} tabIndex={-1}>Share Lua</h2>
                <button className="export-close" type="button" aria-label="Close share dialog"
                    onClick={() => dialog.current?.close()}><span className="export-close-icon" aria-hidden="true" /></button>
            </header>
            <ul>
                {files.map(({ name, source }) => (
                    <li key={name}>
                        <span className="export-filename">{name}</span>
                        <button type="button" className="export-copy" aria-label={`Copy ${name} to clipboard`}
                            onClick={() => void copy(name, source)}>
                            <span className="export-copy-icon" aria-hidden="true" />
                            Copy
                        </button>
                    </li>
                ))}
            </ul>
            <footer>
                {files.length > 0
                    ? <button className="export-download" type="button" onClick={() => exportLua(files)}>
                        <span className="export-download-icon" aria-hidden="true">{'\u2193'}</span>
                        {files.length === 1 ? 'Download Lua file' : 'Download all as ZIP'}
                    </button>
                    : <p className="export-empty">No Lua files are available to share.</p>}
            </footer>
            <p role="status">{feedback}</p>
        </dialog>
    );
}
