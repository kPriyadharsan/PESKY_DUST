# PESKY DUST

**Objects of quiet utility.**

Standalone frontend foundation for **PESKY DUST**, a fictional everyday-carry and accessories storefront built as an independent portfolio project.

> **Demo Disclaimer**: PESKY DUST is a fictional brand. This project does not process real orders, accept payments, or collect personal customer data.

## Technology Stack

- **React** `19.3.x` & **React DOM** `19.3.x`
- **TypeScript** (`strict` mode)
- **Vite** `8.x` (Rolldown bundler)
- **React Router** `8.x` (`react-router` / `react-router/dom`)
- **Tailwind CSS** `4.x` via `@tailwindcss/vite`
- **Motion** (`motion` / `motion/react`) with `reducedMotion="user"`
- **Lucide React** (`lucide-react`)
- **Self-hosted Typography** via `@fontsource/*` (Space Grotesk, Cormorant Garamond, Inter, JetBrains Mono — see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md))
- **Vitest** & **React Testing Library** (`jsdom`)

Requires **Node.js >= 22.22.0** (verified on `v26.15.1`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm run test:run    # Run Vitest unit & smoke tests once
npm run test        # Run Vitest in watch mode
npm run build       # Production build to dist/
npm run preview     # Preview production dist/ locally
```

## Project Status

- **Milestone 0 (Foundation)**: Local Git initialized (no remote, no commit), Vite + React 19.3 + TS + Tailwind v4 + React Router v8 + Motion + self-hosted fonts + Vitest smoke tests + route placeholders (`/`, `/shop`, `/shop/:slug`, `/about`, `/lab`, `/films`, `/contact`, `*`).
- See [docs/IMPLEMENTATION_PLAN.md](./docs/IMPLEMENTATION_PLAN.md) for the complete architecture, 8-family / 12-SKU catalog plan, and upcoming milestones.
