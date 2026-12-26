# PESKY DUST — Original Storefront Design & Implementation Plan

> **Document Type**: Locked Implementation Plan (Updated at Milestone 0)  
> **Workspace**: `E:\E Commerce`  
> **Reference Policy**: Informed by sanitized design and interaction patterns from private Stage 1 browser research retained outside this repository. No unredacted reference report, personal data, business registration information, commercial copy, product data, or assets are included in this repository.  
> **Brand Status**: **Locked — PESKY DUST** (*"Objects of quiet utility."*). Minimal architectural luxury with tactile materiality and a slightly playful, unconventional undertone — never childish, messy, cleaning-themed, or literal dust.  
> **Project Goal**: Build a standalone, portfolio-grade, interactive everyday-carry and accessories e-commerce storefront with an entirely original fictional brand, content, visual identity, and architecture. This is **not** a developer portfolio website.  
> **Status**: **Milestones 0–6 COMPLETED & VERIFIED** (M0 committed at `a440990`; M1–M6 completed in local workspace — uncommitted pending explicit user Git authorization).

---

## 1. Workspace Audit

### 1.1 Directory, Tooling & Git State

| Check | Result | Notes |
|---|---|---|
| Workspace root (`E:\E Commerce`) | **Empty except `docs/IMPLEMENTATION_PLAN.md`** | No `package.json`, `src/`, `public/`, or `assets/` |
| Framework / Build Tooling | **None** | Green-field directory; no existing framework to preserve |
| Existing Dependencies | **None** | No `node_modules/` or lockfile |
| Routing / Components / Styling | **None** | No pre-existing source code or styles |
| Animation Libraries | **None** | None installed |
| Git Repository | **Not initialized** | Local `git init` + `.gitignore` **approved for Milestone 0** (no remote, no commit without separate approval) |
| Local `node` | `v26.15.1` | Verified available; exceeds baselines for Vite 8, React 19.3, and React Router 8 |
| Local `npm` | `11.21.3` | Verified available (default package manager; commit lockfile once approved) |
| Local `pnpm` / `bun` | Not installed | Use `npm` |
| Local `git` | `2.51.0.windows.2` | Ready for Milestone 0 |

### 1.2 Reference Documentation Boundary

- The full unredacted Stage 1 research report is **kept privately outside this repository** and will **not** be copied into `docs/reference/` or committed to Git.
- Only **sanitized design, layout, and interaction findings** appear in this plan—excluding any reference company's personal information, business registration details, physical addresses, original commercial content, brand marks, and product-specific catalog data.

### 1.3 Approved Technology Stack

Because the workspace is green-field, the stack below is selected intentionally for modern standards, lean static portfolio deployment, and independence from the reference site's framework:

| Layer | Approved Package / Version | Import / Setup Notes |
|---|---|---|
| UI Runtime | `react` & `react-dom` **`19.3.x`** | Latest stable React 19 line (supports `<ViewTransition>`, fragment refs, clean concurrent UI) |
| Language | `typescript` (latest stable compatible) | Strict mode enabled (`strict: true`) |
| Build Tool | `vite` **`8.x`** | Rolldown-powered bundler; Node `26.15.1` exceeds Vite 8's `20.19+ / 22.12+` requirement |
| Routing | `react-router` **`8.x`** | **Do NOT install `react-router-dom`** — use `react-router` / `react-router/dom` directly; ESM-only; compatible with Node `22.22+`, React `19.2.7+`, Vite `7+` |
| Styling | `tailwindcss` **`4.x`** + `@tailwindcss/vite` | CSS-first config + custom properties for per-variant ambient themes & polarity |
| Motion | `motion` (Motion for React) | **Do NOT install legacy `framer-motion`** — import exclusively from `motion/react` |
| Icons | `lucide-react` | Tree-shakable architectural stroke icons |
| State | Built-in **React Context + `useReducer`** | Minimal `localStorage` persistence for demo cart & single notice dismissal flag; no extra state library |
| Unit / Component Tests | `vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom` | Verify catalog invariants (`8` families / `12` SKUs), cart reducer, polarity tokens, keyboard nav |

> **Milestone 0 Verification Requirement**: Install compatible stable releases only, verify peer dependencies cleanly (no unreviewed `--legacy-peer-deps` bypasses), check Node `26.15.1` compatibility across Vitest/Rolldown plugins, and save the resulting `package-lock.json`.

---

## 2. Sanitized Design & Interaction Synthesis

Mapping sanitized Stage 1 interaction patterns (verified vs inferred vs unknown) into original architectural decisions for PESKY DUST:

| Pattern Area | Sanitized Reference Finding & Status | Stage 2.1 Original Design Decision |
|---|---|---|
| Storefront concept | **VERIFIED** — App-like editorial accessories storefront with flattened variant showcase rather than a traditional grid or heavy brochure footer | Keep the editorial storefront concept with an original **8-family / 12-SKU** catalog across **3 categories** |
| Outer viewport frame | **VERIFIED** — Dark outer margin framing a rounded inner canvas across routes | Use a **Matte Drafting Frame** (`#121315` outer border, `16px–28px` rounded inner frame). Allow **normal document scrolling** on editorial pages (no forced `100dvh` scroll lock) |
| Hidden semantic index | **VERIFIED** — Screen-reader/SEO semantic `<nav>` + complete catalog list behind visual showcase | Render clean semantic headings per route + `sr-only` `<nav aria-label="Site index">` and 12-SKU catalog `<ul>` |
| Intro & preloader | **VERIFIED** — Full-screen preloader on cold loads + ambient sky intro w/ line-drawn mark + cookie banner | **Improve**: Fast, lightweight intro on `/` **only** (never replay blocking splashes on internal routes). Replace clouds with a **Mineral-Linen Horizon + Single-Stroke Geometric SVG Draw** + immediate `Skip intro` pill + honest local-storage demo notice |
| Floating nav & menu | **VERIFIED** — Centered frosted pill morphing downward into a 3-level drill-down glass card w/ copyright row | Build a **3-level morphing glass pill → command card** (`Main` → `Collection` → Category list), adding `Escape` close, focus trap, and focus return |
| Showcase stage | **VERIFIED** — Dynamic radial backdrop, giant watermark, perspective-scaled items, category filter pills w/ counts, tabular counter, `<`/`>`/`Discover >` | Keep core mechanics with original styling: drafting corner ticks, **8 dark-polarity** & **4 light-polarity** themes, deliberate scoped wheel + touch swipe + keyboard nav |
| Light/dark polarity | **VERIFIED** — Automatic foreground ink, active pill, and CTA inversion between dark and light backdrops | First-class typed token (`polarity: "dark" \| "light"`) driving CSS variables on Showcase and PDP |
| Product detail page | **VERIFIED** — 2-col desktop / stacked mobile-tablet; `Back`/`Overview`/`Details`; `Front`/`Back` toggle; color swatches; bottom action bar; `Info`/`Returns`/`Shipping` tabs | Retain responsive split/stack with **live Demo Cart integration** (`Add to Bag` clearly marked as fictional demo), smooth crossfade toggles, and `Info` / `Materials & Care` / `Demo Shipping` sub-tabs |
| About / storytelling | **VERIFIED** — Dark film-strip contact sheet storytelling | **Original metaphor**: **Material Archive Specimen Plates** (`PLATE 01–04`) — normal vertical scroll, subtle parallax, macro material craft essays |
| Experimental lab | **VERIFIED** (structure) / **UNKNOWN** (live widget behavior) — Retro computer themed interactive lab | **Original metaphor**: **Industrial Hardware Workbench (`/lab`)** with 4 live browser-native widgets: Colorway Contrast Mixer, Patina Timeline Simulator, Web Audio Acoustic Bench, and Bench Terminal CLI |
| Motion / media | **VERIFIED** (structure) / **UNKNOWN** (visuals) — Shelf-themed video gallery | **Original metaphor**: **Backlit Glass Slide Reel (`/films`)** with 3 original storyboarded visual essays (CSS Ken Burns sequence + captions + accessible playback controls) |
| Contact | **VERIFIED** — Dynamic greeting, 3 intent pills, legal/company info | **Privacy-safe original approach**: Client-side local time-of-day greeting (`Intl.DateTimeFormat`, zero IP geolocation), 3 intent pills opening an inline **validated mock inquiry form** (explicitly states nothing is sent or stored), plus **Demo Notice** modal |
| Cart / checkout | **UNKNOWN** (unexercised in reference) | Original client-side **Demo Cart Drawer** (`localStorage` persisted, qty edit, remove, free-shipping meter, subtotal, **simulated demo checkout** with zero real payments or personal info) |
| Scroll / hover physics | **UNKNOWN** (not measured in Stage 1) | Deterministic, calm motion tokens; **avoid aggressive scroll hijacking**; scope wheel stepping strictly inside showcase; preserve normal scroll and touch gestures |

