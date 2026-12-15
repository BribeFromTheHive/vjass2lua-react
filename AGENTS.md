# vJass2Lua React project notes

## Project boundary

This directory is the React implementation of vJass2Lua. It is intentionally
separate from the older Angular implementation in the parent project. React
work, documentation, tests, and future integration code should stay inside
this directory unless a task explicitly requires a cross-project change.

## Current product scope

vJass2Lua is currently a browser-based source transcompiler. It accepts pasted
vJASS or Zinc source and produces candidate Warcraft III Lua source. It is not
currently a Warcraft III map editor or a whole-map conversion pipeline.

The current application does not:

- open or save `.w3x`/`.w3m` map archives;
- import or export `.wtg` trigger data;
- convert GUI triggers;
- inspect a complete map dependency graph;
- guarantee that generated Lua is runtime-correct for every map; or
- connect directly to HiveWE or the Warcraft III World Editor.

Generated Lua must be reviewed and tested manually. In particular, check
initialization order, runtime-plugin assumptions, integer behavior, string
concatenation, invisible `this`/`__ENV` behavior, common Warcraft API globals,
and map-specific dependencies.

## Warcraft III Lua constraints

Warcraft III's Lua support is selected at the map level through the World
Editor. The documented workflow is `Scenario > Map Options > Script Language >
Lua`. Blizzard's Lua rollout notes also state that maps using custom script
must disable all custom triggers before conversion. Switching the language is
therefore not equivalent to converting every vJASS resource automatically.

A map-aware tool will need to understand at least:

- the script-language metadata in `war3map.w3i`;
- the map script resource (`war3map.j` for JASS or `war3map.lua` for Lua);
- trigger/custom-script data and its ordering;
- common.j/blizzard.j API names that should not be reported as undeclared map
  globals; and
- the target Warcraft III patch/version and its Lua API differences.

Always create a backup or version-controlled copy before changing a map.
Prefer writing a new output map or map folder and use atomic replacement only
after validation succeeds.

## Runtime dependencies

The vJass2Lua Runtime Plugin is a compatibility layer for generated Lua. It
can provide struct/module-style behavior, total-initialization support, and
other runtime facilities, but it does not provide map-file access, trigger
editing, GUI conversion, or dependency discovery.

Total Initialization is relevant when generated code depends on the expected
scope/library/struct initialization model. Neither dependency should be
described as making whole-map conversion automatic; their compatibility with
the target map must still be tested.

## HiveWE integration findings

HiveWE is an open-source C++/Qt Warcraft III editor. Its documented current
feature set emphasizes terrain, object, pathing, and related map editing. Its
README points to WC3 TypeScript as a separate trigger-editing tool rather than
describing a public writable trigger API.

Direct web-page-to-HiveWE integration cannot be done safely by the browser
alone. A practical architecture is:

```text
React web UI / Monaco
        |
        | localhost WebSocket or JSON-RPC, authenticated per session
        v
Local companion or native HiveWE bridge
        |
        v
Map archive + trigger model + vJass2Lua compiler + validation
```

### Recommended integration phases

1. **Browser-only source workflow**
   Keep improving parsing, diagnostics, EmmyLua output, runtime warnings, and
   focused conversion tests. Do not claim map conversion.
2. **Local companion MVP**
   Add explicit map-file selection, map extraction, script/trigger discovery,
   source conversion, diagnostics, backup creation, and output-map writing.
   A selected map folder is easier to support safely than silently mutating an
   MPQ archive.
3. **HiveWE bridge**
   Add a native command/event API for opening a map, listing editable script
   resources, reading source, applying a proposed edit, validating, saving as,
   undoing, and reporting file conflicts. Keep conversion as a proposal until
   the user accepts it.
4. **Writable trigger editor**
   Extend HiveWE's native data model and UI so trigger/script changes are
   represented as editable resources, not just a read-only view. Coordinate
   with the upstream project before depending on private internals.

### Bridge requirements

Any local bridge should provide:

