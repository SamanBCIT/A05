# A05 — Portfolio Landing Page (Vite + Tailwind + Sass)

Single-page, information-dense portfolio landing page refactored from the A04 news-style homepage.

## Tech

- **Vite** (build + dev server)
- **Tailwind CSS** (layout, spacing, typography, responsive utilities)
- **Sass (SCSS)** (partials + variables + mixins + placeholders + component styling)

## How to run

```bash
npm install
npm run dev
```

## Build / preview

```bash
npm run build
npm run preview
```

## Tailwind vs Sass strategy (what each one is doing)

- **Tailwind** drives the _layout system_: grid/flex, spacing scale, typography, and responsive breakpoints directly in the HTML for fast iteration and consistent rhythm.
- **Sass** provides a small _component skin layer_ for repeated UI patterns (e.g., `.btn`, `.card`, `.tag`, `.timeline`) to reduce utility repetition and keep intent clear.
- **Sass partials** (`src/styles/`) demonstrate architecture: variables, nesting with `&`, mixins, placeholders with `@extend`, and reusable abstractions.
- **Integration**: `src/styles/main.scss` includes both Tailwind output and Sass output in a single compiled stylesheet imported by `src/main.js`.

## Git hygiene

1. initial Vite setup
2. Tailwind integration
3. Sass setup
4. layout/content refactor
5. responsive/UX polish

## Repo link

- `https://github.com/SamanBCIT/A05.git`