---

## 3. Original Brand Specification (Temporary Placeholder)

> **Disclaimer**: PESKY DUST is a completely fictional brand created exclusively for this standalone portfolio showcase project. It has no real commercial entity, business registration number, physical street address, customer reviews, or payment processing.

### 3.1 Creative Direction (Approved)
- **Category**: Premium everyday-carry, leather goods, and minimalist studio accessories.
- **Positioning**: Architectural proportion, understated luxury, tactile material honesty, and objects built to age gracefully.
- **Temporary Brand Tokens**:
  - Official Brand Name: PESKY DUST
  - Tagline: *"Objects of quiet utility."*
  - Fictional Email Placeholder (RFC 2606): `hello@peskydust.example`
  - Fictional Social Placeholder: `@peskydust.objects`
- **Content Tone**: Calm, precise, understated, tactile. Short declarative sentences. No hype, no exclamation marks, no fake scarcity ("Only 2 left!"), no fabricated testimonials or press quotes.

### 3.2 Logo Direction (Hold Until Brand Selection)
- **Concept Direction**: Geometric monoline architectural mark (minimal structural silhouette with a clean bisecting axis — distinct from calligraphic script monograms). Final letterform integration awaits approval of the brand name in §13.
- **Planned SVG Deliverables (generated independently — never copied)**:
  - `PeskyDustMarkStroke`: Single continuous `<path>` SVG for the intro draw-on animation.
  - `PeskyDustMarkSolid`: Balanced vector mark (`24px`–`48px`) for header pill and favicon.

### 3.3 Color System

#### Brand Anchor Tokens
| Token | Hex | Role |
|---|---|---|
| `--pd-bezel` | `#121315` | Outer matte drafting frame margin |
| `--pd-obsidian` | `#181A1E` | Default dark editorial surface (About, Lab, Contact) |
| `--pd-limestone` | `#F0EDE6` | Default warm mineral light paper surface |
| `--pd-brass` | `#B8935E` | Signature warm metallic accent (PDP primary CTA, active indicators) |
| `--pd-brass-hover` | `#C8A571` | Accent hover state |
| `--pd-sage` | `#6D7D72` | Secondary muted craft accent |
| `--pd-signal-amber` | `#D97E3A` | Lab instrument accent |

#### Polarity Inversion Tokens
Each variant declares `polarity: "dark"` (light ink on deep backdrop) or `polarity: "light"` (dark ink on pale backdrop):

| Variable | `data-polarity="dark"` | `data-polarity="light"` |
|---|---|---|
| `--fg-primary` | `#F7F6F2` | `#161719` |
| `--fg-secondary` | `rgba(247, 246, 242, 0.72)` | `rgba(22, 23, 25, 0.66)` |
| `--fg-muted` | `rgba(247, 246, 242, 0.48)` | `rgba(22, 23, 25, 0.44)` |
| `--watermark` | `rgba(255, 255, 255, 0.08)` | `rgba(20, 22, 26, 0.06)` |
| `--pill-surface` | `rgba(28, 30, 34, 0.44)` | `rgba(244, 241, 235, 0.58)` |
| `--pill-border` | `rgba(255, 255, 255, 0.22)` | `rgba(22, 23, 25, 0.18)` |
| `--pill-active-bg` | `#F7F6F2` | `#161719` |
| `--pill-active-fg` | `#161719` | `#F7F6F2` |
| `--glass-card-bg` | `rgba(34, 36, 42, 0.62)` | `rgba(245, 243, 238, 0.72)` |

### 3.4 Typography System

Open-license webfonts (self-hosted via `@fontsource/*` 6.0.0 OFL-1.1 Latin subsets — zero runtime requests to Google Fonts):

| Role | Font Family | Weight / Style | Usage |
|---|---|---|---|
| **Display & Watermark** | `Space Grotesk` | `600`, `700` | Giant showcase watermark, product titles, section headlines, wordmark |
| **Editorial Accent** | `Cormorant Garamond` | `400`, `500` **Italic** | Edition labels (*Smoked Umber*), pull-quotes, contact greeting accent |
| **UI & Body** | `Inter` | `400`, `500`, `600` | Nav items, filter pills, descriptions, specs, buttons, cart drawer |
| **Technical Index** | `JetBrains Mono` | `400`, `500` | `tabular-nums` counters (`01 / 12`), plate numbers (`PLATE 02`), lab readouts, CLI |

