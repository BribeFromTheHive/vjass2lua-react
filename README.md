# vJass2Lua React

vJass2Lua React is a browser-based source transcompiler for vJASS and Zinc. It highlights source as you type and shows the candidate Lua beside it, making it useful for exploring a translation while you work. It does not open map archives, convert GUI triggers, or discover a complete map dependency graph. Review and test generated Lua in its target map.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. Run compiler tests with `npm run test:unit`, browser tests with `npm run test:e2e`, and mobile touch emulation with `npm run test:e2e:mobile`. GitHub Actions runs lint, these test suites, and the production build on pull requests and pushes to `master`. Mobile test coverage and device-only checks are documented in [Mobile editor verification](docs/mobile-editor-testing.md). Existing source-layer research and the extraction decision are in [Monaco mobile support research](docs/monaco-mobile-research.md).

## Editor workflow

The editor keeps source and generated Lua in separate panes. They sit side by side on larger screens and stack on narrow screens. Scrolling follows corresponding vJASS lines and their generated Lua, accounting for code that was added or removed during conversion.

Choose a conversion mode from the toolbar:

- **Convert automatically** is the default. It converts after you pause typing and keeps the Lua Output current as you experiment.
- **Convert manually** converts immediately when selected; use the toolbar action to update the output after later edits.
- **Convert & copy on paste** converts pasted source and copies the result.

Each source file has its own output tab. Source tabs can include dependencies; required libraries must be present, while missing optional libraries are reported and skipped. Open source tabs share compilation context for dependencies and compile-time declarations. Lua output is read-only in the editor and can be copied or downloaded from Share.

The first **How to use** tab at the bottom of the app walks through this workflow with screenshots. The **Examples** tab includes links to the original HiveWorkshop resources for Table and Damage Engine.

## Mobile editor

The editor uses [monaco-mobile on npm](https://www.npmjs.com/package/monaco-mobile) (`^0.2.0`) for touch selection gestures, draggable selection handles, the compact selection and clipboard menu, and Monaco's standard suggestion, snippet, and find contributions. Its source, documentation, and runnable proof-of-concept demo live in [packages/monaco-mobile](packages/monaco-mobile/README.md). The app supplies its JASS/Lua language data and preserves its paste-to-convert behavior through the package callback. App-specific minimap and scrollbar navigation remains in the editor component. The interactive proof-of-concept is published at [Monaco Mobile demo](https://bribefromthehive.github.io/vjass2lua-react/monaco-mobile/), with links back to this app and its [Git repository](https://github.com/BribeFromTheHive/vjass2lua-react). Package checks run with `npm run test:e2e --prefix packages/monaco-mobile`.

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
- `packages/monaco-mobile/` contains the framework independent mobile Monaco package and its runnable proof-of-concept demo.
- `tests/` contains Vitest compiler tests and Playwright application tests.
- `benchmarks/vJass/` and `benchmarks/Zinc/` contain examples and fixtures used for regression coverage; `benchmarks/vJass/dependencies/` holds non-primary vJASS dependencies.

## Warcraft III runtime notes

Generated Lua may depend on the vJass2Lua Runtime Plugin and the map's initialization model. Verify initialization order, integer behavior, invisible `this`/`__ENV` behavior, Warcraft API globals, and map-specific dependencies. vJass2Lua handles vJASS string concatenation during compilation. Warcraft III selects Lua at the map level; source transcompilation does not convert an entire map.
