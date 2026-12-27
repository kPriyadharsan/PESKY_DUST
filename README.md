# PESKY DUST

**Objects of quiet utility.**

Standalone frontend implementation of **PESKY DUST**, a fictional everyday-carry and studio accessories storefront built as an independent portfolio project.

> **Demo Disclaimer**: PESKY DUST is a completely fictional brand. This project contains no real inventory, customer reviews, business registration, analytics, payment processing, server authentication, or server-side message transmission. Local browser storage is used strictly for the demo bag (`pd_cart_v1`), ambient notice dismissal (`pd_notice_seen`), local Demo Admin CMS edits (`pd_cms_v1`), and per-tab intro state (`pd_intro_seen`).

## Implemented Experience

- **Horizon Intro & Interactive Showcase (`/`, `/shop`)**: Mineral-linen intro with geometric monoline SVG stroke draw and `Skip Intro` control transitioning into a 12-SKU perspective showcase with dynamic per-variant radial backdrops, fast spring transitions, snappy vertical wheel stepping (ignoring horizontal `deltaX`), automatic dark/light polarity inversion, category filters with live SKU & family counts, `Best Seller` badges, swipe gestures, and keyboard controls.
- **Catalog Architecture**: Fixed default scope of **3 categories**, **8 product families**, and **12 variant SKUs** (`Leather Goods`: 3F / 5 SKUs; `Everyday Carry`: 3F / 4 SKUs; `Apparel & Objects`: 2F / 3 SKUs) — **8 dark-polarity** and **4 light-polarity** editions with integer-cent illustrative USD demo pricing. Editable live from `/admin`.
- **Product Detail Pages (`/shop/:slug`)**: All 8 families and 12 variants with URL `?variant=` sync, Front/Back photography toggles where reverse/interior views exist, `Overview` / `Details` modes (`Information`, `Materials & Care`, `Demo Shipping`), quantity stepper, and Demo Bag drawer integration.
- **Morphing Glass Navigation & Demo Bag**: Floating pill morphing into a frosted translucent 3-level Command Card (`Collection` → Category drill-down → Product families, plus `2×2` centered-icon tiles for `Bestsellers`, `Motion Pictures`, `About us`, `Contact`, and discreet `Admin` link) with morphing `3×3` dot-grid → `X` trigger, plus a slide-over Demo Bag drawer supporting add/merge/increment/decrement/remove/clear and a zero-payment **Simulate Demo Order** confirmation flow.
- **About Us — 35mm Contact Sheet (`/about`)**: Dark sepia perforated 35mm contact strip (`PESKY 400`, sprocket rails, animated coral marker bracket) using our macro editorial plates; clicking any frame opens the in-place `SpecimenPlate` reader (`Strip` / `Esc`).
- **Bestsellers Lab (`/lab`)**: Warm espresso studio header (`"Under analysis."`) with an original retro CRT workstation SVG that boots into 5 live modules — `01 Best Sellers` (ranked ledger synced from `/admin`), `02 Contrast` (live WCAG 2.1 mixer), `03 Patina` (Year 0–5 illustrative aging), `04 Signal` (user-triggered Web Audio synth + oscilloscope), and `05 Terminal` (read-only sandbox CLI with `bestsellers` command).
- **Motion Pictures — Analog VHS Shelf (`/films`)**: Dark walnut shelf displaying vertical VHS cassettes (blank `"ARCHIVE"` reserve spines framing playable live essays); clicking a labeled tape launches the in-place backlit `SlideReelViewer` (`Back to Shelf` / `Esc`) with play/pause, progress bar, captions, and reduced-motion support.
- **Studio Desk (`/contact`) & 404 (`*`)**: Midnight navy radial backdrop, client-side local time-of-day cobalt italic greeting (zero IP geolocation), 3 outlined intent pills (`Submit an idea`, `Say hi`, `Report a problem`), secondary pills (`@peskydust.objects`, `Demo Notice`), validated demo-only form explicitly confirming non-transmission, and a brand-matched 404 route.
- **Demo Admin CMS (`/admin`)**: Separate local-only CMS workspace (`pd_cms_v1`, no server auth) to **Add/Edit/Delete Products & Variant SKUs**, pin/reorder **Best Sellers**, manage **About Us 35mm Plates**, manage **Motion Pictures VHS Tapes**, edit **Brand & Contact Copy/Pills**, and **Export / Import / Reset JSON** — updating every storefront page live inside the locked `100dvh` bezel.

