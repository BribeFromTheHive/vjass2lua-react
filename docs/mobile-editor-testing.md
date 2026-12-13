# Mobile editor verification

## Automated coverage in this repository

`tests/mobileTouchSelection.spec.ts` runs in Chromium Android, WebKit iOS and
Firefox touch emulation through `npm run test:e2e:mobile`. The interaction tests
use Playwright touch and keyboard input against Monaco's rendered editor. They
cover source typing, word/line selection, drag handles, selection menu actions,
menu dismissal, collapsed selections, focus changes, and desktop behavior.
The compact selection menu has platform-specific screenshot baselines under
`tests/mobileTouchSelection.spec.ts-snapshots/`.

The rendering assertions measure the menu's viewport dimensions, translucency,
blur, touch target size, overflow-page actions, and hit testing. Snapshot changes
must be reviewed in the relevant browser before updating baselines.

## Limits and current gaps

Browser emulation does not reproduce an iOS/Android keyboard, native selection
toolbar, operating-system clipboard prompt, real IME composition, or all visual
viewport resize behavior. Tests that use `page.keyboard` exercise browser input
events and Monaco's hidden textarea; they do not prove physical keyboard or IME
behavior.

The app had initialized Monaco from `editor.api`, which omits Monaco's editor
contributions, including its suggest controller and built-in word completion
provider. Initialization now uses `editor.main`; it keeps completion behavior
inside Monaco and does not add a JASS/Lua replacement provider. The mobile
regression exercises automatic word suggestions, live filtering, touch
acceptance, caret continuation, undo/redo, and widget placement in the visible
viewport.

## Physical-device acceptance checklist

Before a mobile release, check on current iOS Safari and Android Chrome:

1. Type ordinary source, use punctuation, autocorrect and IME composition.
2. Confirm the OS keyboard opens, resizes the visual viewport, and leaves the
   caret and suggestion UI visible.
3. Select words and lines; drag both handles forward, backward and across one
   another, including while the editor is scrolled.
4. Open the custom action menu in portrait and landscape, use every page, and
   confirm neither the selected text nor handles are covered.
5. Copy, cut and paste after granting clipboard access; check undo and redo.
6. Switch between source and output editors repeatedly and verify inactive
   selection UI disappears.
7. Type and accept completions, continue typing, then undo and redo.

Record device model, OS version, browser version, and any keyboard or clipboard
permission prompts with release verification notes.

## Verification run on 13 December 2026

- `npm run lint`: passed.
- `npm run test:unit`: 94 passed across 8 files.
- `npm run build`: passed. Vite still reports a nested CSS rule warning and a
  large application bundle warning.
- `playwright test --config=playwright.mobile.config.ts --workers=1`: 45 passed
  across Chromium Android, WebKit iOS and Firefox touch emulation, including
  autocomplete, selection, menu, and scrolling regressions.
- The 70-test default Playwright run had failures in app fixture find/search,
  pane scroll alignment, Zinc closing-brace indentation, and a RetroFade
  semantic-scroll case. The mobile cases that failed in that run passed when
  rerun individually after the corresponding lifecycle fixes. The non-mobile
  failures reproduced in a focused rerun and still need investigation.