#### Type Scale & Spacing Tokens
- **Watermark**: `clamp(3.75rem, 16vw, 13.5rem)`, line-height `0.86`, tracking `-0.03em`, uppercase.
- **Hero / Section H1**: `clamp(2.25rem, 5vw, 4.25rem)`, line-height `0.98`, tracking `-0.025em`.
- **PDP Title**: `clamp(2rem, 3.8vw, 3.5rem)`, line-height `0.95`, uppercase.
- **Edition Subtitle**: `clamp(1.5rem, 2.6vw, 2.4rem)`, italic serif, line-height `1.05`.
- **Overline**: `0.72rem` (`11.5px`), uppercase, tracking `0.18em`, `JetBrains Mono`.
- **Body**: `0.9375rem` (`15px`), line-height `1.55`, max measure `46ch`.
- **Spacing**: `4px` base unit; frame padding `8px` (mobile) / `12px` (tablet) / `16px` (desktop); safe gutter `20px` (mobile) / `32px` (tablet) / `48px` (desktop).
- **Radii**: Inner viewport frame `16px` / `22px` / `28px`; glass cards `24px`; pills `9999px`.

### 3.5 Visual Language & Product Photography Direction
- **Drafting Accents**: Hairline corner registration ticks (`10px` L-brackets) and subtle mono coordinates (`SKU 01—12`, `PLATE 01 / 04`) ground floating objects visually.
- **Product Photography**: Straight-on or gentle ¾ orthographic studio cutouts on **transparent WebP backgrounds**; soft diffuse top-left lighting (`4800K`); clean matte edge definition; zero props/hands/brand logos resembling existing companies; consistent `15%` framing margin inside `1:1` canvases; **CSS drop shadows** so lighting integrates naturally with every variant's radial backdrop.

---

## 4. Website Architecture & Route Breakdown

### 4.1 Route Table

All routes resolve cleanly via `react-router` (v8). **No `100dvh` scroll locking on editorial pages** — only the Showcase/Intro viewport stage uses full-viewport framing while keeping fallback accessibility and normal vertical exit behavior where appropriate.

| Route | Experience Name | Scroll Mode | Purpose & Entry Behavior |
|---|---|---|---|
| `/` | Horizon Intro → Showcase | Viewport stage w/ easy `Skip intro` & scroll exit | Shows mineral-linen intro once per session (`sessionStorage` flag) → transitions smoothly into 12-SKU showcase |
| `/shop` | Collection Showcase | Viewport stage (direct entry) | Bypasses intro; supports `?category=leather\|carry\|objects` query filter (`8` families / `12` SKUs) |
| `/shop/:slug` | Product Detail View | Normal scroll on `<1024px`; comfortable full-height split on `≥1024px` | Deep-linkable PDP for all **8 product families** (`/shop/fold-wallet`, `/shop/arc-sleeve`, `/shop/plinth-tray`, `/shop/key-tether`, `/shop/transit-sling`, `/shop/field-lanyard`, `/shop/six-panel-cap`, `/shop/studio-tee`) with `?variant=<id>` |
| `/about` | Material Archive | **Normal document scroll** (`min-h-dvh`) | 4 numbered specimen plates (`PLATE 01–04`) with subtle scroll-linked parallax & sticky plate indicator |
| `/lab` | Studio Lab | **Normal document scroll** (`min-h-dvh`) | Industrial anodized hardware workbench with 4 functional browser-native widgets |
| `/films` | Motion Archive | **Normal document scroll** (`min-h-dvh`) | Backlit glass-slide reel w/ 3 original visual essays, captions, and accessible playback controls |
| `/contact` | Studio Desk | **Normal document scroll** (`min-h-dvh`) | Local time-of-day greeting (`Intl.DateTimeFormat`, zero IP tracking), 3 intent pills, validated **mock inquiry form** (never sends data), Demo Notice modal |
| `*` | Not Found | Normal centered view | Brand-matched 404 screen w/ `Back to Collection` pill |

### 4.2 Navigation Architecture

```mermaid
flowchart TD
    Header["Floating Glass Pill Header\n(PeskyDustMark | Menu Toggle | Bag + Count)"]
    Header --> Card["Expanded Frosted Command Card\n(Focus-trapped, Esc to close)\nFooter: © 2026 PESKY DUST · Demo"]
    Header --> Bag["Demo Cart Slide-Over Drawer\n(localStorage only, qty edit, mock checkout)"]
    Card --> Coll["Collection (drill-down >)"]
    Card --> Lab["Studio Lab (/lab)"]
    Card --> Films["Motion Archive (/films)"]
    Card --> About["Material Archive (/about)"]
    Card --> Contact["Studio Desk (/contact)"]
    Coll --> All["VIEW ALL COLLECTION (/shop — 8 families / 12 SKUs)"]
    Coll --> CatL["Leather Goods (3 families · 5 SKUs)"]
    Coll --> CatC["Everyday Carry (3 families · 4 SKUs)"]
    Coll --> CatO["Apparel & Objects (2 families · 3 SKUs)"]
    CatL --> LP["Fold Bi-Wallet (2) · Arc Card Sleeve (2) · Plinth Desk Tray (1)"]
    CatC --> CP["Key Tether 02 (2) · Transit Sling (1) · Field Lanyard (1)"]
    CatO --> OP["Six-Panel Cap (2) · Studio Heavy Tee (1)"]
```

- **Minimal Local Storage Notice Pill**: Appears once at bottom-center until dismissed (`pd_notice_seen=1`): *"Fictional demo storefront. Local browser storage is used solely for your demo bag — no tracking cookies, real orders, or payments."* + **`Got it`** button + `Details` link opening `DemoNoticeModal`.

### 4.3 Semantic & Accessibility Layer
- Visually hidden `<nav aria-label="Site index" className="sr-only">` present across routes, exposing all 7 main routes and all **8 product family** links.
- On `/` and `/shop`, an `sr-only` `<h1>PESKY DUST — Objects of quiet utility</h1>`, category headings, and a complete **12-SKU** `<ul>` keep the full collection discoverable without operating the carousel.

---

## 5. Component Hierarchy

