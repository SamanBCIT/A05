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
- **Tailwind** drives the *layout system*: grid/flex, spacing scale, typography, and responsive breakpoints directly in the HTML for fast iteration and consistent rhythm.
- **Sass** provides a small *component skin layer* for repeated UI patterns (e.g., `.btn`, `.card`, `.tag`, `.timeline`) to reduce utility repetition and keep intent clear.
- **Sass partials** (`src/styles/`) demonstrate architecture: variables, nesting with `&`, mixins, placeholders with `@extend`, and reusable abstractions.
- **Integration**: `src/styles/main.scss` includes both Tailwind output and Sass output in a single compiled stylesheet imported by `src/main.js`.

## What to customize before submitting
- Replace placeholder links (GitHub/LinkedIn) and **email** in `index.html`.
- Update the **experience/education** timeline entries with your real details.
- Update the footer name if needed.

## Git hygiene (required by rubric)
This zip does not include Git history. To meet the rubric in your repo, create commits that show:
1. initial Vite setup
2. Tailwind integration
3. Sass setup
4. layout/content refactor
5. responsive/UX polish

## Repo link
Add your GitHub repo URL here after you push your fork:
- `<your-repo-link>`
