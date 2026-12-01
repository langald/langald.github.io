# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node `^22.18.0 || >=24.12.0`.

```sh
npm run dev            # Vite dev server on :5173
npm run build          # type-check and vite build in parallel
npm run build-only     # vite build without type-checking
npm run preview        # serve the production build on :4173
npm run type-check     # vue-tsc --build
npm run lint           # oxlint, then eslint; both run with --fix and modify files
npm run format         # prettier --write on src/ only
```

Unit tests (Vitest, jsdom). `test:unit` starts in watch mode in an interactive terminal:

```sh
npm run test:unit -- --run                                              # single pass
npm run test:unit -- --run src/path/__tests__/Name.spec.ts  # one file
npm run test:unit -- --run -t "renders properly"                        # by test name
```

E2E tests (Playwright). Run `npx playwright install` once first.

```sh
npm run test:e2e
npm run test:e2e -- e2e/vue.spec.ts --project=chromium   # one file, one browser
npm run test:e2e -- -g "visits the app root url"         # by test name
npm run test:e2e -- --debug
```

Locally, Playwright uses the dev server (reusing one that is already running) and opens headed browsers. With `CI` set, it runs headless against `npm run preview`, so run `npm run build` first.

## Architecture

Vue 3 + TypeScript SPA built with Vite, using `<script setup lang="ts">`. `src/main.ts` installs Pinia and Vue Router, then mounts `App.vue`, which renders only `<RouterView />`.

- **Routing** (`src/router/index.ts`): HTML5 history mode. `HomeView` is imported eagerly; other routes use dynamic `import()` for code splitting.
- **State**: Pinia stores in `src/stores/`, written in setup-function style.
- **Imports**: `@/` maps to `src/`. The alias is set in both `vite.config.ts` (which `vitest.config.ts` merges) and `tsconfig.app.json`.
- **Styles**: Sass in the indented syntax (`.sass`, not SCSS), compiled by `sass-embedded`. `npm run format` (Prettier) does not format it. The design system in `src/assets/styles/design-system/` follows Figma. In components, load it with `@use '@/assets/styles/design-system' as ds` (no semicolon) for color tokens and the `ds.text-style()` mixin, which is mobile-first and switches to the larger sizes by itself (`ds.tablet-up`, 768px), so do not set those font sizes by hand; keep that entry point free of CSS output. All global CSS (a minimal reset, color custom properties, text styles, the `.section` and `.container` classes) is in `src/assets/styles/global.sass`, imported once by `main.ts`. Use `@use`, not `@import`.
- **Style files**: never write styles inside a `.vue` file. Put the specific styles of each page, section or component in its own `.sass` file in `src/assets/styles/partials/`, not next to the component, with the same name as the component (`HeroSection.vue` and `HeroSection.sass`), and connect it with `<style scoped lang="sass" src="@/assets/styles/partials/HeroSection.sass"></style>`.
- **Layout**: for the general containers of a page (page wrapper, columns, stacks of sections), prefer flex over grid. Build each page section as `<section class="section block">` with a `<div class="container block__container">` inside. Their sizes are in `design-system/_layout.sass`, so do not repeat the max width or the default paddings in partials; override `.section` paddings only where a block differs.

## TypeScript and linting

- `tsconfig.json` only holds project references: `app` (source, excluding tests), `vitest` (`src/**/__tests__/*`) and `node` (config files). `e2e/` has its own tsconfig that is not referenced, so `type-check` does not cover it.
- `noUncheckedIndexedAccess` is on, so indexed access is typed as possibly `undefined`.
- Unit tests go in `__tests__/` directories under `src/`. The Vitest lint rules and test type-checking apply only there.
- `eslint.config.ts` reads `.oxlintrc.json` and turns off the rules oxlint already covers. Formatting is left to Prettier (no semicolons, single quotes, width 100).

## Project Claude Code commands

- `/code-review` runs the `code-reviewer` and `a11y-reviewer` agents on the staged and unstaged diff. It asks for approval before editing.
- `/commit-message` proposes a message for staged changes in the form `<emoji> <type>: <description>`, using only the types listed in the command file. It commits only after approval.
- `/spec` requires a clean working tree, creates a `claude/feature/<slug>` branch and writes a spec to `_specs/`. It depends on `_specs/template.md`, which does not exist yet, and on a `figma-design-extractor` agent, whose file is empty.