```text
src/
├── main.tsx                        # React 19.3 entry + router mount + font imports
├── App.tsx                         # MotionConfig + Providers + RouterProvider
├── styles/
│   ├── tokens.css                  # Brand palette, polarity vars, spacing, radii, easings
│   └── globals.css                 # Tailwind v4 layers, subtle SVG grain, focus-visible styles
├── data/
│   ├── types.ts                    # Strict types (ProductFamily, ProductVariant, CategorySummary, CartItem)
│   ├── catalog.ts                  # 3 categories, 8 product families, 12 variant SKUs + helper selectors
│   ├── plates.ts                   # 4 Material Archive specimen plates (/about)
│   └── films.ts                    # 3 Motion Archive visual essays (/films)
├── state/
│   ├── cartStore.tsx               # Context + useReducer + minimal versioned localStorage sync
│   └── uiStore.tsx                 # Menu open/level, bag drawer, demo notice modal, intro state
├── lib/
│   ├── format.ts                   # USD currency formatter, zero-padded index ("01 / 12"), time greeting
│   └── contrast.ts                 # Relative luminance & WCAG ratio calculator (for /lab Colorway Mixer)
├── components/
│   ├── layout/
│   │   ├── AppFrame.tsx            # Outer matte bezel + rounded container (allows natural scroll on editorial routes)
│   │   ├── FloatingHeader.tsx      # Morphing frosted pill → 3-level expanding Command Card (motion/react)
│   │   ├── MenuLevels.tsx          # Level 1 (Main), Level 2 (Collection w/ family/SKU counts), Level 3 (Families)
│   │   ├── CartDrawer.tsx          # Slide-over Demo Bag drawer + simulated checkout state
│   │   ├── DemoNoticeModal.tsx     # Fictional project disclaimer + zero-payment explanation
│   │   ├── SiteIndexSrOnly.tsx     # Semantic sr-only nav & 8-family / 12-SKU catalog index
│   │   └── AmbientNoticePill.tsx   # Single-flag local-storage notice pill
│   ├── brand/
│   │   ├── PeskyDustMark.tsx           # Placeholder geometric SVG mark (replaced only after name approval)
│   │   └── PeskyDustMarkStroke.tsx     # Single-path animated SVG stroke-draw placeholder
│   ├── ui/
│   │   ├── GlassPill.tsx           # Reusable theme-aware pill button/link
│   │   ├── QuantityStepper.tsx     # Accessible `– 1 +` stepper (44px+ hit targets on touch)
│   │   ├── SwatchDots.tsx          # Variant color selector buttons w/ active ring
│   │   └── CrosshairTicks.tsx      # Corner drafting registration marks
│   ├── intro/
│   │   └── HorizonIntro.tsx        # Mineral-linen canvas + stroke-draw mark + skip/enter trigger
│   ├── showcase/
│   │   ├── ShowcaseStage.tsx       # Orchestrates active SKU index, filter state, scoped wheel/swipe/keys
│   │   ├── AmbientBackdrop.tsx     # Crossfading radial gradient background layer
│   │   ├── WatermarkTitle.tsx      # Large low-opacity background family watermark
│   │   ├── PerspectiveTrack.tsx    # Exponential scale/opacity positioned SKU cards (touch-action: pan-y)
│   │   ├── FilterBar.tsx           # Category pills w/ SKU counts (12 / 5 / 4 / 3) + family count tooltip/meta
│   │   ├── ShowcaseFooter.tsx      # Bottom metadata (overline, family name, italic edition) + `<`/`>`/`Discover`
│   │   └── SwipeHintPill.tsx       # Tablet/mobile `• SWIPE TO EXPLORE →` prompt
│   ├── pdp/
│   │   ├── ProductDetailView.tsx   # Responsive 2-col desktop / scrollable stacked tablet & mobile
│   │   ├── PdpHeaderPills.tsx      # `< Back`, `Overview`, `Details` tabs
│   │   ├── PdpOverviewPanel.tsx    # Family title, edition, tagline, chips, dims, craft note
│   │   ├── PdpDetailsPanel.tsx     # `Info` / `Materials & Care` / `Demo Shipping` sub-tabs + <dl> specs
│   │   ├── PdpGalleryStage.tsx     # Studio cutout + Front/Back crossfade + soft shadow
│   │   └── PdpActionBar.tsx        # Price, QuantityStepper, `Add to Bag` (demo), `<`/`>` variants, demo footer
│   ├── about/
│   │   ├── SpecimenBinder.tsx      # Normal vertical scroll container w/ sticky plate progress
│   │   └── SpecimenPlate.tsx       # Individual architectural catalog plate w/ macro image & specs
│   ├── lab/
│   │   ├── LabHero.tsx             # Industrial workbench intro + anchor links
│   │   ├── ColorwayMixer.tsx       # Hide/edge/hardware SVG configurator + live WCAG contrast meter
│   │   ├── PatinaSimulator.tsx     # Year 0–5 illustrative aging scrubber
│   │   ├── AcousticBench.tsx       # Web Audio gentle synth + Canvas oscilloscope (user-triggered, mute-safe)
│   │   └── BenchTerminal.tsx       # Interactive CLI w/ clickable quick-command chips
│   ├── films/
│   │   ├── SlideReelViewer.tsx     # Backlit glass-slide viewer w/ Ken Burns sequence, play/pause, captions
│   │   └── SlideThumbnailRail.tsx  # Slide selector cards
│   └── contact/
│       ├── ContactGreeting.tsx     # Local time-of-day greeting (zero IP geolocation)
│       └── MockInquiryForm.tsx     # Intent-tabbed validated form w/ explicit "Demo only — nothing sent" state
└── routes/
    ├── HomeRoute.tsx               # `/`
    ├── ShopRoute.tsx               # `/shop`
    ├── ProductRoute.tsx            # `/shop/:slug`
    ├── AboutRoute.tsx              # `/about`
    ├── LabRoute.tsx                # `/lab`
    ├── FilmsRoute.tsx              # `/films`
    ├── ContactRoute.tsx            # `/contact`
    └── NotFoundRoute.tsx           # `*`
```

---

## 6. Product Data Model & Corrected Catalog (`8` Families · `12` Variant SKUs)

### 6.1 TypeScript Schema (`src/data/types.ts`)

```ts
export type CategoryId = "leather" | "carry" | "objects";
export type ThemePolarity = "dark" | "light";

export interface CategoryDefinition {
  id: CategoryId;
  label: string;           // "Leather Goods" | "Everyday Carry" | "Apparel & Objects"
  shortLabel: string;      // "Leather" | "Carry" | "Objects"
  familyCount: number;     // 3 | 3 | 2 (total: 8) — verified by unit test against catalog
  skuCount: number;        // 5 | 4 | 3 (total: 12) — verified by unit test against catalog
}

export interface VariantTheme {
  bgCenter: string;        // Radial spotlight hex
  bgEdge: string;          // Outer vignette hex
  polarity: ThemePolarity;
  accentCta: string;       // PDP primary CTA fill (default: #B8935E)
  accentCtaInk: string;    // Contrast-verified CTA text color
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;              // Query param value: ?variant=<id>
  sku: string;             // Fictional demo code, e.g. "PD-FW-01"
  editionLabel: string;    // e.g. "Smoked Umber"
  swatchHex: string;
  priceCents: number;      // Integer cents (USD) — illustrative demo pricing
  images: {
    front: string;         // Transparent WebP cutout path
    back?: string;         // Optional reverse-angle cutout
    frontAlt: string;
    backAlt?: string;
  };
  theme: VariantTheme;
  shortNote: string;
  inStockDemo: boolean;
}

export interface ProductFamily {
  slug: string;            // Route segment: /shop/<slug>
  category: CategoryId;
  overline: string;        // e.g. "BI-WALLET"
  name: string;            // e.g. "Fold Bi-Wallet"
  watermark: string;       // e.g. "BI-WALLET"
  tagline: string;
  attributeChips: string[]; // Up to 3 on desktop; first 2 on tablet/mobile
  dimensions: string;
  craftQuote: string;
  specs: ProductSpec[];
  careNotes: string[];
  shippingNote: string;    // Explicitly labeled as demo information
  variants: ProductVariant[]; // 1..2 variants per family across the 8 families
}

export interface ShowcaseEntry {
  family: ProductFamily;
  variant: ProductVariant;
  skuIndex: number;        // 0..11 across all 12 SKUs
}

export interface CartItem {
  sku: string;
  slug: string;
  variantId: string;
  name: string;
  editionLabel: string;
  unitPriceCents: number;
  quantity: number;
  thumbnail: string;
  swatchHex: string;
}
```

