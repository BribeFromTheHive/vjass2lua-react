# vJass2Lua React

vJass2Lua React is a browser based source transcompiler for vJASS and Zinc. It turns pasted or edited source into candidate Warcraft III Lua. It does not open map archives, convert GUI triggers, or discover a complete map dependency graph. Generated Lua needs to be reviewed and tested in its target map.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. Run compiler tests with `npm run test:unit` and browser tests with `npm run test:e2e`.

## Editor workflow

The editor keeps source and generated Lua in separate panes. They sit side by side on larger screens and stack on narrow screens, with linked scrolling. Choose a conversion mode from the toolbar: automatic conversion after typing pauses (the default), manual conversion, or conversion with a copy on paste. Choosing manual mode converts the current source immediately; use the **Convert manually** action while in manual mode to convert later edits. A Lua pane is created for each converted source file. Each pane has its own file tabs and file actions; Lua files are read only in the editor and can be copied or downloaded from Share.

Open dependencies as source tabs before converting. Required libraries stop conversion when missing; optional libraries can be skipped with a status message. Open source tabs are compiled as a shared context so macros, modules, and other compile time declarations can resolve across files.

## Editor options

- **Include Emmy annotations** controls generated EmmyLua type comments. Its `@type` function signature option is off by default and is available only while annotations are enabled. Global and local declarations carry inline `---@type` hints beside their assignments.
- **Include conversion watermark** adds or removes the final `--Conversion by vJass2Lua` comment.
- **Use while loops instead of repeat...until** chooses the alternate loop emission for projects that prefer that Lua control flow style.
- **Comment-out debug lines** and **Comment-out native declarations** change to delete those lines when **Delete comments** is enabled.
- **Delete comments** and **Delete extra linebreaks** control output formatting.
- **Export public APIs** keeps scope-prefixed `_G` aliases for public functions and methods; generated code still uses their local or struct names internally. Public variable aliases use the emitted `SCOPE_PREFIX` value at runtime.
- **Preserve assignment alignment** carries spaces before `=` through global, local, and struct field declarations and is on by default. Public aliases remain on separate lines so they are easy to inspect and debug.
- **Spacing** controls generated indentation.

Copying is manual through the Lua tab context menu or Share, except for the explicit copy-on-paste mode.

## Project layout

- `src/parsing-modules/` contains the scanner, parser, compiler, and source conversion passes.
- `src/Components/` contains the React editor and interface.
- `tests/` contains Vitest compiler tests and Playwright application tests.
- `benchmarks/vJass/` and `benchmarks/Zinc/` contain examples and fixtures used for regression coverage; `benchmarks/vJass/dependencies/` holds non-primary vJASS dependencies.

## Warcraft III runtime notes

Generated Lua may depend on the vJass2Lua Runtime Plugin and the map's initialization model. Verify initialization order, integer behavior, string concatenation, invisible `this`/`__ENV` behavior, Warcraft API globals, and map specific dependencies. Warcraft III selects Lua at the map level; source transcompilation does not convert an entire map.