- explicit user permission and file selection;
- a localhost authentication token or equivalent session binding;
- read-only preview before write;
- atomic save-as and automatic backups;
- conflict detection if HiveWE or another process changes the map;
- structured diagnostics with source locations;
- an API version and capability negotiation; and
- no arbitrary remote-code execution endpoint.

HiveWE is licensed under AGPL-3.0. Any distributed modified HiveWE build or
integrated derivative must be reviewed for license obligations.

## Engineering guidance

- Keep compiler logic independent from React components.
- Prefer scanner/parser/AST passes over new catalogue-wide regular-expression
  rewrites.
- Validate JASS semantics before emission. In particular, reject visibility
  modifiers in top-level globals and require explicit `set` and `call` statement
  prefixes; fatal diagnostics must leave the editor source unchanged.
- The AST compiler phase is in `src/parsing-modules/syntax/astCompiler.ts`.
  It recursively handles ordinary functions, methods, globals, libraries,
  scopes, structs, modules, interfaces, and textmacro-expanded source, including
  standard EmmyLua parameter/return annotations. Common brace-based Zinc is
  lowered by `src/parsing-modules/syntax/zincLowerer.ts` before AST construction.
  Struct and module methods rewrite unqualified references to declared members
  as explicit Lua accesses, preserving local and parameter shadowing. Operator
  bodies use explicit receiver parameters and do not inject `_ENV`.
  The editor has no regex compatibility fallback: unsupported constructs
  should produce a diagnostic rather than replace the source.
- Preserve source locations in diagnostics and emitted comments where possible.
- Treat unresolved optional macros as warnings or explicit unresolved nodes,
  not silently deleted code.
- Keep map integration behind an adapter so the compiler can be tested without
  Warcraft III or HiveWE installed.
- Add fixtures for small JASS/vJASS constructs before using large systems such
  as DamageEngine as regression benchmarks.
- Use Playwright for editor/UI behavior and Vitest for compiler output shape.

## Issue tracking and regression evidence

- Track each reported bug or feature in `CHANGELOG.md`. Use GitHub's generated
  issue number as the identifier; do not invent a competing local ID. Include
  the report, affected behavior, regression test, and results before and after
  the code change.
- Check the configured GitHub repository for an existing issue before creating
  one. When the user requests or authorizes GitHub tracking, create a matching
  issue and use the returned GitHub number. When a user files an issue, connect
  it to the matching changelog entry.
- If GitHub issue creation is unavailable, record the entry without a fake ID
  and state why it is not linked yet. Link it when the user supplies an issue
  number or issue creation becomes available.
- Close a GitHub issue only after its work is complete in the repository; report
  failures caused by missing GitHub permissions instead of implying the issue
  was created or closed.
- For implementation changes, first add or adapt a focused regression test and
  run it against the unpatched behavior. Confirm that it fails for the reported
  reason, then apply the fix and rerun it. A passing test that also passes
  before the fix does not establish a regression guard; revise the test or
  record clearly why a red/green reproduction is unavailable before claiming
  the bug is fixed.
- Run the narrowest relevant test suite after the change. Record the exact
  command and per-browser or per-suite outcomes in `CHANGELOG.md`. Do not claim
  tests passed unless they were run.
- For Monaco mobile behavior, include the supported mobile Playwright projects
  (`playwright.mobile.config.ts`) in the regression matrix when applicable.

## Research references

- Blizzard, [1.31.0 patch notes](https://us.forums.blizzard.com/en/warcraft3/t/1-31-0-patch-notes/5721)
- HiveWE, [upstream repository and build instructions](https://github.com/stijnherfst/HiveWE)
- HiveWorkshop, [comprehensive Lua mapping guide](https://www.hiveworkshop.com/threads/a-comprehensive-guide-to-mapping-in-lua.341880/)
- Warcraft III map-format reference, [script resources and map metadata](https://github.com/corepunch/open-realm/blob/main/docs/games/warcraft-3/file-formats/map.md)


## Publishing workflow

- After committing and pushing vJass2Lua React changes, check the configured production publish workflow and verify that the run for the pushed commit completes successfully before considering the task complete. Report the published commit and production URL. If publishing fails or no publish run starts, investigate and resolve it where possible rather than leaving the work at push.
