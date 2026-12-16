# Changelog and issue evidence

This file tracks user reported bugs and feature work alongside release notes.
Each entry records the request, its regression coverage, and test evidence.
GitHub issue numbers are the identifiers; entries awaiting a GitHub issue stay
unnumbered.

## In progress

### Selection-aware touch action menu

- **Report:** With Monaco text selected, put Copy first and remove redundant
  selection commands. Without a selection, hide Copy and Cut; with a
  multi-line selection, hide Select line.
- **Change:** Published `monaco-mobile@0.2.3` with the selection-aware menu,
  then `0.2.4` with caret placement at an unselected long-press. This app now
  depends on and locks `monaco-mobile@0.2.4`.
- **Regression tests:** `tests/mobileTouchSelection.spec.ts` checks that an
  unselected long press has no clipboard actions, an existing selection puts
  Copy first and omits Select word, and a multi-line selection omits Select
  line. The package also covers these states in `tests/demo.spec.ts`.
- **Baseline:** The app's pinned 0.2.2 source auto-selected a word on long
  press and used a static action list. I could not run the app's baseline
  browser tests in this Cloud runner because WebKit's system libraries are
  missing.
- **Validation:** `npm run lint`, `npm run test:unit` (96/96), and
  `npm run build` passed locally. The first GitHub mobile run passed 70 tests
  and exposed two stale expectations (word replacement on long-press and the
  translucent menu snapshot). With 0.2.4, the next run confirmed the caret
  fix; it passed 69 tests, then failed on an obsolete third-page assertion
  after Copy and Cut were filtered. That assertion is removed; final CI and
  deployment verification are pending. The next run passed the feature test's
  menu checks but exposed a stale hit-test expectation: the new Paste action
  includes an icon, so the test now identifies it by its accessible name. The
  focused Chromium Playwright test passes locally after generating a Linux
  snapshot for this runner; the checked-in snapshots remain platform-specific.
- **GitHub:** [BribeFromTheHive/monaco-mobile#2](https://github.com/BribeFromTheHive/monaco-mobile/issues/2).

### Mobile Monaco selection handles drift after scrolling

- **Report:** After selecting text in Monaco, scrolling, clicking outside the
  editor, scrolling or selecting outside text, then returning to the editor,
  the mobile selection handles can appear at stale screen coordinates.
- **Change:** The fix is owned by `monaco-mobile`: coalesce page and visual
  viewport scroll/resize events and refresh handles/menu in the next animation
  frame, after viewport and editor layout movement settles. The app now consumes
  published package 0.2.2 and no longer carries its temporary compatibility
  refresh; the duplicate app-level regression test has been removed.
- **Regression test:** The package demo test
  [tests/demo.spec.ts](https://github.com/BribeFromTheHive/monaco-mobile/blob/97df2ba/tests/demo.spec.ts)
  keeps a Monaco selection active, selects external heading text, scrolls the
  page, then simulates a late 24 px editor layout shift immediately after a
  scroll event. It checks both handle coordinates against the selected word.
- **Baseline:**
  `npm run test:e2e:mobile -- --grep "selection handles stay aligned"` with the
  app refresh temporarily removed: Android Chromium failed with 22 px of
  vertical drift; Firefox touch failed with 22.5 px; iOS WebKit passed.
- **Package red/green:** Before the fix,
  `npm run test:e2e -- --grep "selection handles stay aligned"` in Monaco Mobile
  failed with 24 px of handle drift. After the fix, that regression passed;
  the full Monaco Mobile E2E suite passed (5/5), and package/demo builds
  succeeded. Trusted publishing of `monaco-mobile@0.2.2` completed from GitHub
  Actions with provenance after all 5 E2E tests passed.
- **App integration:** After updating the app to `monaco-mobile@0.2.2` and
  removing its temporary refresh workaround,
  `npm run test:e2e:mobile -- --grep "double tap selects a word and shows draggable selection handles" --workers=1`
  passed on Android Chromium, iOS WebKit, and Firefox touch (3/3).
  `npm run build` also passed; Vite reported existing nested-CSS and bundle-size
  warnings.
- **GitHub:** Related tracking issue filed in the extracted Monaco Mobile
  project: [BribeFromTheHive/monaco-mobile#1](https://github.com/BribeFromTheHive/monaco-mobile/issues/1)
  (iOS selection handles and edit menu appear detached from the selected text).

### Keep the Monaco Mobile dependency current

- **Request:** Update `vjass2lua-react` when a new `monaco-mobile` npm version
  is released.
- **Change:** Dependabot checks npm dependencies daily and opens a reviewable
  update pull request for `monaco-mobile`, including the package manifest and
  lockfile.
- **Validation:** Dependabot configuration is committed in the app. It checks
  npm daily and opens a reviewable update PR after a new package version is
  published.
