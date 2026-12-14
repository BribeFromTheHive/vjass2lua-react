# Changelog and issue evidence

This file tracks user reported bugs and feature work alongside release notes.
Each entry records the request, its regression coverage, and test evidence.
GitHub issue numbers are the identifiers; entries awaiting a GitHub issue stay
unnumbered.

## In progress

### Mobile Monaco selection handles drift after scrolling

- **Report:** After selecting text in Monaco, scrolling, clicking outside the
  editor, scrolling or selecting outside text, then returning to the editor,
  the mobile selection handles can appear at stale screen coordinates.
- **Change:** Refresh the `monaco-mobile` selection controller on page and
  visual viewport scroll/resize in the next animation frame. The deferred
  refresh accounts for viewport/layout movement that settles after the initial
  scroll event.
- **Regression test:** `tests/mobileTouchSelection.spec.ts` keeps an editor
  selection active, selects external heading text, scrolls the page, then
  simulates a late 24 px editor layout shift immediately after a scroll event.
  It checks each handle against the selected word's rendered coordinates. The
  late shift models the timing race; the outside text selection is created with
  a DOM Range rather than a physical native text-selection gesture.
- **Baseline:**
  `npm run test:e2e:mobile -- --grep "selection handles stay aligned"` with the
  app refresh temporarily removed: Android Chromium failed with 22 px of
  vertical drift; Firefox touch failed with 22.5 px; iOS WebKit passed.
- **After change:** The same command with the app refresh restored passed on
  Android Chromium, iOS WebKit, and Firefox touch (3/3).
- **Project scope:** The regression is limited to the dedicated touch/mobile
  projects; default desktop Chromium does not expose its custom Monaco handles
  after a synthetic external DOM Range selection. It is now skipped only in
  that desktop project and remains covered by the mobile matrix. The failing
  CI run was `[chromium]` at this assertion: no start-handle element was
  rendered after the simulated outside selection.
- **Verification after scope fix:**
  `npm run test:e2e -- --workers=2` — 71 passed, 1 skipped.
  `npm run test:e2e:mobile -- --grep "selection handles stay aligned" --workers=1`
  — Android Chromium, iOS WebKit, and Firefox touch passed (3/3).
- **GitHub:** Related tracking issue filed in the extracted Monaco Mobile
  project: [BribeFromTheHive/monaco-mobile#1](https://github.com/BribeFromTheHive/monaco-mobile/issues/1)
  (iOS selection handles and edit menu appear detached from the selected text).

### Keep the Monaco Mobile dependency current

- **Request:** Update `vjass2lua-react` when a new `monaco-mobile` npm version
  is released.
- **Change:** Dependabot checks npm dependencies daily and opens a reviewable
  update pull request for `monaco-mobile`, including the package manifest and
  lockfile.
- **Validation:** Configuration is committed with this change; GitHub will
  exercise the schedule and pull-request flow after push.
