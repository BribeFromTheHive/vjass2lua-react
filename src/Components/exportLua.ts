import { strToU8, zipSync } from 'fflate';
import type { EditorTab } from '../ConfigContext.ts';

export const getLuaFiles = (tabs: readonly EditorTab[]) => {
    const names = new Set<string>();
    return tabs.filter((tab) => tab.source.trim()).map((tab) => {
        const base = [...tab.name].map((character) => {
            const code = character.codePointAt(0) ?? 0;
            return /[<>:"/\\|?*]/u.test(character) || code < 32 ? '_' : character;
        }).join('').replace(/[. ]+$/u, '') || 'Untitled';
        let name = `${base}.lua`;
        for (let suffix = 2; names.has(name.toLowerCase()); suffix++) {
            name = `${base} (${suffix}).lua`;
        }
        names.add(name.toLowerCase());
        return { name, source: tab.source };
    });
};

export const exportLua = (files: ReturnType<typeof getLuaFiles>) => {
    if (!files.some((file) => file.source.trim())) return;
    const single = files.length === 1;
    const now = new Date();
    const timestamp = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate(), now.getHours(), now.getMinutes()]
        .map((part) => String(part).padStart(2, '0')).join('');
    const name = single ? files[0].name : `vJass2Lua-${timestamp}.zip`;
    const bytes = single ? strToU8(files[0].source)
        : zipSync(Object.fromEntries(files.map((file) => [file.name, strToU8(file.source)])));
    const url = URL.createObjectURL(new Blob([new Uint8Array(bytes).buffer], {
        type: single ? 'text/plain;charset=utf-8' : 'application/zip',
    }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};
