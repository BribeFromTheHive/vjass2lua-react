import { useContext, useMemo, useRef, useState } from 'react';
import { ConfigContext } from '../../ConfigContext.ts';
import { convertEditorSource } from '../convertEditorSource.ts';
import ExportLuaDialog from '../ExportLuaDialog.tsx';
import Config from '../configurables/config.tsx';
import { detectSourceKind } from '../../parsing-modules/sourceKind.ts';
import './buttons.css';

const TopButtonsComponent = () => {
    const context = useContext(ConfigContext);
    const [showExport, setShowExport] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const shareButton = useRef<HTMLButtonElement>(null);
    const { missingDependencies, setMissingDependencies } = context;
    const {
        codeInput,
        setCodeInput,
        setSourceLanguage,
        setNeedsConversion,
    } = context;

    const active = context.tabs.find((tab) => tab.id === context.activeTabId);
    const activeKind = useMemo(() => active?.sourceTabId ? 'lua' : detectSourceKind(codeInput), [active?.sourceTabId, codeInput]);
    const output = context.tabs.filter((tab) => tab.sourceTabId);
    const activeLua = context.tabs.find((tab) => tab.id === context.activeLuaTabId && tab.language === 'lua');
    const canShare = Boolean(activeLua?.source.trim());
    const sourceTabs = context.tabs.filter((tab) => tab.language === 'jass' && tab.source.trim());
    const hasUnconvertedSources = sourceTabs.some((tab) =>
        context.tabs.find((outputTab) => outputTab.sourceTabId === tab.id && outputTab.name === tab.name)?.sourceSnapshot?.replace(/\r\n?/gu, '\n') !== tab.source.replace(/\r\n?/gu, '\n'));
    const canConvert = activeKind !== 'lua' && hasUnconvertedSources;

    const controls = [
        {
            text: 'Share',
            icon: '\u2197',
            compactLabel: 'Share',
            title: 'Copy or download generated Lua',
            clickHandler: () => setShowExport(true),
        },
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
    const conversionModes = [
        { value: 'automatic', label: 'Convert automatically' },
        { value: 'manual', label: 'Convert manually' },
        { value: 'paste', label: 'Convert automatically on paste' },
        { value: 'paste-copy', label: 'Convert & copy on paste' },
    ] as const;
    const chooseConversionMode = (mode: typeof conversionModes[number]['value']) => {
        context.setConversionMode(mode);
        if (mode === 'manual' && hasUnconvertedSources) convertEditorSource(context);
    };

    return (
        <>
        <div className="button-container">
            <div className="button-row" role="toolbar" aria-label="Source actions">
                <div className="button-group button-group-primary">
                    <label className={'conversion-mode-control' + (canConvert && activeKind === 'jass' ? ' conversion-mode-ready' : '')}>
                        <select aria-label="Conversion mode" className={'conversion-mode-select btn btn-primary' +
                            (canConvert && activeKind === 'jass' ? ' btn-recommended' : '')}
                            value={context.conversionMode}
                            onChange={(event) => chooseConversionMode(event.target.value as typeof conversionModes[number]['value'])}>
                            {conversionModes.map((mode) => <option key={mode.value} value={mode.value}>{mode.label}</option>)}
                        </select>
                        <span className="conversion-mode-chevron" aria-hidden="true">⌄</span>
                    </label>
                    {context.conversionMode === 'manual' && <button type="button" className={'btn btn-primary convert-now' + (canConvert ? ' btn-recommended' : '')}
                        aria-label="Convert now" title="Convert current source files to Lua" disabled={!canConvert}
                        onClick={() => convertEditorSource(context)}><span aria-hidden="true">↻</span> Convert</button>}
                    <button type="button" aria-label="Share" title="Copy or download generated Lua" ref={shareButton}
                        aria-haspopup="dialog" disabled={!canShare}
                        className={'btn btn-primary' + (canShare ? ' btn-recommended' : '')}
                        onClick={() => setShowExport(true)}>
                        <span className="action-icon" aria-hidden="true">↗</span>
                        <span className="action-label">Share</span>
                        <span className="action-label-compact" aria-hidden="true">Share</span>
                    </button>
                </div>
                <button type="button" className="mobile-menu-toggle" aria-label="Open actions menu"
                    aria-expanded={showMobileMenu} onClick={() => setShowMobileMenu((open) => !open)}>
                    <span /><span /><span />
                </button>
                <div className={'button-group button-group-utility' + (showMobileMenu ? ' mobile-menu-open' : '')}>
                    {controls.slice(1).map((control) => (
                        <button
                            key={control.text}
                            type="button"
                            aria-label={control.text}
                            title={control.title}
                            disabled={activeKind === 'lua'}
                            className="btn btn-primary btn-zinc"
                            onClick={control.clickHandler}
                        >
                            <span
                                className="action-icon"
                                aria-hidden="true"
                                data-compact-icon={'compactIcon' in control ? control.compactIcon : undefined}
                            >
                                {control.icon}
                            </span>
                            <span className="action-label">{control.text}</span>
                            <span className="action-label-compact" aria-hidden="true">{control.compactLabel}</span>
                        </button>
                    ))}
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
                <button type="button" className="dependency-modal-close" aria-label="Close" onClick={() => setMissingDependencies([])}>x</button>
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
