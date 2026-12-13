# djshift2k19.github.io

Personal portfolio of Shepherd, a Salesforce developer in Johannesburg who also ships full-stack React and PostgreSQL products.

Live at **https://djshift2k19.github.io**.

## Stack

- Vite + React + TypeScript, plain CSS (no UI framework)
- Self-hosted fonts via Fontsource (Schibsted Grotesk for text, Instrument Serif italics for accents, Archivo variable width for display, JetBrains Mono for labels)
- Architecture diagrams drawn as SVG from data (`src/components/Diagram.tsx`)
- Tabbed pages via a tiny hash router (`#/work/offramp`), so every tab and product has its own link
- Dark/light theme, respects `prefers-color-scheme` and `prefers-reduced-motion`
- Deployed by GitHub Actions to GitHub Pages (`.github/workflows/deploy.yml`)

## Run locally

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run og        # re-render public/og.png and the touch icon
```

## Editing content

| What | Where |
|---|---|
| Name, email, LinkedIn, Trailhead link | `src/data/site.ts` |
| Component wall, stats, rotating words, marquee | `src/data/wall.ts` |
| Featured products, diagrams, links | `src/data/products.ts` |
| Client case files, earlier builds, delivery steps, timeline, certifications, awards | `src/data/content.ts` |
| Portrait and CV | `src/assets/me.jpg` and `src/assets/cv.pdf` (see `src/assets/README.md`) |

Values written as `[PLACEHOLDER]` are hidden on the live site and highlighted in `npm run dev`.

Client work is described by industry only. No client names, source code, org data or screenshots are in this repository.