### 6.2 Corrected Catalog Breakdown (`3` Categories · `8` Product Families · `12` Variant SKUs)

> **Pricing Disclaimer**: All USD prices below are **illustrative demo figures** only — no real inventory or payment exists.

#### Leather Goods — **3 product families · 5 variant SKUs** (`4` dark, `1` light)

| SKU # | Family (`slug`) | Variant (`?variant=`) | Demo SKU | Demo Price | Polarity | Ambient Theme (`center → edge`) |
|---:|---|---|---|---:|---|---|
| 01 | **Fold Bi-Wallet** (`fold-wallet`) | Smoked Umber (`smoked-umber`) | `PD-FW-01` | `$165` | `dark` | `#4E3A2F → #1C1410` |
| 02 | **Fold Bi-Wallet** (`fold-wallet`) | Oxblood (`oxblood`) | `PD-FW-02` | `$165` | `dark` | `#622B31 → #230F12` |
| 03 | **Arc Card Sleeve** (`arc-sleeve`) | Raw Parchment (`parchment`) | `PD-AS-01` | `$95` | **`light`** | `#F4EFE6 → #D2C8B8` |
| 04 | **Arc Card Sleeve** (`arc-sleeve`) | Slate Cobalt (`cobalt`) | `PD-AS-02` | `$95` | `dark` | `#334A6B → #131D2D` |
| 05 | **Plinth Desk Tray** (`plinth-tray`) | Moss Calf (`moss`) | `PD-PT-01` | `$140` | `dark` | `#3F5447 → #16201A` |

#### Everyday Carry — **3 product families · 4 variant SKUs** (`3` dark, `1` light)

| SKU # | Family (`slug`) | Variant (`?variant=`) | Demo SKU | Demo Price | Polarity | Ambient Theme (`center → edge`) |
|---:|---|---|---|---:|---|---|
| 06 | **Key Tether 02** (`key-tether`) | Saddle Tan (`saddle`) | `PD-KT-01` | `$68` | `dark` | `#8F5D37 → #332012` |
| 07 | **Key Tether 02** (`key-tether`) | Chalk (`chalk`) | `PD-KT-02` | `$68` | **`light`** | `#F2F2EE → #CECEC8` |
| 08 | **Transit Sling** (`transit-sling`) | Graphite (`graphite`) | `PD-TS-01` | `$245` | `dark` | `#3B3E45 → #141519` |
| 09 | **Field Lanyard** (`field-lanyard`) | Terracotta (`terracotta`) | `PD-FL-01` | `$52` | `dark` | `#A44F37 → #3E1C12` |

#### Apparel & Objects — **2 product families · 3 variant SKUs** (`1` dark, `2` light)

| SKU # | Family (`slug`) | Variant (`?variant=`) | Demo SKU | Demo Price | Polarity | Ambient Theme (`center → edge`) |
|---:|---|---|---|---:|---|---|
| 10 | **Six-Panel Cap** (`six-panel-cap`) | Mineral Blue (`mineral-blue`) | `PD-SC-01` | `$58` | `dark` | `#3F5B73 → #182530` |
| 11 | **Six-Panel Cap** (`six-panel-cap`) | Sandstone (`sandstone`) | `PD-SC-02` | `$58` | **`light`** | `#EFE7DA → #CBBFA9` |
| 12 | **Studio Heavy Tee** (`studio-tee`) | Bone (`bone`) | `PD-ST-01` | `$82` | **`light`** | `#F4F2ED → #D6D2C9` |

#### Model Integrity Check (Enforced by Vitest)
- **Categories**: `3` (`leather`, `carry`, `objects`)
- **Product families**: `3 + 3 + 2` = **`8`**
- **Variant SKUs**: `5 + 4 + 3` = **`12`**
- **Polarity split**: `4 + 3 + 1` = **`8` dark**, `1 + 1 + 2` = **`4` light**
- **Showcase filter counters (display SKU counts with family clarity)**:
  - `All 12` *(8 families)* → counter `01 / 12`
  - `Leather 5` *(3 families)* → counter `01 / 05`
  - `Carry 4` *(3 families)* → counter `01 / 04`
  - `Objects 3` *(2 families)* → counter `01 / 03`

---

## 7. Animation, Scroll & Interaction Plan

### 7.1 Motion Tokens (`motion/react`)

| Token | Value | Purpose |
|---|---|---|
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Calm luxury deceleration for reveals, tabs, drawers |
| `--ease-backdrop` | `cubic-bezier(0.4, 0, 0.2, 1)` | Ambient radial gradient crossfade (`650ms`) |
| `SPRING_STAGE` | `{ stiffness: 260, damping: 32, mass: 0.9 }` | Showcase carousel sliding & perspective scaling |
| `SPRING_MENU` | `{ stiffness: 320, damping: 30, mass: 0.85 }` | Floating pill → expanding glass command card |
| `SPRING_TAP` | `{ stiffness: 450, damping: 28 }` | Tactile press feedback on pills & swatches |

### 7.2 Anti-Scroll-Hijacking & Input Policy
- **No global scroll hijacking**: Never attach `window.addEventListener('wheel', ..., { passive: false })` site-wide.
- **Scoped Showcase Wheel**: Attach wheel handling **only inside the `ShowcaseStage` container** when pointer interaction occurs directly over the stage and neither the Menu Card nor the Cart Drawer is open. Use a deliberate delta threshold (`>= 60px` accumulated) and cooldown (`420ms`) so a tiny trackpad nudge does not fire multiple slides. Do not trap horizontal/vertical page exits when the user scrolls outside the stage or on editorial routes.
- **Preserve Native Vertical Scroll & Touch Gestures**:
  - Editorial routes (`/about`, `/lab`, `/films`, `/contact`) and mobile/tablet PDPs use **standard native document scrolling** — **no `100dvh` overflow locking**.
  - On the Showcase track, apply **`touch-action: pan-y`** so horizontal swipes smoothly advance slides while vertical touch gestures remain native.
- **Keyboard & Explicit Controls Always Primary**: `ArrowLeft`/`ArrowRight`, `Home`/`End`, `Enter`, `<`/`>` buttons, category filter pills, and `Skip intro` work seamlessly without requiring wheel or swipe.

