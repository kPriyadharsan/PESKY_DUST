# PESKY DUST

**Objects of quiet utility.**

Standalone frontend implementation of **PESKY DUST**, a fictional everyday-carry and studio accessories storefront built as an independent portfolio project.

> **Demo Disclaimer**: PESKY DUST is a completely fictional brand. This project contains no real inventory, customer reviews, business registration, analytics, payment processing, or server-side message transmission. Local browser storage is used strictly for the demo bag (`pd_cart_v1`), ambient notice dismissal (`pd_notice_seen`), and per-tab intro state (`pd_intro_seen`).

## Implemented Experience

- **Horizon Intro & Interactive Showcase (`/`, `/shop`)**: Mineral-linen intro with geometric monoline SVG stroke draw and `Skip Intro` control transitioning into a 12-SKU perspective showcase with dynamic per-variant radial backdrops, automatic dark/light polarity inversion, category filters with live SKU & family counts, scoped wheel navigation, swipe gestures, and keyboard controls.
- **Catalog Architecture**: Fixed scope of **3 categories**, **8 product families**, and **12 variant SKUs** (`Leather Goods`: 3F / 5 SKUs; `Everyday Carry`: 3F / 4 SKUs; `Apparel & Objects`: 2F / 3 SKUs) — **8 dark-polarity** and **4 light-polarity** editions with integer-cent illustrative USD demo pricing.
- **Product Detail Pages (`/shop/:slug`)**: All 8 families and 12 variants with URL `?variant=` sync, Front/Back photography toggles where reverse/interior views exist, `Overview` / `Details` modes (`Information`, `Materials & Care`, `Demo Shipping`), quantity stepper, and Demo Bag drawer integration.
- **Navigation Shell & Demo Bag**: Floating pill morphing into a focus-trapped 3-level Command Card (`Main` → `Collection` → `Category` product links) plus a slide-over Demo Bag drawer supporting add/merge/increment/decrement/remove/clear and a zero-payment **Simulate Demo Order** confirmation flow.
- **Material Archive (`/about`)**: Four scroll-linked architectural specimen plates (`PLATE 01`–`04`) with natural document scrolling and sticky chapter progress.
- **Studio Lab (`/lab`)**: Four functional browser-native instruments — Colorway Contrast Mixer (live WCAG 2.1 ratios), Patina Timeline Simulator (Year 0–5 illustrative aging), Acoustic Bench (user-triggered Web Audio synthesizer + canvas oscilloscope), and read-only Bench Terminal CLI.
- **Motion Archive (`/films`)**: Three captioned two-frame visual essays in a backlit glass-slide viewer with play/pause, progress bar, keyboard/tab navigation, and reduced-motion support.
- **Studio Desk (`/contact`) & 404 (`*`)**: Client-side local time-of-day greeting (zero IP geolocation), 3 enquiry-intent cards, validated demo-only form explicitly confirming non-transmission, and a brand-matched 404 route.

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

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run test:run    # Run Vitest unit & integration tests once
npm run test        # Run Vitest in watch mode
npm run build       # Production build to dist/
npm run preview     # Preview production dist/ locally
```

## Project Documentation

- [docs/IMPLEMENTATION_PLAN.md](./docs/IMPLEMENTATION_PLAN.md) — Architecture, brand tokens, catalog specification, and milestone status.
- [docs/DEVELOPMENT_PROGRESS.md](./docs/DEVELOPMENT_PROGRESS.md) — Execution log, asset provenance, test results, and REA browser QA evidence IDs.
- [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) — Self-hosted font licenses.
