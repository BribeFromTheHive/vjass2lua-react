import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ConfigContext, type ConversionMode } from '../../ConfigContext.ts';
import { convertEditorSource } from '../convertEditorSource.ts';
import ExportLuaDialog from '../ExportLuaDialog.tsx';
import Config from '../configurables/config.tsx';
import { detectSourceKind } from '../../parsing-modules/sourceKind.ts';
import './buttons.css';

const conversionModes: ReadonlyArray<{ value: ConversionMode; label: string }> = [
    { value: 'automatic', label: 'Convert automatically' },
    { value: 'manual', label: 'Convert manually' },
    { value: 'paste-copy', label: 'Convert & copy on paste' },
];

const ShareIcon = () => <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
    <path d="M6 3h7v7M13 3 6 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11 9v4H3V5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
</svg>;

const TopButtonsComponent = () => {
    const context = useContext(ConfigContext);
    const [showExport, setShowExport] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [showConversionMenu, setShowConversionMenu] = useState(false);
    const shareButton = useRef<HTMLButtonElement>(null);
    const conversionControl = useRef<HTMLDivElement>(null);
    const conversionMenuTrigger = useRef<HTMLButtonElement>(null);
    const { missingDependencies, setMissingDependencies } = context;
    const { codeInput, setCodeInput, setSourceLanguage, setNeedsConversion } = context;

    const active = context.tabs.find((tab) => tab.id === context.activeTabId);
    const activeKind = useMemo(() => active?.sourceTabId ? 'lua' : detectSourceKind(codeInput), [active?.sourceTabId, codeInput]);
    const output = context.tabs.filter((tab) => tab.sourceTabId);
    const activeLua = context.tabs.find((tab) => tab.id === context.activeLuaTabId && tab.language === 'lua');
    const canShare = Boolean(activeLua?.source.trim());
    const sourceTabs = context.tabs.filter((tab) => tab.language === 'jass' && tab.source.trim());
    const hasUnconvertedSources = sourceTabs.some((tab) =>
        context.tabs.find((outputTab) => outputTab.sourceTabId === tab.id && outputTab.name === tab.name)?.sourceSnapshot?.replace(/\r\n?/gu, '\n') !== tab.source.replace(/\r\n?/gu, '\n'));
    const canConvert = activeKind !== 'lua' && hasUnconvertedSources;
    const currentConversionMode = conversionModes.find((mode) => mode.value === context.conversionMode) ?? conversionModes[0];

    const chooseConversionMode = (mode: ConversionMode) => {
        setShowConversionMenu(false);
        context.setConversionMode(mode);
        if (mode === 'manual' && hasUnconvertedSources) convertEditorSource(context);
        window.requestAnimationFrame(() => conversionMenuTrigger.current?.focus());
    };

    useEffect(() => {
        if (!showConversionMenu) return undefined;
        const handlePointer = (event: PointerEvent) => {
            if (!conversionControl.current?.contains(event.target as Node)) setShowConversionMenu(false);
        };
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setShowConversionMenu(false);
                conversionMenuTrigger.current?.focus();
            }
        };
        document.addEventListener('pointerdown', handlePointer, true);
        document.addEventListener('keydown', handleKey, true);
        return () => {
            document.removeEventListener('pointerdown', handlePointer, true);
            document.removeEventListener('keydown', handleKey, true);
        };
    }, [showConversionMenu]);

    const utilityControls = [
        {
            text: 'Add {zinc} wrapper',
            icon: '+',
            compactIcon: '{zinc}',
            compactLabel: '',
            title: 'Wrap the current source in a Zinc block',
            clickHandler: () => {
                setCodeInput(`//! zinc\n${codeInput}\n//! endzinc`);
                setSourceLanguage('jass');
                setNeedsConversion(true);
            },
        },
    ] as const;

    return (
        <>
            <div className="button-container">
                <div className="button-row" role="toolbar" aria-label="Source actions">
                    <div className="button-group button-group-primary">
                        <div className="conversion-mode-control" ref={conversionControl}>
                            <button type="button" className={'btn btn-primary conversion-mode-action' +
                                (canConvert && activeKind === 'jass' ? ' btn-recommended' : '')}
                                data-mode={context.conversionMode}
                                aria-label={context.conversionMode === 'manual' ? 'Convert now' : 'Conversion mode: ' + currentConversionMode.label}
                                title="Convert the current source files to Lua" disabled={!canConvert}
                                onClick={() => convertEditorSource(context, undefined, undefined, {
                                    copy: context.conversionMode === 'paste-copy',
                                })}>{currentConversionMode.label}</button>
                            <button ref={conversionMenuTrigger} type="button" className="btn btn-primary conversion-mode-toggle"
                                aria-label="Open conversion mode menu" aria-haspopup="menu" aria-expanded={showConversionMenu}
                                title="Choose conversion mode" onClick={() => setShowConversionMenu((open) => !open)}>
                                <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
                                    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            {showConversionMenu && <div className="conversion-mode-menu" role="menu" aria-label="Conversion modes"
                                onKeyDown={(event) => {
                                    if (event.key === 'Escape') {
                                        event.preventDefault();
                                        setShowConversionMenu(false);
                                        conversionMenuTrigger.current?.focus();
                                    }
                                }}>
                                {conversionModes.map((mode) => <button key={mode.value} type="button" role="menuitemradio"
                                    aria-checked={context.conversionMode === mode.value}
                                    onClick={() => chooseConversionMode(mode.value)}>
                                    <span>{mode.label}</span>
                                    {context.conversionMode === mode.value && <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none">
                                        <path d="m3 8 3.2 3.2L13 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>}
                                </button>)}
                            </div>}
                        </div>
                        <button type="button" aria-label="Share" title="Copy or download generated Lua" ref={shareButton}
                            aria-haspopup="dialog" disabled={!canShare}
                            className={'btn btn-primary share-action' + (canShare ? ' btn-recommended' : '')}
                            onClick={() => setShowExport(true)}>
                            <span className="action-icon"><ShareIcon /></span>
                            <span className="action-label">Share</span>
                            <span className="action-label-compact" aria-hidden="true">Share</span>
                        </button>
                    </div>
                    <button type="button" className="mobile-menu-toggle" aria-label="Open actions menu"
                        aria-expanded={showMobileMenu} onClick={() => setShowMobileMenu((open) => !open)}>
                        <span /><span /><span />
                    </button>
                    <div className={'button-group button-group-utility' + (showMobileMenu ? ' mobile-menu-open' : '')}>
                        {utilityControls.map((control) => <button key={control.text} type="button"
                            aria-label={control.text} title={control.title} disabled={activeKind === 'lua'}
                            className="btn btn-primary btn-zinc" onClick={control.clickHandler}>
                            <span className="action-icon" aria-hidden="true" data-compact-icon={control.compactIcon}>{control.icon}</span>
                            <span className="action-label">{control.text}</span>
                            <span className="action-label-compact" aria-hidden="true">{control.compactLabel}</span>
                        </button>)}
                        <Config />
                    </div>
                </div>
            </div>
            {showExport && canShare && <ExportLuaDialog tabs={output} onClose={() => {
                setShowExport(false);
                shareButton.current?.focus();
            }} />}
            {missingDependencies.length > 0 && <div className="dependency-modal-backdrop" role="presentation">
                <section className="dependency-modal" role="dialog" aria-modal="true" aria-labelledby="dependency-title">
                    <button type="button" className="dependency-modal-close" aria-label="Close" onClick={() => setMissingDependencies([])}>×</button>
                    <h2 id="dependency-title">Required library missing</h2>
                    <p>Conversion was stopped because these required libraries are not open in a source tab:</p>
                    <ul>{missingDependencies.map((name) => <li key={name}>{name}</li>)}</ul>
                    <p>Add each dependency in a new tab, then convert again.</p>
                    <button type="button" onClick={() => setMissingDependencies([])}>OK</button>
                </section>
            </div>}
        </>
    );
};

export default TopButtonsComponent;
