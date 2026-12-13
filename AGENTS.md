# Agent guide: EU-bureauets dataportal

## Project purpose

This repository contains a Danish public data portal about voting and legislation in the European Parliament. It is a Next.js App Router application that is built as a static export.

Keep the UI user-facing in Danish unless a task explicitly targets another locale. Preserve established Danish labels, routes and terminology.

## Technology

- Next.js 15 with the App Router
- React 19
- TypeScript, strict mode
- Tailwind CSS 4
- Chart.js and Recharts for visualisations
- Vitest for unit and data-integrity tests
- ESLint and TypeScript for static validation

## Repository map

- `app/`: routes and server/client page implementations
- `components/`: reusable UI and visualisation components
- `data/`: source datasets, caches and theme metadata; many files are JSON or CSV
- `data/themes/*.json`: configuration for theme portals
- `lib/`: shared data transformations and helper functions
- `types/`: shared data types and data-shape transformations
- `public/`: static assets such as images and files
- `scripts/`: build-time and maintenance scripts
- `__tests__/`: Vitest unit and data-integrity tests
- `docs/`: project documentation
- `feed/`: RSS feed assets
- `img/` and `static/`: additional static resources

## Running the project

```powershell
npm install
npm run dev
npm test
npm run lint
npm run build
npm run sync-theme-tag-ids
```

Use `npm run dev` for local development. `npm run build` runs the theme tag synchronisation first through `prebuild`, then creates a static export.

Before finishing a code change, run at least the relevant test or lint check. For changes to shared data or transformations, run `npm test`. For broad code or build changes, run `npm run lint` and `npm run build` where feasible.

## Theme portals

Theme configuration is stored in `data/themes/*.json`.

The `published` field controls whether a theme is linked from the homepage cards and the navigation menu:

- `true`: publicly discoverable through navigation and theme cards
- `false`: not promoted in navigation, while a direct route may still be generated for testing

Unpublished theme routes should remain blocked from search indexing. Preserve this behaviour when changing route or publication logic.

A theme file normally contains:

- `slug`, `title`, `subtitle` and `heroImage`
- `articleFilter.tags` and `articleFilter.tagIds`
- `published`
- `visualisations`, with titles, descriptions and links

The routes in `app/tema/[slug]/page.tsx` generate one page per JSON theme file. Publication state must not be confused with route existence.

`scripts/sync-theme-tag-ids.mjs` resolves WordPress tag names to numeric IDs before build. It deliberately continues in offline mode when WordPress is unavailable.

## Data handling

Treat files in `data/` as application data, not as incidental fixtures.

Before editing a data file:

1. Identify all components or API routes that consume it.
2. Preserve existing JSON keys and data shapes unless the change is deliberate and coordinated.
3. Update corresponding types and pure transformations in `types/` or `lib/`.
4. Add or update Vitest coverage for changed invariants or shapes.
5. Run `npm test`.

Do not silently replace real data with mock data. Mock implementations belong in clearly identified mock modules or test code.

Many values are domain-specific parliamentary abbreviations, group names, committee names and Danish labels. Verify terminology rather than guessing from nearby English text.

## Static deployment and paths

The project uses `output: "export"`, `basePath: "/dataportal"` and `assetPrefix: "/dataportal"` in `next.config.ts`. In deployed output, application URLs and assets must remain compatible with the `/dataportal` prefix.

Use Next.js `Link` and existing base-path helpers or configuration rather than introducing ad hoc absolute URLs. Be especially careful with:

- Links from theme pages
- Images and media paths
- Fetch/API paths
- Development rewrites
- Shared/static data files

The development server has separate rewrite behaviour and should not be assumed to behave exactly like static export.

## API routes and server code

Keep API route responses, data shapes and fetch URLs aligned with their consuming components. If a route or component is modified, search its call sites before changing its contract.

Prefer existing `lib/` transformations over duplicating parsing or aggregation logic in components.

## Components and UI

- Match existing Danish UI conventions and component patterns.
- Preserve accessibility: labels, button text, focus behaviour and semantic structure.
- Keep chart and table components resilient to missing or incomplete data.
- Reuse existing UI components and data helpers before introducing new abstractions.
- Avoid unrelated design or dependency changes in narrowly scoped fixes.

## Testing expectations

Vitest tests cover both pure transformations and integrity of real data files.

When changing a visualisation or data transform:

- Test source-data assumptions, missing values and boundary cases.
- Verify that aggregate totals and percentages remain coherent.
- Preserve symmetry, ordering and distinct-key behaviour where relevant.
- Run `npm test` after the change.

## Safe change process

1. Locate the owning component, route or data file.
2. State the smallest plausible hypothesis for the bug or requirement.
3. Make a focused edit.
4. Run the narrowest relevant test or lint check immediately.
5. Expand validation only if that check passes or a concrete local issue is found.
6. Do not edit generated output or unrelated data unless explicitly required.

Prefer focused edits and existing patterns. Do not refactor unrelated modules or clean up broad areas outside the requested change.
