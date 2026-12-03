# 3-langald-github-2026

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
npm run build

# Runs the end-to-end tests
npm run test:e2e
# Runs the tests only on Chromium
npm run test:e2e -- --project=chromium
# Runs the tests of a specific file
npm run test:e2e -- tests/example.spec.ts
# Runs the tests in debug mode
npm run test:e2e -- --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Deploy to GitHub Pages (langald.github.io)

The site is published at <https://langald.github.io/> by the GitHub Actions workflow in `.github/workflows/deploy.yml`. Every push to `main` builds the project and deploys `dist/`. The workflow can also be started manually from the **Actions** tab.

### One-time setup

1. Create a **public** repository named exactly `langald.github.io` on GitHub (no README or .gitignore, to avoid conflicts with the local history).
2. Connect the local project and push:

   ```sh
   git remote add github-origin git@github.com:langald/langald.github.io.git
   git push -u github-origin main
   ```

3. In the repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

No `base` option is needed in `vite.config.ts`: a user site is served from the root (`/`).

### Every deploy

Push to `main`. Progress is shown in the **Actions** tab, and the site is updated in a minute or two.

### How it works

The workflow installs dependencies (`npm ci`), builds with `npm run build-only` (no type-check; use `npm run build` locally to check types), uploads `dist/` as a Pages artifact and deploys it.

The router uses HTML5 history mode, but GitHub Pages cannot rewrite unknown paths to `index.html`. For that reason the workflow copies `dist/index.html` to `dist/404.html`, so direct links and page reloads on nested routes are served by the SPA.
