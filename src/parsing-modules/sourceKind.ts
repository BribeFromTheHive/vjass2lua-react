import luaparse from 'luaparse';
import { scanSource } from './syntax/sourceScanner.ts';

const jassWords = new Set([
    'library', 'scope', 'struct', 'module', 'interface', 'globals', 'endglobals',
    'native', 'type', 'takes', 'endfunction', 'endmethod', 'set', 'call', 'endloop', 'endif',
]);

export const detectSourceKind = (source: string): 'jass' | 'lua' | 'unknown' => {
    const tokens = scanSource(source);
    if (tokens.some(({ kind, text }) => kind === 'comment' &&
        /^(?:\/\/!|--!)\s*(?:zinc|novjass|textmacro|runtextmacro)\b/u.test(text))) return 'jass';
    try {
        const parsed = luaparse.parse(source, { luaVersion: '5.3' }) as { body: unknown[] };
        if (parsed.body.length) return 'lua';
    } catch {
        // JASS and Zinc have their own syntax checks during conversion.
    }
    return tokens.some(({ kind, text }) => kind === 'word' && jassWords.has(text)) ? 'jass' : 'unknown';
};
