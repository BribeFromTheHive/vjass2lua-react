import { transcompileBatch } from '../parsing-modules/transcompile.ts';
import { detectSourceKind } from '../parsing-modules/sourceKind.ts';
import { diagnosticLines } from '../parsing-modules/diagnostics.ts';
import { detectResourceName, findMissingDependencies } from '../parsing-modules/dependencies.ts';
import type { ConfigContextType, EditorTab } from '../ConfigContext.ts';

export interface ConversionOptions {
    automatic?: boolean;
    pasteSession?: boolean;
    copy?: boolean;
}

export const convertEditorSource = (
    context: ConfigContextType,
    source?: string,
    dependencies?: readonly string[],
    options: ConversionOptions = {},
) => {
    const active = context.tabs.find((tab) => tab.id === context.activeTabId);
    const exampleIds = dependencies ? new Set<string>() : undefined;
    const target = exampleIds && (active?.sourceTabId || active?.source.trim()) ? undefined : active;
    const tabs = [...context.tabs];
    let selectedId = target?.id ?? context.activeTabId;
    if (source !== undefined) {
        const input = {
            ...(target ?? context.createTab(source)),
            source, name: !exampleIds && target?.customName ? target.name : detectResourceName(source) ?? target?.name ?? 'Untitled',
            customName: !exampleIds && target?.customName,
            language: 'jass' as const, conversionErrors: undefined,
        };
        selectedId = input.id;
        exampleIds?.add(input.id);
        const index = tabs.findIndex((tab) => tab.id === input.id);
        if (index < 0) tabs.push(input);
        else tabs[index] = input;
        const background: EditorTab[] = [];
        for (const dependency of dependencies ?? []) {
            const existing = tabs.find((tab) => !tab.sourceTabId && tab.source === dependency);
            const tab = existing ?? context.createTab(dependency);
            if (!existing) background.push(tab);
            if (!tabs.some((output) => output.sourceTabId === tab.id && output.name === tab.name)) exampleIds?.add(tab.id);
        }
        tabs.splice(tabs.indexOf(input) + 1, 0, ...background);
        context.setTabs(tabs, selectedId);
    }

    const inputs = tabs.filter((tab) => !tab.sourceTabId && tab.source.trim());
    const classified = inputs.map((tab) => ({ tab, kind: detectSourceKind(tab.source) }));
    const selected = classified.find(({ tab }) => tab.id === selectedId);
    if (source === undefined && (active?.sourceTabId || selected?.kind === 'lua')) {
        context.setStatus({ kind: 'info', message: 'This tab already contains Lua.' });
        return;
    }
    const selectedInputs = classified.filter(({ tab }) => !exampleIds || exampleIds.has(tab.id));
    const pending = selectedInputs.filter(({ kind }) => kind !== 'lua').map(({ tab }) => tab);
    const peerSources = classified.filter(({ tab, kind }) => kind === 'jass' && exampleIds && !exampleIds.has(tab.id))
        .map(({ tab }) => tab.source);
    if (!pending.length) {
        context.setStatus({ kind: 'error', message: 'Paste or enter vJASS code first.' });
        return;
    }

    const { missingRequired, skippedOptional } = findMissingDependencies(
        pending.map((tab) => tab.source),
        peerSources,
    );
    if (missingRequired.length) {
        context.setMissingDependencies(missingRequired);
        context.setStatus({ kind: 'error', message: `Missing required libraries: ${missingRequired.join(', ')}.` });
        return;
    }

    try {
        const valid = selectedInputs.filter(({ kind }) => kind === 'jass').map(({ tab }) => tab);
        const results = transcompileBatch(valid.map((tab) => tab.source), context, peerSources);
        const byId = new Map(valid.map((tab, index) => [tab.id, results[index]]));
        for (const { tab, kind } of selectedInputs) {
            if (kind === 'unknown') byId.set(tab.id, {
                code: tab.source, processor: 'unsupported', fatalDiagnostics: ['No recognizable vJASS or Zinc syntax.'],
            });
        }
        const failed = pending.filter((tab) => byId.get(tab.id)?.fatalDiagnostics?.length);
        if (failed.length) {
            context.setTabs(tabs.map((tab) => ({ ...tab, conversionErrors: byId.get(tab.id)?.fatalDiagnostics })), selectedId);
            const errors = byId.get(selectedId)?.fatalDiagnostics;
            context.setStatus({
                kind: 'error',
                message: errors?.length ? errors.join('\n')
                    : 'Conversion stopped. See diagnostics in ' + failed.map((tab) => tab.name).join(', ') + '.',
                lines: diagnosticLines(errors ?? []),
            });
            return;
        }
        const names = pending.map((tab) => tab.name);
        const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];
        const message = names.length === 1 && /^Untitled \d+$/.test(list)
            ? 'Converted to Lua.'
            : `Converted ${list} to Lua.`;
        const outputs = new Map(valid.map((tab) => {
            const mappedId = context.findAutoOutputId(tab.id);
            const existing = options.pasteSession ? undefined
                : tabs.find((output) => output.id === mappedId) ??
                    tabs.find((output) => output.sourceTabId === tab.id && output.name === tab.name);
            const result = byId.get(tab.id);
            if (!result) throw new Error(`No conversion result was produced for ${tab.name}.`);
            const id = options.automatic
                ? context.getAutoOutputId(tab.id, existing?.id)
                : existing?.id ?? `${tab.id}-lua-${encodeURIComponent(tab.name)}`;
            return [tab.id, {
                id,
                name: tab.name,
                source: result.code,
                sourceTabId: tab.id,
                sourceSnapshot: tab.source,
                autoManaged: options.automatic || existing?.autoManaged,
                language: 'lua' as const,
            }] as const;
        }));
        const replacements = new Map([...outputs.values()].map((output) => [output.id, output]));
        const existingIds = new Set(tabs.map((tab) => tab.id));
        const updated = tabs.flatMap<EditorTab>((tab) => {
            const replacement = replacements.get(tab.id);
            if (replacement) return [replacement];
            const output = outputs.get(tab.id);
            if (!output) return [tab];
            const input = { ...tab, conversionErrors: undefined };
            return existingIds.has(output.id) ? [input] : [input, output];
        });
        context.setTabs(updated, outputs.get(selectedId)?.id ?? selectedId);
        context.setNeedsConversion(false);
        context.setStatus(skippedOptional.length ? {
            kind: 'info',
            message: `${message} Optional libraries not included: ${skippedOptional.join(', ')}.`,
        } : { kind: 'success', message });
        if (options.copy) {
            const activeOutput = outputs.get(selectedId);
            if (activeOutput && typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(activeOutput.source).catch(() => {
                    context.setStatus({ kind: 'error', message: 'Clipboard access was denied.' });
                });
            }
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Conversion failed.';
        context.setStatus({ kind: 'error', message, lines: diagnosticLines([message]) });
    }
};