### 7.3 Experience-Specific Interactions
1. **Intro (`/` only)**: Single-path geometric SVG draws in `900ms` over subtle CSS mineral mist. Any deliberate `Enter` / `Skip intro` click / swipe / single downward wheel step on the intro enters the showcase (`650ms` crossfade). Stores `pd_intro_seen=1` in `sessionStorage` so internal route navigation never replays the splash.
2. **Morphing Floating Menu**: Smooth `layout` morphing between pill and frosted card via `motion/react` `AnimatePresence` + `mode="wait"`. `Escape` and outside-click close; focus traps inside and returns to trigger.
3. **Showcase Carousel (`/` & `/shop`)**: Circular wrap-around `<`/`>`, pointer horizontal swipe (`|offset| > 56px` or `|velocity| > 350`), category pills reset `activeIndex = 0`, live `01 / XX` counter, dynamic backdrop & polarity inversion.
4. **Product Detail Page**: Swatches & `<`/`>` update URL `?variant=<id>` (`replace: true`), crossfade image/theme (`380ms`), reset to `Front`. `Overview`/`Details` crossfade left panel cleanly. `Add to Bag` updates `cartStore`, flashes `Added ✓ (Demo)`, and opens `CartDrawer`.
5. **Material Archive (`/about`)**: Normal vertical scrolling through 4 `SpecimenPlate` sections; `useScroll` + `useTransform` drives gentle GPU-only `y` parallax and pinned `01 / 04` progress readout.
6. **Studio Lab (`/lab`)**: 4 instant client-side tools — `ColorwayMixer` (live SVG + WCAG ratio), `PatinaSimulator` (Year 0–5 illustrative simulation), `AcousticBench` (Web Audio synth initiated strictly on click + Canvas oscilloscope), `BenchTerminal` (deterministic CLI w/ clickable chips).
7. **Motion Archive (`/films`)**: 3 original Ken Burns visual essays with play/pause, mute/unmute (no audio required), progress bar, and captions.
8. **Contact (`/contact`)**: Local time-of-day greeting (`Intl.DateTimeFormat`, zero IP geolocation), 3 intent pills (`Project Inquiry`, `Product Question`, `Report a Bug`), client-side validation with explicit banner: ***"Demo only — no enquiry was sent or transmitted to any server."***
9. **Reduced Motion**: Wrap app root in `<MotionConfig reducedMotion="user">`. Under `prefers-reduced-motion: reduce`, replace SVG draw/sliding/parallax with crisp `150ms` fades and pause Ken Burns drift.

---

## 8. Responsive Design Plan

| Element | **Desktop** (`≥1024px`, ref `1440×900`) | **Tablet** (`768px–1023px`, ref `768×1024`) | **Mobile** (`<768px`, ref `390×844`) |
|---|---|---|---|
| **Outer Frame Padding / Radius** | `16px` / `28px` | `12px` / `22px` | `8px` / `16px` |
| **Header Pill** | Centered, max `460px` wide | Centered, max `420px` wide | Full width (`calc(100% - 24px)`) |
| **Expanded Menu Card** | Centered, `480px` wide, 2×2 tiles | Centered, `440px` wide, 2×2 tiles | Full width inset, 2×2 compact tiles (`≥44px` hit areas) |
| **Showcase Filters** | Single row top-left + `01 / 12` top-right | Single row top-left + `01 / 12` top-right | Clean 2-row wrap; `01 / 12 · CATEGORY` merged bottom-left |
| **Showcase Track** | Up to 5 visible SKUs (`|d| <= 2`), scale `1 → 0.66 → 0.46` | Active centered + edge peek of `d = ±1` | Single centered SKU (`touch-action: pan-y`) |
| **Swipe Hint Pill** | Hidden | Visible (`• SWIPE TO EXPLORE →`) | Visible (`• SWIPE TO EXPLORE →`) |
| **Showcase `<` / `>` Buttons** | Visible beside `Discover >` | Visible beside `Discover >` | Hidden (swipe + `Discover >`) |
| **PDP Layout** | 2-col (`45%` info / `55%` cutout) | Vertical scrollable stack (`pills → header/dots → cutout → 2 chips → action bar`) | Vertical scrollable stack (`compact pills → header/dots → cutout → 2 chips → action bar`) |
| **PDP Bottom Bar** | Price + Stepper + `Add to Bag` + `<`/`>` + demo micro-footer | Price + Stepper + `Add to Bag` | Compact single-row Price + Stepper + `Add to Bag` |
| **About / Lab / Films / Contact** | Multi-column editorial grids w/ natural scroll | 2-col / stacked responsive w/ natural scroll | Single-column w/ `≥44px` touch controls & natural scroll |
| **Cart Drawer** | Right slide-over (`420px`) | Right slide-over (`380px`) | Full-width drawer / bottom sheet |

---

## 9. Original Asset Generation Plan (Approved for Milestone 2)

> **Strict Originality Rule**: Zero reference-site assets, copy, or brand marks. All imagery is freshly generated via `image-generator` (with transparent/clean matte backgrounds) and all logos/technical SVG artwork are authored independently in code.  
> **Honesty Fallback**: If `image-generator` is unavailable or fails during Milestone 2, report the limitation explicitly and use labeled geometric placeholders rather than claiming assets were generated.

### Gated 6-Step Generation Workflow
1. **Generate initial representative product image** (`fold-wallet` / `smoked-umber` front cutout).
2. **Review** lighting (`4800K` soft top-left), material realism, proportions, centering (`15%` margin), and background cleanliness/transparency.
3. **Pause for art-direction approval** before producing the remaining batch.
4. **Generate remaining product imagery**:
   - Remaining **11** front studio cutouts (completing all **12 variant SKUs**).
   - Matching **back/reverse-angle cutouts** for the **8 product families** (where distinct reverse geometry adds value — starting with wallet, card sleeve, desk tray, sling, cap, tee; verify size budget).
5. **Generate 4 About specimen plates** (`public/images/about/`):
   - `plate-01-origin.webp` — Architectural drafting desk & minimalist object study
   - `plate-02-material.webp` — Full-grain vegetable-tanned leather & brushed brass macro flatlay
   - `plate-03-construction.webp` — Saddle stitching & burnished edge detail macro
   - `plate-04-longevity.webp` — Calm studio comparison of fresh vs aged natural patina leather
6. **Generate 6 Motion Archive frames** (`public/images/films/`):
   - 3 visual essays × 2 cohesive editorial frames each (animated via lightweight CSS Ken Burns + crossfade).

*(Convert generated PNGs cleanly to optimized WebP: `<= 120 KB` product cutouts, `<= 150 KB` editorial plates; reserve explicit `width`/`height` for `CLS = 0`.)*

---

## 10. Implementation Milestones

