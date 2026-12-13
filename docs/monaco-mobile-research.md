# Monaco mobile support research

Research checked on 13 December 2026. This is a practical comparison for the
current vJass2Lua integration, not a claim that the surveyed projects are the
only Monaco mobile work.

## Existing implementation: monaco-touch-selection

The public MIT-licensed `pot-mot/monaco-touch-selection` project remains
accessible. Its README documents a TypeScript helper, CSS import, customizable
menu tools (copy, cut, paste, select all, undo, redo and close), and a selection
synchronization timeout. The README's declaration returns `void`, so it does
not expose an explicit teardown handle. GitHub showed two stars, one fork and
ten commits when checked. The public page did not expose a useful recent
release or activity date, and the npm page could not be read in this research
session; package freshness and exact published Monaco compatibility therefore
remain unverified. The project is MIT licensed.

Compared with this application's implementation, it covers touch selection
and a customizable action menu. vJass2Lua additionally contains word/line
gestures, draggable handles, clipboard behavior, visual viewport-aware menu
placement, virtual-keyboard focus handling, minimap and scrollbar touch
behavior, two synchronized Monaco panes, and application-specific decorations
and language providers. That comparison is based on the checked-in source; it
does not imply every feature is reliable yet. Neither repository has
independent comparative test evidence for iOS and Android.

## Upstream and related reports

- [Monaco issue #246](https://github.com/microsoft/monaco-editor/issues/246)
  discusses mobile support and fallback options.
- [Issue #1504](https://github.com/microsoft/monaco-editor/issues/1504) remains
  a broad request for touch/mobile support.
- [Issue #4622](https://github.com/microsoft/monaco-editor/issues/4622)
  points to an external touch-selection script.
- [PR #4623](https://github.com/microsoft/monaco-editor/pull/4623) is closed;
  it was closed by its author after deleting the head repository and had no
  reviews recorded on the PR page.
- [Issue #4860](https://github.com/microsoft/monaco-editor/issues/4860)
  describes the missing draggable selection handles.
- [Issue #5538](https://github.com/microsoft/monaco-editor/issues/5538)
  requests native touch selection support.

The current Monaco npm README states mobile browsers are unsupported. Monaco's
public API exposes rendered editor geometry but not browser-native selection
handles for its rendered text. The application therefore has to map Monaco
model positions to viewport coordinates and maintain its own touch UI.

Additional adjacent work exists, including the Monaco touch script referenced
from #4622 and wrappers that embed Monaco in native or cross-platform shells.
Those solve different integration problems and do not provide a verified,
framework-independent browser interaction package matching this project's
needs.

## Direction

Keep the current integration independent while repairing its lifecycle and
geometry. Do not copy code from `monaco-touch-selection`: the compatible
selection/menu idea is small, while its documented lifecycle and coverage do
not establish that it is a safe foundation for the input, viewport, scrolling,
and multi-editor requirements here. A standalone package remains a reasonable
next step if its API is extracted from the stabilized behavior and it ships
its own teardown and browser tests. No maintainer has been contacted and no
public commitment has been made.

## Sources

- [monaco-touch-selection repository and README](https://github.com/pot-mot/monaco-touch-selection)
- [monaco-touch-selection on npm](https://www.npmjs.com/package/monaco-touch-selection)
- [Monaco Editor npm package](https://www.npmjs.com/package/monaco-editor)
- [Monaco mobile issue #1504](https://github.com/microsoft/monaco-editor/issues/1504)
- [Monaco selection handles issue #4860](https://github.com/microsoft/monaco-editor/issues/4860)
