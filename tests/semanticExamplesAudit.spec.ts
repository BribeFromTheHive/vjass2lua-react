import { expect, test } from '@playwright/test';

const examples = ['Damage Engine', 'RetroFade', 'Table', 'Custom Projectiles'];
type AnchorObservation = { text: string; top: number; height: number; delta: number; step: number };

test.describe('semantic gutter walkthrough of built-in examples', () => {
    for (const example of examples) {
        test(`${example} maps only meaningful compiler expansions while scrolling`, async ({ page }) => {
            test.setTimeout(180_000);
            await page.setViewportSize({ width: 1440, height: 1000 });
            await page.goto('/');
            await page.getByRole('tab', { name: 'Examples' }).click();
            await page.getByRole('button', { name: `Open ${example} example` }).click();

            const sourcePane = page.getByTestId('jass-editor');
            const outputPane = page.getByTestId('lua-editor');
            const sourceInput = sourcePane.locator('.monaco-editor textarea.inputarea');
            await expect(sourcePane.locator('.monaco-editor .view-lines')).toBeVisible();
            await expect(outputPane.locator('.monaco-editor .view-lines')).toBeVisible();
            await expect(sourcePane.locator('.monaco-editor .view-line').filter({ hasText: /[A-Za-z0-9]/u }).first()).toBeVisible({ timeout: 15_000 });
            await expect(outputPane.locator('.monaco-editor .view-line').filter({ hasText: /[A-Za-z0-9]/u }).first()).toBeVisible({ timeout: 15_000 });
            await sourceInput.focus();
            await page.keyboard.press('Control+Home');

            const observed = new Map<string, { source?: AnchorObservation; output?: AnchorObservation }>();
            const maxSteps = example === 'Damage Engine' ? 120 : example === 'Table' ? 75 : example === 'Custom Projectiles' ? 65 : 12;
            for (let step = 0; step < maxSteps; step += 1) {
                const snapshots = await page.evaluate(() => (['jass', 'lua'] as const).map((language) => {
                    const pane = document.querySelector<HTMLElement>(`[data-testid="${language === 'jass' ? 'jass-editor' : 'lua-editor'}"]`);
                    if (!pane) return { language, lines: [], markers: [], viewport: { top: 0, bottom: 0 } };
                    const viewport = pane.querySelector<HTMLElement>('.monaco-editor')?.getBoundingClientRect();
                    const lines = [...pane.querySelectorAll<HTMLElement>('.monaco-editor .view-line')].map((element) => {
                        const bounds = element.getBoundingClientRect();
                        return { top: bounds.top, bottom: bounds.bottom, text: (element.textContent ?? '').replace(/\u00a0/gu, ' ') };
                    });
                    const markers = [...pane.querySelectorAll<HTMLElement>('.semantic-mapping-range')].map((element) => {
                        const bounds = element.getBoundingClientRect();
                        return { id: element.dataset.rangeId ?? '', title: element.title, top: bounds.top, bottom: bounds.bottom };
                    });
                    return { language, lines, markers, viewport: { top: viewport?.top ?? 0, bottom: viewport?.bottom ?? 0 } };
                }));
                for (const snapshot of snapshots) {
                    const side = snapshot.language === 'jass' ? 'source' : 'output';
                    for (const marker of snapshot.markers) {
                        if (snapshot.lines.length === 0) continue;
                        if (marker.bottom <= snapshot.viewport.top || marker.top >= snapshot.viewport.bottom) continue;
                        const visibleMarkerTop = Math.max(marker.top, snapshot.viewport.top);
                        const visibleMarkerBottom = Math.min(marker.bottom, snapshot.viewport.bottom);
                        const markerMidpoint = (visibleMarkerTop + visibleMarkerBottom) / 2;
                        const covered = snapshot.lines.filter((line) => line.bottom > visibleMarkerTop + 1 && line.top < visibleMarkerBottom - 1);
                        const nearest = snapshot.lines.reduce<{ line: typeof snapshot.lines[number]; delta: number } | undefined>((best, line) => {
                            const delta = Math.abs((line.top + line.bottom) / 2 - markerMidpoint);
                            return !best || delta < best.delta ? { line, delta } : best;
                        }, undefined);
                        if (!nearest?.line.text.trim()) continue;
                        expect(nearest?.delta, `${marker.id} marker ${marker.top}-${marker.bottom} should align to a rendered editor line; nearest ${nearest?.line.text.trim()} at ${nearest?.line.top}-${nearest?.line.bottom}`).toBeLessThan(20);
                        if (!nearest || covered.length === 0) continue;
                        const text = covered.map((line) => line.text.trim()).join(' / ');
                        const report = observed.get(marker.id) ?? {};
                        if (!report[side] || text.split(' / ').length > report[side]!.text.split(' / ').length) {
                            report[side] = { text, top: marker.top, height: marker.bottom - marker.top, delta: nearest.delta, step };
                        }
                        observed.set(marker.id, report);
                    }
                }
                await page.keyboard.press('PageDown');
                await page.waitForTimeout(40);
            }

            const report = [...observed.entries()].map(([id, sides]) => `${id}: ${sides.source?.text ?? '—'} ⇄ ${sides.output?.text ?? '—'} (Δ${sides.source?.delta ?? '—'}/${sides.output?.delta ?? '—'})`);
            expect(report.length, `${example} should expose semantic expansions in the walkthrough`).toBeGreaterThan(0);
            for (const [id, sides] of observed) {
                expect(id).not.toMatch(/comment/iu);
                for (const [side, observation] of [['source', sides.source], ['output', sides.output]] as const) {
                    if (!observation) continue;
                    expect(observation.text).toBeTruthy();
                    if (side === 'source' && id.startsWith('method-')) expect(observation.text).toMatch(/^.*\bmethod\s+/iu);
                    if (side === 'source' && id.startsWith('function-')) expect(observation.text).toMatch(/^.*\bfunction\s+/iu);
                    if (side === 'output' && /^(?:method|function)-/u.test(id)) expect(observation.text).toMatch(/\bfunction\s+|---@/iu);
                    if (id.startsWith('module-')) expect(observation.text).toMatch(side === 'source' ? /^(?:module|implement)\s+/iu : /^vJass\.implement\(/iu);
                    if (!id.startsWith('directive-')) {
                        const markedRows = observation.text.split(' / ');
                        const annotations = side === 'output' && /^(?:method|function)-/u.test(id);
                        expect(markedRows.every((row) => !/^(?:\/\*|\*|--|\/\/)/u.test(row) || annotations && /^---@/u.test(row)), id).toBe(true);
                    }
                }
            }
            if (example === 'RetroFade') {
                const module = [...observed.entries()].find(([id]) => id.startsWith('module-RetroTimerModule-'));
                expect(module?.[1].source?.text).toMatch(/module RetroTimerModule/iu);
                expect(module?.[1].output?.text).toMatch(/vJass\.implement\('RetroTimerModule'/iu);
            }
        });
    }
});