| Milestone | Scope | Key Deliverables | Gate |
|---|---|---|---|
| **M0 — Git Init, Scaffold & Deps** | Initialize local Git repo in `E:\E Commerce` + `.gitignore` (no remote, **no commit without approval**); scaffold **Vite 8 + React 19.3 + TS**; install `react-router` 8.x, `tailwindcss` 4.x, `@tailwindcss/vite`, `motion`, `lucide-react`, `vitest`, Testing Library; verify peer deps against Node `26.15.1` & save `package-lock.json` | Clean skeleton, `tokens.css`, `globals.css`, fonts, `.gitignore` | `tsc --noEmit` + `npm run build` clean; zero peer conflicts |
| **M1 — Data, State & Shell** | Implement `types.ts`, `catalog.ts` (`3` categories, **`8` families, `12` SKUs**), `cartStore.tsx` (minimal `localStorage`), `uiStore.tsx`, `AppFrame`, `FloatingHeader`, `MenuLevels`, `CartDrawer`, `DemoNoticeModal`, `AmbientNoticePill`, `SiteIndexSrOnly` | Working 3-level morphing menu + Demo Cart drawer (placeholder mark until name finalized) | Vitest passing for catalog counts (`8`/`12`/`8 dark`/`4 light`) & cart reducer |
| **M2 — Gated Original Assets** | Follow §9 6-step workflow: 1 pilot cutout → review & approve → remaining 11 front (+ key back views) → 4 About plates → 6 Film frames → WebP optimization | `public/images/` complete & visually consistent | Contact-sheet visual approval |
| **M3 — Horizon Intro & Showcase** | `HorizonIntro`, `ShowcaseStage`, `AmbientBackdrop`, `WatermarkTitle`, `PerspectiveTrack`, `FilterBar`, `ShowcaseFooter`, `SwipeHintPill`; wire `/` & `/shop` | Full 12-SKU showcase w/ scoped wheel, `touch-action: pan-y` swipe, keyboard nav, dark/light polarity | WCAG contrast verified across all 12 themes |
| **M4 — Product Detail Pages** | `ProductDetailView` (`/shop/:slug?variant=`), `PdpHeaderPills`, `PdpOverviewPanel`, `PdpDetailsPanel`, `PdpGalleryStage`, `PdpActionBar` | All **8 product families** deep-linkable w/ variant sync, `Front`/`Back`, `Overview`/`Details`, demo `Add to Bag` | Responsive checks at `1440×900`, `768×1024`, `390×844` |
| **M5 — Editorial & Lab Routes** | `/about` (`SpecimenBinder`), `/lab` (4 interactive widgets), `/films` (`SlideReelViewer`), `/contact` (`ContactGreeting` + `MockInquiryForm`), `*` (`NotFoundRoute`) | All 7 routes complete, natural scrolling on editorial pages, demo-only contact disclaimer | Zero console errors, zero external tracking/audio |
| **M6 — QA & Portfolio Readiness** | A11y keyboard/screen-reader audit, reduced-motion check, bundle/image audit, cross-viewport screenshots (`1440×900`, `768×1024`, `390×844`), concise README (zero unredacted reference data) | Production `dist/`, passing tests & build | Complete acceptance criteria (§12) |

---

## 11. Performance, Privacy & Accessibility Requirements

### 11.1 Performance Budgets
- **Initial JS (`/`, gzipped)**: Target `< 180 KB`; lazy-load `/lab`, `/films`, and `/about` via `React.lazy` + `Suspense`.
- **Images**: WebP cutouts `<= 120 KB`, editorial plates `<= 150 KB`; explicit `width`/`height`; `eager` only for active + immediate adjacent (`|d| <= 1`), `lazy` + `decoding="async"` for offscreen.
- **Compositing**: Animate `transform`, `opacity`, and `clip-path` only; keep backdrop blurs restrained on mobile.
- **Core Web Vitals Targets**: LCP `< 2.2 s`, INP `< 150 ms`, CLS `< 0.05`.

### 11.2 Accessibility (WCAG 2.1 AA)
- **Contrast**: `≥ 4.5:1` body/UI text and `≥ 3:1` large headings across **all 12 variant themes** (8 dark, 4 light).
- **Keyboard & Focus**: Adaptive `:focus-visible` ring; full keyboard operation for Menu (`Tab`, `Enter`, `Escape`, focus trap/return), Showcase (`ArrowLeft`/`ArrowRight`, `Home`/`End`, `Enter`), PDP tabs/swatches (`aria-pressed`), and Cart Drawer.
- **Screen Readers**: Landmarks (`<header>`, `<main>`, `<nav>`), `aria-live="polite"` for slide changes and cart additions, descriptive `alt` text on all generated images.
- **Touch Targets**: `≥ 44 × 44 px` interactive controls on mobile & tablet.
- **Reduced Motion**: `<MotionConfig reducedMotion="user">` + CSS `@media (prefers-reduced-motion: reduce)`.

### 11.3 Privacy & Demo-Honesty Guardrails
- **`localStorage` minimalism**: Only `pd_cart_v1` (array of SKU, variantId, quantity) and `pd_notice_seen` (`"1"`). Zero cookies, zero analytics trackers, zero personal info, zero IP geolocation.
- **Clear demo labeling**: Cart Drawer, PDP `Add to Bag` confirmation, Demo Checkout screen, and `DemoNoticeModal` clearly identify this as a **fictional portfolio demo with no real payment processing**.
- **Contact form honesty**: `MockInquiryForm` validates locally and displays *"Demo only — no enquiry was sent"* without making any network request.

---

## 12. Acceptance Criteria

1. **Brand Originality & Documentation Hygiene**: Final selected brand name replaces PESKY DUST everywhere; zero reference names, logos, assets, fonts, company registrations, addresses, or unredacted research text exist anywhere in the repo.
2. **Exact Stack Compliance**: Uses `react` `19.3.x`, `vite` `8.x`, `react-router` `8.x` (no `react-router-dom`), `tailwindcss` `4.x` + `@tailwindcss/vite`, `motion` (`motion/react` — no `framer-motion`), `lucide-react`, Context + `useReducer`, Vitest + RTL, with clean peer dependencies and saved `package-lock.json`.
3. **Catalog Model Accuracy**: Tests confirm exactly **`3` categories**, **`8` product families**, **`12` variant SKUs**, **`8` dark-polarity** and **`4` light-polarity** themes, USD demo pricing, and accurate counters (`All 12` / `Leather 5` / `Carry 4` / `Objects 3`; `01 / 12`, `01 / 05`, `01 / 04`, `01 / 03`).
4. **Complete Route Coverage**: `/`, `/shop`, all 8 `/shop/:slug` PDPs, `/about`, `/lab`, `/films`, `/contact`, and `*` render cleanly with zero dead links and zero console errors.
5. **Non-Hijacking Scroll & Controls**: Wheel stepping is scoped exclusively inside the showcase stage; editorial routes (`/about`, `/lab`, `/films`, `/contact`) scroll naturally without `100dvh` locking; mobile preserves vertical gestures (`touch-action: pan-y`); keyboard & button controls work independently.
6. **Demo Cart & Contact Honesty**: Demo cart persists minimally in `localStorage`, completes simulated checkout with zero payment/PII fields, and Contact form never claims an enquiry was sent.
7. **Responsive & Visual Quality**: Verified screenshots at `1440 × 900`, `768 × 1024`, and `390 × 844`; zero horizontal overflow, touch targets `≥ 44 px`, mobile hides `<`/`>` arrows and shows `• SWIPE TO EXPLORE →` + merged `01 / 12 · CATEGORY`.
8. **Quality Gates**: `tsc --noEmit`, Vitest suite, and `npm run build` all pass; `prefers-reduced-motion` verified.

