# ZaslužimVeč – projektne konvencije

Frontend-only prototype (demo data only). No backend, database, auth, analytics or network calls.

## Stack
- Next.js 16 (App Router, `output: "export"`, `trailingSlash: true`), React 19, TypeScript strict
- Tailwind CSS v4 (tokens in `src/app/globals.css` → `@theme`), Framer Motion, Recharts, lucide-react
- Inter via `next/font/google` (self-hosted at build time, no runtime request to Google)
- This folder is an independent app inside the `Vizija-3D` repo; run all commands from `zasluzimvec/`.

Before using a Next.js API, read `node_modules/next/dist/docs/` – this Next version differs from older training data.

## Commands
- `npm run dev` – dev server
- `npm run lint` – ESLint, zero warnings allowed
- `npm run typecheck` – `tsc --noEmit`
- `npm run build` – static export to `out/` (`ALLOW_INDEXING=true` enables search indexing)
Run lint + build after every major change; both must pass with zero errors/warnings.

## Folder structure
- `src/app/` – routes (one folder per Slovenian URL segment), `layout.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`
- `src/components/` – reusable UI (`ScoreRing`, `IndexCard`, `CompanyCard`, `FilterBar`, …)
  - `layout/` header, footer, local nav, demo banner
  - `landing/` landing-page sections
  - `charts/` Recharts client components (never import on the landing page)
  - `survey/` rating survey
- `src/data/` – typed demo data only (companies, aggregates, comments, trends, inflation placeholder)
- `src/lib/` – pure logic: `types.ts`, `scoring.ts` (composite index + weights), `format.ts` (Intl sl-SI), `data.ts` (data-access layer; the only module pages may use to read data)

## Language rules
- All user-facing text (UI, aria labels, SEO meta, demo data) in natural Slovenian (sl-SI) with č, š, ž.
- Code, comments, identifiers, file names in English.
- Numbers, dates, currency only through `src/lib/format.ts` (Intl, `sl-SI`): `1.234,56 €`, `30. 11. 2026`.

## Design tokens (see `globals.css`)
- Surfaces: `bg-surface` #FFFFFF, `bg-surface-alt` #F5F5F7; one dark contrast section allowed on landing (`bg-ink`).
- Text: `text-fg` #1D1D1F, `text-fg-muted` #6E6E73.
- Accent gradient blue → teal → green: utilities `bg-accent-gradient` (CTA, darker stops for AA text contrast), `text-gradient` (headlines), `--accent-*` stops for rings.
- Score bands (diverging orange ↔ blue, colorblind-safe): `score-low` 0–39, `score-fair` 40–59, `score-good` 60–79, `score-high` 80–100. Always show the number and band label next to color.
- Chart series: `series-1` blue, `series-2` orange, `series-3` aqua (max 3 series), `chart-ref` neutral for reference lines.
- Radius: `rounded-card` (20px), `rounded-card-lg` (24px), `rounded-pill`. Shadows: `shadow-card`, `shadow-card-hover`.
- Fluid type: `text-display`, `text-headline`, `text-statement`, `text-title`, `text-lead`, `text-number` (clamp-based).
- No hardcoded colors in components – use tokens only.

## Content rules
- Never invent statistics, studies, quotes, or sources. Unknown source → `[VIR – dopolniti]`.
- Company names are fictional. Scores are hidden below `MIN_RATINGS_FOR_SCORE` (5).
- "Delodajalec registriran izven Slovenije" badge: strictly factual, neutral wording; never imply tax avoidance or illegal conduct.
- Every data page shows the global "DEMO PODATKI" banner (root layout).
- Motion: every animation must honour `prefers-reduced-motion` (use `usePrefersReducedMotion` from `src/lib`, hydration-safe; CSS uses `motion-safe:`), with a static final-state fallback.
- Charts: import `LazyLineTrendChart` (loads Recharts only near the viewport); every chart needs a legend for ≥ 2 series and a data table.
