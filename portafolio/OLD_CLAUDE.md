# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is pnpm (`packageManager` in `package.json`). There is no linter and no test suite.

- `pnpm dev` — Vite dev server
- `pnpm build` — `tsc -b && vite build`; type errors fail the build (`strict`, `noUnusedLocals`, `noUnusedParameters` are on)
- `pnpm preview` — serve the built output

## Stack

- React 18.3 (function components, `StrictMode`) + TypeScript 5.6 (`strict`, ES2020 target, `jsx: react-jsx`)
- Vite 5 with `@vitejs/plugin-react` and `vite-plugin-singlefile`
- Plain CSS (global `src/styles.css`); font `@fontsource/jetbrains-mono` (400/500/700)
- pnpm (esbuild build script allowed in `pnpm-workspace.yaml`)

## Conventions

- Language: UI text and code comments are in Spanish; identifiers (components, props, types) are in English. Section ids are Spanish anchors: `inicio`, `sobre-mi`, `experiencia`, `proyectos`, `contacto`.
- One component per file in `src/components/`, `export default function Name()`, PascalCase file names matching the component. Props are typed with a local `interface Props`.
- Components are presentational and read data from `src/data/content.ts`; don't hardcode copy in JSX. Shapes of repeated entries are `interface`s exported from that file (`Experience`, `Project`).
- Sections use `<SectionHeading index="0X" title="..." />` with a two-digit index in page order. When adding or reordering a section, keep the indexes in sync and add the matching link to the nav list in `Header.tsx`.
- Styling uses class names (`section`, `container`, `card`, `chips`, ...) defined in `styles.css`; no inline styles. Use the CSS variables rather than literal colors.
- Imports are relative (no path aliases). Unused locals and parameters are compile errors.

## Architecture

Single-page personal portfolio (Spanish, `lang="es"`) for a hydrogeologist. React 18 + TypeScript + Vite, no router and no backend.

- **Content lives in `src/data/content.ts`**, not in components. It exports `profile`, `about`, `experience` and `projects`; each section component (`Hero`, `About`, `ExperienceSection`, `Projects`, `Contact`, `Header`) imports its slice. To change text, links or stats, edit that file. The experience, project and stat entries are placeholder examples to be replaced with real data.
- `src/App.tsx` just stacks the sections in order, plus the footer. `Header` navigation points to section anchors (`html` has `scroll-padding-top: 72px` for the sticky header).
- **Styling is one global file, `src/styles.css`** (no CSS modules or Tailwind). Brand colors are CSS variables at the top in `:root` (`--bg`, `--text`, `--accent`); the other colors are derived from them, so re-theme by editing only those variables. The whole site is monospace (JetBrains Mono via `@fontsource`, imported in `main.tsx`) and uppercase through `text-transform` on `body`.
- **Build output is a single self-contained HTML file** (`dist/index.html`, JS and CSS inlined) because of `vite-plugin-singlefile` in `vite.config.ts`. `dist` and `node_modules` are git-ignored.
