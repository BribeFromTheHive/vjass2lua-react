import React, { useRef } from 'react';
import { useState } from 'react';
import { configModel } from './Components/configurables/config.model.ts';
import { detectResourceName } from './parsing-modules/dependencies.ts';
import { isGeneratedLua } from './parsing-modules/transcompile.ts';
import { diagnosticLines } from './parsing-modules/diagnostics.ts';

export interface EditorTab {
    id: string;
    name: string;
    source: string;
    language: 'jass' | 'lua';
    sourceTabId?: string;
    sourceSnapshot?: string;
    autoManaged?: boolean;
    customName?: boolean;
    conversionErrors?: string[];
}

export type ConversionMode = 'automatic' | 'manual' | 'paste-copy';

const sameSource = (left: string | undefined, right: string) =>
    left?.replace(/\r\n?/gu, '\n') === right.replace(/\r\n?/gu, '\n');

export const useConfigState = () => {
    const [spacing, setSpacing] = useState(4);
    const [config, setConfig] = useState(configModel);
    const [codeInput, setCodeInput] = useState('');
    const [sourceLanguage, setSourceLanguage] = useState<'jass' | 'lua'>('jass');
    const [tabs, setTabs] = useState<EditorTab[]>([{ id: 'tab-1', name: 'Untitled 1', source: '', language: 'jass' }]);
    const [activeTabId, setActiveTabId] = useState('tab-1');
    const [activeLuaTabId, setActiveLuaTabId] = useState<string>();
    const [conversionMode, setConversionMode] = useState<ConversionMode>('automatic');
    const activeTabRef = useRef(activeTabId);
    activeTabRef.current = activeTabId;
    const nextTab = useRef(2);
    const nextAutoOutput = useRef(1);
    const autoOutputIds = useRef(new Map<string, string>());
    const getAutoOutputId = (sourceTabId: string, preferredId?: string) => {
        const current = autoOutputIds.current.get(sourceTabId);
        if (current) return current;
        const id = preferredId ?? `${sourceTabId}-auto-lua-${nextAutoOutput.current++}`;
        autoOutputIds.current.set(sourceTabId, id);
        return id;
    };
    const findAutoOutputId = (sourceTabId: string) => autoOutputIds.current.get(sourceTabId);
    const beginAutoOutputSession = (sourceTabId: string) => autoOutputIds.current.delete(sourceTabId);
    const setEditorSource = (source: string) => {
        setCodeInput(source);
        const generated = isGeneratedLua(source);
        const resourceName = generated ? undefined : detectResourceName(source);
        setTabs((current) => current.map((tab) => tab.id === activeTabRef.current
            ? tab.source === source ? tab : {
                ...tab, source, conversionErrors: undefined,
                name: tab.customName ? tab.name : resourceName ?? (generated ? tab.name : `Untitled ${tab.id.slice(4)}`),
            }
            : tab));
    };
    const setEditorLanguage = (language: 'jass' | 'lua') => {
        setSourceLanguage(language);
        setTabs((current) => current.map((tab) => tab.id === activeTabRef.current ? { ...tab, language } : tab));
    };
    const activateTab = (id: string) => {
        const tab = tabs.find((item) => item.id === id);
        if (!tab) return;
        if (tab.language === 'lua') { setActiveLuaTabId(id); return; }
        setActiveTabId(id);
        setCodeInput(tab.source);
        setSourceLanguage(tab.language);
        const output = tabs.find((candidate) => candidate.sourceTabId === tab.id && candidate.name === tab.name);
        setNeedsConversion(tab.language === 'jass' && Boolean(tab.source.trim()) && !sameSource(output?.sourceSnapshot, tab.source));
        setFocusLine(undefined);
        setStatus(tab.conversionErrors?.length
            ? { kind: 'error', message: tab.conversionErrors.join('\n'), lines: diagnosticLines(tab.conversionErrors) }
            : { kind: 'idle', message: '' });
    };
    const activateLuaTab = (id: string) => {
        if (tabs.some((tab) => tab.id === id && tab.language === 'lua')) setActiveLuaTabId(id);
    };
    const createTab = (source = ''): EditorTab => {
        const number = nextTab.current++;
        return { id: `tab-${number}`, name: detectResourceName(source) ?? `Untitled ${number}`, source, language: 'jass' };
    };
    const addTab = () => {
        const tab = createTab();
        setTabs((current) => [...current, tab]);
        setActiveTabId(tab.id);
        setCodeInput('');
        setSourceLanguage('jass');
        setNeedsConversion(false);
    };
    const closeTabs = (ids: string[]) => {
        const closing = tabs.filter((tab) => ids.includes(tab.id));
        const remaining = tabs.filter((tab) => !ids.includes(tab.id));
        let retainedSource: EditorTab | undefined;
        if (!remaining.some((tab) => tab.language === 'jass')) {
            const lastSource = closing.find((tab) => tab.language === 'jass');
            if (lastSource) {
                retainedSource = { ...lastSource, source: '', sourceSnapshot: undefined, conversionErrors: undefined };
                remaining.push(retainedSource);
            }
        }
        if (!remaining.length) remaining.push(createTab());
        const current = remaining.find((tab) => tab.id === activeTabId);
        const index = tabs.findIndex((tab) => tab.id === activeTabId);
        const next = current ?? (ids.includes(activeTabId) && retainedSource
            ? retainedSource
            : remaining[Math.min(Math.max(0, index - 1), remaining.length - 1)]);
        setTabsAndSync(remaining, next.id);
        if (!current) {
            setNeedsConversion(next.language === 'jass' && Boolean(next.source.trim()));
            setFocusLine(undefined);
            setStatus({ kind: 'idle', message: '' });
        }
    };
    const closeTab = (id: string) => closeTabs([id]);
    const closeTabGroup = (language: EditorTab['language']) =>
        closeTabs(tabs.filter((tab) => tab.language === language).map((tab) => tab.id));
    const renameTab = (id: string, name: string) => {
        setTabs((current) => current.map((tab) => tab.id === id && tab.language === 'jass'
            ? { ...tab, name, customName: true }
            : tab));
    };
    const setTabsAndSync = (updated: EditorTab[], selectedId = activeTabId) => {
        setTabs(updated);
        const active = updated.find((tab) => tab.id === selectedId);
        if (active?.language === 'lua') { setActiveLuaTabId(active.id); return; }
        if (active) {
            setActiveTabId(active.id);
            setCodeInput(active.source);
            setSourceLanguage(active.language);
        }
    };
    const [needsConversion, setNeedsConversion] = useState(false);
    const [missingDependencies, setMissingDependencies] = useState<string[]>([]);
    const [focusLine, setFocusLine] = useState<number | undefined>();
    const isConverted = useRef(false);
    const prevText = useRef('');
    const [status, setStatus] = useState<{
        kind: 'idle' | 'success' | 'error' | 'info';
        message: string;
        lines?: number[];
    }>({ kind: 'idle', message: '' });
    return {
        spacing,
        setSpacing,
        config,
        setConfig,
        codeInput,
        setCodeInput: setEditorSource,
        sourceLanguage,
        setSourceLanguage: setEditorLanguage,
        tabs,
        activeTabId,
        activeLuaTabId,
        conversionMode,
        setConversionMode,
        getAutoOutputId,
        findAutoOutputId,
        beginAutoOutputSession,
        activateTab,
        activateLuaTab,
        addTab,
        createTab,
        closeTab,
        closeTabGroup,
        renameTab,
        setTabs: setTabsAndSync,
        needsConversion,
        setNeedsConversion,
        missingDependencies,
        setMissingDependencies,
        focusLine,
        setFocusLine,
        isConverted,
        prevText,
        status,
        setStatus,
    };
};

export type ConfigContextType = ReturnType<typeof useConfigState>;

export const ConfigContext = React.createContext<ConfigContextType>(
    null as unknown as ConfigContextType,
);
