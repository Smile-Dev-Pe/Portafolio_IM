# CLAUDE.md

Este archivo orienta a Claude Code (claude.ai/code) al trabajar con el código de este repositorio.

Portafolio de una sola página (React 18 + TypeScript + Vite, pnpm) para un hidrogeólogo. Sin router, sin backend, sin linter y sin pruebas.

## Comandos

- `pnpm dev` — servidor de desarrollo
- `pnpm build` — `tsc -b && vite build`. Los errores de tipos hacen fallar la compilación (`strict`, `noUnusedLocals`, `noUnusedParameters`), así que es la única verificación disponible.
- `pnpm preview` — sirve el resultado compilado

## Tecnologías

- React 18.3 (componentes de función, `StrictMode`) + TypeScript 5.6 (`strict`, destino ES2020, `jsx: react-jsx`)
- Vite 5 con `@vitejs/plugin-react` y `vite-plugin-singlefile`
- CSS simple (global `src/styles.css`); fuentes `@fontsource/inter` y `@fontsource/source-serif-4`
- pnpm (script de compilación de esbuild permitido en `pnpm-workspace.yaml`)

## Arquitectura

- **Todo el texto vive en `src/data/content.ts`** (`profile`, `about`, `experience`, `projects`). Los componentes solo lo muestran; nunca escribas texto fijo en el JSX. Las entradas de experiencia, proyectos y estadísticas son ejemplos por reemplazar con datos reales.
- `src/App.tsx` apila las secciones en orden, más el pie de página. `Header` enlaza a los ids de sección (`inicio`, `sobre-mi`, `experiencia`, `proyectos`, `contacto`); `html` tiene `scroll-padding-top: 72px` por la cabecera fija.
- Las formas de las entradas repetidas son `interface` exportadas desde `content.ts` (`Experience`, `Project`).
- **Los estilos están en un solo `src/styles.css` global**; sin módulos CSS, Tailwind ni estilos en línea. Los colores de marca son variables en `:root` (`--bg`, `--text`, `--accent`) y el resto se deriva de ellas, así que cambia el tema solo ahí. El sitio usa estilo anime/manga (contornos gruesos, sombras duras, trama de puntos) y tipografías serias: Source Serif 4 para títulos e Inter para texto.
- `vite-plugin-singlefile` incrusta todo en un único `dist/index.html`.

## Convenciones

- **Todo el contenido del proyecto va en español**: textos de la interfaz, comentarios, documentación y mensajes. Los identificadores de código (componentes, props, tipos) se mantienen en inglés. `index.html` usa `lang="es"`.
- Los estilos usan nombres de clase (`section`, `container`, `card`, `chips`, ...) definidos en `styles.css`; usa las variables CSS en vez de colores literales.
- Un componente por archivo en `src/components/`, con `export default function`, y props tipadas con un `interface Props` local. Las importaciones son relativas (sin alias). Las variables y parámetros sin usar son errores de compilación.
- Las secciones usan `<SectionHeading index="0X" title="..." />`. Al agregar o reordenar una sección, mantén los índices de dos dígitos en el orden de la página y actualiza la lista de navegación en `Header.tsx`.