---

## 13. Approved Decisions & Milestone 0 Lock-In

### 13.1 Summary of Approved Decisions
- **Creative direction**: Approved — minimal architectural everyday-carry & accessories storefront, understated luxury, tactile materiality, editorial storytelling. Official brand locked as **PESKY DUST** (*"Objects of quiet utility."*).
- **Technology stack**: Approved — React `19.3.x`, TypeScript, Vite `8.x`, `react-router` `8.x` (not `react-router-dom`), Tailwind CSS `4.x` (`@tailwindcss/vite`), `motion` (`motion/react`, not `framer-motion`), `lucide-react`, Context + `useReducer`, Vitest + React Testing Library. Compatible with local Node `26.15.1`; peer deps & lockfile verified in Milestone 0.
- **Catalog model**: Approved — **`3` categories · `8` product families · `12` variant SKUs** (`Leather Goods`: 3 families / 5 SKUs; `Everyday Carry`: 3 families / 4 SKUs; `Apparel & Objects`: 2 families / 3 SKUs; `8` dark / `4` light polarity; illustrative USD demo pricing).
- **Asset generation**: Approved — Gated 6-step original AI asset workflow in Milestone 2 (pilot image → review/approval → remaining product images → 4 About plates → 6 Film frames; independent SVG logo/artwork; honest limitation note if tool unavailable).
- **Local Git**: Approved — `git init` inside `E:\E Commerce` + `.gitignore` at Milestone 0. **No remote repository. No commit without separate approval.**
- **Engineering & privacy rules**: Approved — No aggressive scroll hijacking, scoped showcase wheel, preserve normal scroll & mobile touch, no `100dvh` lock on editorial pages, reduced motion preserved, minimal `localStorage`, explicit demo-only cart & mock contact disclaimers.
- **Reference docs**: Approved — Unredacted Stage 1 research remains private outside the repo; project docs keep sanitized findings only.

### 13.2 Final Brand Selection & Archived Screening Notes

> **Legal Disclaimer**: The checks below are **preliminary public-web searches only** (performed Dec 26, 2026) to filter obvious existing brand/domain collisions. They do **not** constitute legal advice, a comprehensive domain registrar check, or trademark clearance in any jurisdiction.

| # | Candidate | Meaning & Brand Fit | Preliminary Public-Web Collision Findings | Potential Conflicts / Risk Notes |
|---|---|---|---|---|
| 1 | **`OSVERN`** | Coined architectural name blending quiet permanence (*os/stone*) with crafted renewal (*vern*); crisp 6-letter symmetry suited to embossed foil stamps and wide-tracked display type. | No active clothing, leather goods, or everyday-carry accessories brand found; no prominent live website found for `osvern.com`. | Minor unrelated hits: a firmware variable (`OSVern`), a personal name, and one furniture SKU (`Osvern` chest of drawers by Vardoren). Distant phonetic neighbors: `Oswin Hyde` (UK leather), `Oberon Design`. **Low obvious risk** *(preliminary)*. |
| 2 | **`TAVUL`** | Coined from Latin *tabula* (drafting plane / flat architectural table); short 5-letter tactile silhouette with calm Scandinavian-minimal cadence. | No commercial fashion, clothing, or leather/accessories brand found. | Unrelated hits: variant spelling of `davul` (traditional drum), a medical researcher surname, a local road name, and a niche medication/dose-tracking app (`tavul.app`). **Low obvious risk** *(preliminary)*. |
| 3 | *(Archived prior candidate)* | Removed from active project documentation after brand selection locked to **PESKY DUST**. | — | Superseded. |
| 4 | **`HALKEM`** | Coined crisp industrial-architectural word (evokes *hall* + *emblem/hem*); understated 6-letter weight suited to dark anodized hardware & studio packaging. | No active consumer fashion, leather, or accessories brand found; no prominent site found on `halkem.com`. | Minor unrelated hits: `Halkem Ltd.` / struck-off `Halkem Chemicals P. Ltd.` (industrial/chemicals) and historical painter Heinz Hajek-Halkem. Slight phonetic similarity to *Hakeem* in some regions. **Low obvious risk** *(preliminary)*. |
| 5 | **`QUELM`** | Coined quiet-minimalist 5-letter word blending *quell* + *helm/vellum*; rare, distinctive, memorable geometric mark potential (`Q`). | No clothing, leather goods, or accessories brand found. | **Notable tech collision**: `quelm.ai` / `quelm.com` is associated with an AI/LLM reliability & testing software platform. Acceptable for a fictional non-commercial portfolio demo, though less distinct in tech/portfolio searches. **Low-to-moderate risk in tech context** *(preliminary)*. |

*(Candidates tested and **rejected** during screening due to existing fashion/leather/major brand collisions: `VELMOR` [velmorstore.com leather goods], `SOVEN` [Atelier Soven / Sovarn Leather], `CLAVEM` [Clavem Leather tech accessories], `ORVETH` [apparel/leather vest/jewelry], `VORLEN` [vorlenwear/vorlens/vorlenx + trademarks], `ALVORN` [leather jackets & belts], `ELVORN` [streetwear + Elborn/Elvora], `TALVIK` [Travelin'/Roeckl leather gear], `DERVEN` [CLN shoes/Walkent leather bags], `SOLMIR` [Polish fashion brand], `VEMIR` [registered clothing trademark], `TORNEL` [major tire manufacturer], `TORVE` [Trōv leather atelier phonetic match], `NORETH` [pharmaceutical abbreviation similarity], `SOVEL` [apparel + Solevi leather], `OULEN` [clothing/leather footwear], `BRAMET` [industrial brand + local shop].)*

### 13.3 Remaining Decisions Before Milestone 1
1. **Final Brand Logo Geometry**: Refine the geometric monoline placeholder mark (`PeskyDustMark`) when beginning brand polish / Milestone 1.
2. **Font Loading Method**: **Resolved in M0** — self-hosted `@fontsource/*` 6.0.0 (`OFL-1.1`) Latin weights imported locally.
3. **Go-Ahead for Milestone 1**: Confirm to begin M1 (data model, catalog selectors, cart/UI stores, frame shell, morphing menu, and demo bag drawer) and whether to create an initial Git commit for M0.