## Technology Stack

- **React** `19.3.1` & **React DOM** `19.3.1`
- **TypeScript** `7.1.2` (`strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`)
- **Vite** `8.4.6` (Rolldown bundler)
- **React Router** `8.5.5` (`react-router` / `react-router/dom`)
- **Tailwind CSS** `4.3.5` via `@tailwindcss/vite`
- **Motion** `15.0.3` (`motion/react`) with `reducedMotion="user"`
- **Lucide React** `1.96.0`
- **Self-hosted Typography** via `@fontsource/*` `6.0.0` (`Space Grotesk`, `Cormorant Garamond`, `Inter`, `JetBrains Mono` — see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md))
- **Vitest** `5.1.2` & **React Testing Library** `16.3.3` (`jsdom`)

Requires **Node.js >= 22.22.0** (verified on `v26.15.1`).

## Project Structure

This repository uses an npm workspace layout structured for Vercel deployment:

```text
PESKY_DUST/
├── client/                  # React 19 + Vite 8 + TypeScript storefront (@pesky-dust/client)
│   ├── public/              # Static assets served at site root (/brand, /images, favicons, manifest)
│   ├── src/                 # Components, routes, state, data, styles, and Vitest tests
│   ├── index.html           # App entry with favicons, manifest, and Open Graph metadata
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── docs/                    # Architecture plan & development progress ledger
├── .env.example             # Placeholder-only env template (no env vars required currently)
├── package.json             # Monorepo root workspace coordinator
├── package-lock.json
├── vercel.json              # Vercel build, output, SPA rewrite, and header configuration
└── THIRD_PARTY_NOTICES.md
```

> **Note on `server/` and `shared/`**: PESKY DUST is currently a pure client-side demo with no backend server, database, authentication, or API endpoints (`localStorage` only). Empty `server/` and `shared/` directories were intentionally not invented. When a real backend is needed later, add a `server/` workspace (or Vercel Functions under `api/`) and register it in root `package.json` `workspaces`. The `vercel.json` SPA rewrite already excludes `/api/*`.

## Local Development

```bash
npm install
npm run dev          # Starts Vite dev server for client/
```

## Build & Verification

```bash
npm run typecheck    # Strict TypeScript check in client/ (tsc --noEmit)
npm run test:run     # Run Vitest unit & integration tests once
npm run test         # Run Vitest in watch mode
npm run build        # Production build to client/dist/
npm run preview      # Preview client/dist/ locally
```

## Vercel Deployment Settings

Deploy the frontend directly from the **`client`** directory using [client/vercel.json](./client/vercel.json):

- **Framework Preset**: Vite
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist` (resolves to `client/dist`)
- **SPA Fallback**: All non-`/api/` paths fall back to `/index.html` after static files resolve
- **Environment Variables**: None required for the current pure frontend build (see [`.env.example`](./.env.example))
- **Monorepo note**: Leave **Include source files outside of the Root Directory** enabled so Vercel uses the root `package.json` (`workspaces: ["client"]`) and `package-lock.json` during install.

*(Root [vercel.json](./vercel.json) is also kept configured with `outputDirectory: "client/dist"` in case a deployment ever uses `.` as Root Directory.)*

## Project Documentation

- [docs/IMPLEMENTATION_PLAN.md](./docs/IMPLEMENTATION_PLAN.md) — Architecture, brand tokens, catalog specification, and milestone status.
- [docs/DEVELOPMENT_PROGRESS.md](./docs/DEVELOPMENT_PROGRESS.md) — Execution log, asset provenance, test results, and REA browser QA evidence IDs.
- [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) — Self-hosted font licenses.
