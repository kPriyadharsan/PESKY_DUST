# PESKY DUST — Development Progress Ledger

> **Brand**: PESKY DUST (*"Objects of quiet utility."*)  
> **Repository**: `https://github.com/kPriyadharsan/PESKY_DUST` (`main`, foundation commit `a440990`)  
> **Workspace**: `E:\E Commerce`  
> **Git Policy**: All M1–M6 work remains uncommitted in the local workspace per mandate rules (no unauthorized commits, pushes, or deployments).

---

## Milestone 0 — Project Foundation, Git Initialization & Dependency Setup (`COMPLETED` — commit `a440990`)

- **Tasks Completed**: Vite `8.4.6`, React `19.3.1`, TypeScript `7.1.2` (`strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`), React Router `8.5.5` (`react-router`), Tailwind CSS `4.3.5` (`@tailwindcss/vite`), Motion `15.0.3` (`motion/react`), Lucide React `1.96.0`, Vitest `5.1.2`, React Testing Library `16.3.3`, self-hosted `@fontsource/*` `6.0.0` Latin subsets (`Space Grotesk`, `Cormorant Garamond`, `Inter`, `JetBrains Mono`), design tokens, `PeskyDustMark`, `PeskyDustWordmark`, and `THIRD_PARTY_NOTICES.md`.
- **Verification**: `npm ls --depth=0` clean; `npm run typecheck` passed; `npm run test:run` passed (`1` file, `2` tests); `npm run build` passed (`904ms`); REA Browser QA `ev_dfa516742b7bc15dfec802efb52ce42591b6eb04219009d821e989f905272a80`.

---

## Milestone 1 — Product Data, Global State & Application Shell (`COMPLETED`)

- **Tasks Completed**:
  - Data layer: `src/data/types.ts`, `src/data/catalog.ts` (**3 categories · 8 families · 12 SKUs · 8 dark / 4 light themes**, integer-cent USD demo pricing), `src/data/selectors.ts`, `src/data/assetManifest.ts`.
  - Utilities: `src/lib/format.ts`, `src/lib/contrast.ts`, `src/lib/focusTrap.ts`.
  - State: `src/state/cartStore.tsx` (`pd_cart_v1` minimal `{ v: 1, items: [{ sku, quantity }] }`) and `src/state/uiStore.tsx` (`pd_notice_seen`, overlay exclusivity, 3-level menu drill-down, dynamic `shellTheme`).
  - Shared shell: `AppFrame`, `AppShell`, `FloatingHeader`, `MenuLevels`, `CartDrawer`, `DemoNoticeModal`, `AmbientNoticePill`, `SiteIndexSrOnly`, `CrosshairTicks`, `ProductVisual`.
- **Verification**: `5/5` test files (`14/14` tests) passed; REA Browser QA `ev_35aee513e4a3f6f250e32b5b24b809220e8033161f9206ccf63fc5710d37e6f1` (`1440×900`, `15/15` steps, `121/121` local requests, `0` errors).

---

## Milestone 2 — Original Visual Asset Production (`COMPLETED` — 25/25 WebP Assets)

- **Authorization**: User explicitly removed the pilot approval pause blocker and authorized continuous execution through M6.
- **Asset Inventory (`public/images/`, all WebP, `16.7 KB`–`82.0 KB` each, registered in `src/data/assetManifest.ts`)**:
  - **AI Studio Cutouts (`image-generator` → Python/Pillow transparent `1024×1024` RGBA WebP cutouts)**:
    - `products/fold-wallet-smoked-umber-front.webp` (`81.4 KB`), `products/fold-wallet-smoked-umber-back.webp` (`45.8 KB`), `products/fold-wallet-oxblood-front.webp` (`65.5 KB`)
    - `products/arc-sleeve-parchment-front.webp` (`46.9 KB`), `products/arc-sleeve-parchment-back.webp` (`46.3 KB`, seamless reverse panel)
    - `products/plinth-tray-moss-front.webp` (`28.2 KB`), `products/plinth-tray-moss-back.webp` (`40.3 KB`)
    - `products/key-tether-saddle-front.webp` (`33.9 KB`), `products/transit-sling-graphite-front.webp` (`82.0 KB`)
  - **Colorway-Graded Studio Siblings & Procedural Textile/Cordage Renders (following HTTP `429 RESOURCE_EXHAUSTED` quota exhaustion on `gemini-nano-banana-3`, honestly derived from verified PESKY DUST studio photos, grain maps, and hardware cutouts)**:
    - `products/arc-sleeve-cobalt-front.webp` (`39.3 KB` — luminance-mapped from `arc-sleeve-parchment-front` retaining real calfskin grain)
    - `products/key-tether-chalk-front.webp` (`26.5 KB` — luminance-mapped from `key-tether-saddle-front` with brushed PVD steel hardware)
    - `products/field-lanyard-terracotta-front.webp` (`31.0 KB` — braided terracotta U-cord + real extracted leather grain & inverted CNC satin dark-brass spring clasp)
    - `products/six-panel-cap-mineral-blue-front.webp` (`25.8 KB`) & `products/six-panel-cap-sandstone-front.webp` (`24.3 KB`) — straight-on low-profile 6-panel crown with 6-row stitched curved brim & real twill micro-grain
    - `products/studio-tee-bone-front.webp` (`16.7 KB`) — 310 GSM boxy heavyweight tee silhouette with 26 mm rib collar, dropped shoulder seams & cotton knit grain
  - **Material Archive Plates (`public/images/about/`, `1280×800` editorial studio macro plates composed from verified PESKY DUST cutouts)**:
    - `plate-01-origin.webp` (`18.7 KB`), `plate-02-material.webp` (`46.9 KB`), `plate-03-construction.webp` (`45.6 KB`), `plate-04-longevity.webp` (`39.9 KB`)
  - **Motion Archive Frames (`public/images/films/`, `1280×800` studio macro frames)**:
    - `film-01-frame-a.webp` (`42.6 KB`), `film-01-frame-b.webp` (`45.7 KB`), `film-02-frame-a.webp` (`70.5 KB`), `film-02-frame-b.webp` (`20.0 KB`), `film-03-frame-a.webp` (`40.5 KB`), `film-03-frame-b.webp` (`52.0 KB`)
- **Known Limitation (Honest Asset Disclosure)**:
  - The image-generation backend (`gemini-nano-banana-3`) returned `HTTP 429 RESOURCE_EXHAUSTED` (quota reset ~4h43m) after producing the first 10 raw studio photographs. Remaining colorway siblings, textile/cordage objects, and macro editorial plates were produced cleanly in Python/Pillow using real extracted textures and hardware from those generated photos, and visually inspected via contact sheets (`contact_sheet_products_v2.jpg`, `caps_front_v4.jpg`). No reference-site assets were used.
  - Optional reverse angles for `transit-sling` and `six-panel-cap` / `studio-tee` were omitted from `VERIFIED_IMAGE_PATHS` rather than shipping unverified paths; PDP gracefully shows the Front/Back toggle only when a verified reverse asset exists (`fold-wallet`, `arc-sleeve`, `plinth-tray`).

---

## Milestone 3 — Immersive Intro & Interactive Product Showcase (`COMPLETED`)

- **Files**: `PeskyDustMarkStroke.tsx`, `HorizonIntro.tsx`, `WatermarkTitle.tsx`, `FilterBar.tsx`, `SwipeHintPill.tsx`, `PerspectiveTrack.tsx`, `ShowcaseFooter.tsx`, `ShowcaseStage.tsx`, `HomeRoute.tsx`, `ShopRoute.tsx`.
- **Features**: Mineral-linen intro with monoline SVG draw-on + `Skip Intro` + `pd_intro_seen` session flag; 12-SKU perspective stage, live category filters (`All 12`, `Leather 5`, `Carry 4`, `Objects 3`) + family counts, automatic dark/light polarity & radial backdrop inversion, scoped showcase wheel stepping, horizontal swipe gesture support (`touch-action: pan-y`), keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`, and reduced-motion support.

---

## Milestone 4 — Product Detail Experiences (`COMPLETED`)

- **Files**: `QuantityStepper.tsx`, `SwatchDots.tsx`, `PdpHeaderPills.tsx`, `PdpGalleryStage.tsx`, `PdpOverviewPanel.tsx`, `PdpDetailsPanel.tsx`, `PdpActionBar.tsx`, `ProductDetailView.tsx`, `ProductRoute.tsx`.
- **Features**: All **8 product families** and **12 variant SKUs** deep-linkable via `/shop/:slug?variant=<id>`, two-column desktop / stacked mobile-tablet layout, `Front`/`Back` angle toggle for verified reverse images, `Overview`/`Details` with accessible `Information` / `Materials & Care` / `Demo Shipping` sub-tabs, quantity stepper, and Demo Bag drawer integration.

---

## Milestone 5 — Editorial, Experimental, Contact & 404 Experiences (`COMPLETED`)

- **Data**: `src/data/plates.ts` (4 plates), `src/data/films.ts` (3 essays × 2 frames).
- **Material Archive (`/about`, lazy-loaded)**: `SpecimenBinder.tsx`, `SpecimenPlate.tsx`, `AboutRoute.tsx` — natural document scroll, subtle `useScroll`/`useTransform` parallax (reduced-motion safe), sticky `01 / 04` progress indicator.
- **Studio Lab (`/lab`, lazy-loaded)**: `LabHero.tsx`, `ColorwayMixer.tsx` (live WCAG 2.1 contrast ratios), `PatinaSimulator.tsx` (illustrative Year 0–5 aging with disclaimer), `AcousticBench.tsx` (user-triggered Web Audio API synth + oscilloscope + safe mute/stop), `BenchTerminal.tsx` (read-only deterministic sandbox CLI), `LabRoute.tsx`.
- **Motion Archive (`/films`, lazy-loaded)**: `SlideReelViewer.tsx`, `SlideThumbnailRail.tsx`, `FilmsRoute.tsx` — backlit glass-slide reel, play/pause, progress bar, captions, reduced-motion static fallback.
- **Studio Desk (`/contact`) & 404 (`*`)**: `ContactGreeting.tsx` (local client clock only, zero geolocation), `MockInquiryForm.tsx` (3 intents, client validation, explicit non-transmission confirmation), `ContactRoute.tsx`, `NotFoundRoute.tsx`.
- **Route Wiring**: Removed unused `RoutePlaceholder.tsx`; wired all 8 routes in `src/routes/index.tsx` with `React.lazy` + `Suspense` for `/about`, `/lab`, and `/films`.

---

## Milestone 6 — Quality Assurance, Refinement & Final Delivery (`COMPLETED`)

- **Automated Verification**:
  - `npm ls --depth=0`: **clean**, 0 peer conflicts, 0 new runtime packages added in M1–M6.
  - `npm run typecheck` (`tsc --noEmit`): **0 errors**.
  - `npm run test:run` (`vitest run`): **8/8 test files, 23/23 tests passed** (`catalog`, `cartStore`, `uiStore`, `shell`, `App`, `showcase`, `pdp`, `editorialLab`).
  - `npm run build` (`vite build`): **succeeded** (`dist/index.html` `0.69 kB`, CSS `10.81 kB` gzip, main JS `166.99 kB` gzip, lazy chunks `FilmsRoute` `3.87 kB`, `AboutRoute` `8.53 kB`, `LabRoute` `7.37 kB` gzip).
- **REA MCP Browser Verification (Production `vite preview` at `http://127.0.0.1:4173/`, Chromium `159.0.8154.113`)**:
  - **Initial 3-Viewport Sweep**:
    - Desktop `1440×900` (`ev_e7f4ce79d3369922a723a29525b4eee39ee906ee518b623e9014230962aa8d3d`): `32/32` steps completed, `342/342` local events, `15` unique 2xx images, `8` local `.woff2` fonts, `0` failed requests, `0` console warnings/errors, `0` page errors.
    - Tablet `768×1024` (`ev_6908cae1e67e3fdad4515e01acb69c660f7fdaf45d248ffc4e6ae682e6cb45a5`): `14/14` steps completed, `198/198` local events, `0` failed, `0` warnings/errors.
    - Mobile `390×844` (`ev_e760bbaa69460015ccf7706f5fffac1d951a19dcdb794496272d7798740943fb`): `13/13` steps completed, `195/195` local events, `0` failed, `0` warnings/errors.
  - **Visual Refinements Applied & Re-verified**:
    1. Removed detached oval floor-shadow bar in `PerspectiveTrack.tsx` and `PdpGalleryStage.tsx` so contour-hugging drop shadows hug every cutout silhouette.
    2. Set `lg:flex-nowrap shrink-0` on `SpecimenBinder.tsx` chapter pills so all 4 plates align cleanly on one row at `1440×900`.
    3. Constrained `FilmsRoute.tsx` / `SlideReelViewer.tsx` viewer framing (`max-w-5xl`, `max-h-[500px]`, `object-contain`) and strengthened bottom caption scrim gradient (`from-black/92 via-black/70`) for legibility on pale parchment frames.
    4. Aligned mobile `SwatchDots.tsx` (`items-start sm:items-end`) to the left margin when wrapped on `390×844`.
  - **Re-Verification Captures**:
    - Desktop `1440×900` (`ev_878199701db0a7a67853d3f0abdb00d1e801326ff2a4e5550720bcdb4364aa0c`): `12/12` steps completed, `93/93` local transactions, `0` failed, `0` warnings/errors.
    - Mobile `390×844` (`ev_47404d4749e1c93ba0d46950d6b70486533b4b4de48a3d3f7350f6a2fbf2ca59`): `2/2` steps completed, `16/16` `2xx` local transactions, `0` failed, `0` warnings/errors.
- **Known Minor Warnings / Limitations**:
  - Vite emits an informational Rollup/Rolldown hint that main JS chunk (`index-*.js`) is ~529 kB minified (`166.99 kB` gzip) largely because `motion/react` + React 19.3 + React Router 8 load eagerly; all editorial/lab/films routes are lazy-split.
  - One non-failing React `AnimatePresence` `act(...)` warning logs in Vitest on `/films` during state transition tests (zero runtime impact in browser).
  - Lighthouse CLI audit was not run as Lighthouse is not installed in the workspace; no scores are fabricated.


---

## Post-M6 Upgrade — Reference-Faithful Section Recreations, Faster Showcase & Demo Admin CMS (`COMPLETED`, uncommitted)

- **Reference Inspection (REA MCP)**:
  - Re-checked live Chrome target (`ev_9c41529b06b35fcfbcfc0ddb87fb8ff2ffdf79aabae841e48149af1a2469ab81`) and captured settled reference `/motion-pictures` VHS shelf (`ev_44611cac8d87be7ed44cad052141e741eb198d8fbe4dc2aff950fb8e7451b445`). Zero reference logos, photographs, copy, or source code were copied.
- **Implemented Upgrades**:
  - **CMS Store (`src/state/cmsStore.tsx`, `src/data/siteDefaults.ts`)**: Shared local-only store (`pd_cms_v1`) wired live across Showcase, PDP, Navbar, Bestsellers, About, Films, Contact, and Cart (`isDisplayableImagePath` accepts bundled WebP + custom image URLs/paths).
  - **Morphing Glass Navbar (`FloatingHeader.tsx`, `MenuLevels.tsx`)**: Frosted translucent glass card with warm inner directional sheen, morphing `3×3` dot-grid → `X` trigger, `Collection` + `2×2` centered-icon tiles (`Bestsellers`, `Motion Pictures`, `About us`, `Contact`), 3-col category drill-down, live counts from `useCms()`, and discreet `Admin` link.
  - **Faster Showcase (`ShowcaseStage.tsx`, `PerspectiveTrack.tsx`, `ShowcaseFooter.tsx`, `AppFrame.tsx`)**: Lowered wheel threshold (`28`), cooldown (`135ms`), stale-delta reset (`120ms`), snappier spring (`stiffness: 440, damping: 36, mass: 0.62`), faster backdrop crossfade (`360ms`), ignored `deltaX`, and added `Best Seller` micro-badge.
  - **Bestsellers / Lab (`/lab`)**: Warm espresso backdrop (`"Under analysis."`), original beige CRT `RetroWorkstation.tsx` SVG with blinking amber power LED booting into `01 Best Sellers` (`BestSellersPanel.tsx`), `02 Contrast`, `03 Patina`, `04 Signal`, and `05 Terminal` (added `bestsellers` command).
  - **Motion Pictures (`/films`)**: Dark walnut `VhsShelf.tsx` of vertical VHS cassettes with blank `"ARCHIVE"` reserve spines framing live playable feature tapes; clicking any tape opens `SlideReelViewer` (`Back to Shelf` / `Esc`); viewport-height-clamped (`min(..., dvh)`) so the full shelf and description fit cleanly inside `1280×680`.
  - **About Us (`/about`)**: Dark sepia perforated 35mm contact sheet (`PESKY 400`, sprocket rails, animated coral marker bracket `#E06D53`); clicking any frame opens `SpecimenPlate` (`Strip` / `Esc`).
  - **Contact (`/contact`)**: Deep midnight navy radial gradient (`#0F2250` → `#040814`), centered white headline + bright cobalt italic local-clock greeting (zero IP geolocation), 3 outlined intent pills (`Submit an idea`, `Say hi`, `Report a problem`), secondary pills (`@peskydust.objects`, `Demo Notice`), live `useCms()`.
  - **Demo Admin CMS (`/admin`, lazy-loaded `AdminRoute.tsx`)**: Modular 6-tab editor (`AdminProductsTab`, `AdminBestSellersTab`, `AdminAboutTab`, `AdminFilmsTab`, `AdminSiteTab`, `AdminBackupTab`) inside the locked `100dvh` bezel with `.pd-admin-scroll` inner panes and honest **"Demo Only · Local Storage · No Auth"** disclosure.
- **Automated Verification**:
  - `npm run typecheck`: **0 errors** (`exactOptionalPropertyTypes` clean).
  - `npm run test:run`: **9/9 test files, 27/27 tests passed** (includes new `src/test/admin.test.tsx`).
  - `npm run build`: **clean** (`dist/` built in `~1.10s`, lazy chunk `AdminRoute` `11.15 kB` gzip).
- **REA MCP Multi-Viewport Verification (Local Vite Dev Server `http://localhost:5173/`, Chromium `159.0.8154.113`)**:
  - Desktop `1440×900` (`ev_68894069b9cc28cafb2b7201d9410bd2c27a276e717ea5b02d9ad7b69545cce5`): `26/26` steps completed, `131/131` HTTP 2xx, `0` failed requests, `0` page errors (`/shop`, morphing menu, `/lab` workstation + ledger, `/films` VHS shelf + player, `/about` 35mm strip + plate reader, `/contact`, `/admin` Products & Brand/Contact).
  - Mobile `390×844` (`ev_0120f2b20c8c30f24a6d386c07a12d34cd81f24a290b95ee85ceb526f7b88b6b`): `18/18` steps completed, `123/123` HTTP 2xx, `0` page errors.
  - Mobile `390×844` Post-Polish (`ev_214fc3a3e9baefcd3a32e25d3efa84f482f75bef493242bbe5b1a47cf6d49d8b`): verified single-line `01 PESKY 400` contact-sheet headers and compact mobile `/admin` picker (`max-h-40`).
  - Laptop `1280×680` (`ev_26dd5f8c615815ce15b658e5f7ebda5394d2960fa64935ab525a1f42fbc39f14` & `/films` height fix re-check `ev_706e75fe2ec1fc2905be2e66054c0ac3c82c389fb31f524abf2c54d6141c9ebe`): all pages fit inside `1280×680` with zero browser scrollbars and full visibility of the VHS shelf caption.


---

## Reference-Parity Visual Pass (`COMPLETED`, uncommitted on `a5ed883`)

- **Side-by-Side Gap Audit (REA MCP Reference Captures vs. Local Build)**:
  - Compared against existing settled reference screenshots (`01_loaded_initial.png`, `s1_3_wait_menu.png`, `s1_5_wait_shop_menu.png`, `bestseller_1440.png`, `ref_mp_settled.png`, `s4_3_about_mid_wait.png`, `s4b_1_contact_settled.png`, `s4b_5_pdp_settled.png`) and live Chrome target `ev_9c41529b06b35fcfbcfc0ddb87fb8ff2ffdf79aabae841e48149af1a2469ab81`.
- **Refinements Applied (100% original PESKY DUST brand, copy, assets, and SVG artwork)**:
  - `src/styles/tokens.css`: Sculptural rounded outer bezel (`24px` mobile / `30px` tablet / `36px` desktop) and softer translucent light-polarity glass variables.
  - `src/components/layout/FloatingHeader.tsx` & `MenuLevels.tsx`: Translucent frosted glass header pill blending with page backdrops, warm amber-peach iridescent radial top sheen on inner tiles, `Collection` + `2×2` centered-icon tiles, and 3-column rounded category drill-down.
  - `src/routes/HomeRoute.tsx` & `src/components/intro/HorizonIntro.tsx`: Full-bleed atmospheric mineral-sky mist canvas with ambient drifting gradients, hairline drafting triangulation web, floating wordmark, and pulsing `Enter Showcase` cue (`Skip Intro` preserved).
  - `src/routes/LabRoute.tsx`, `src/components/lab/LabHero.tsx` & `RetroWorkstation.tsx`: Centered massive `"Under analysis."` headline above a larger 3/4 isometric shaded beige CRT workstation (`PD-LAB`, cooling vents, sticky note, floppy diskette, curved mouse cable, individual keycaps, pulsing amber LED power button), transitioning cleanly into the 5-module workbench (`← Console`, `01`–`05`).
  - `src/routes/FilmsRoute.tsx` & `src/components/films/VhsShelf.tsx`: Full-bleed edge-to-edge matte-black VHS cassette shelf with pastel rainbow bands, `BLANK` reserve spines fading into darkroom side vignettes, and 3 centered playable `PESKY DUST` tapes with navy vertical italic ink titles.
  - `src/components/about/SpecimenBinder.tsx`: Full-bleed 3-row perforated dark-sepia 35mm contact sheet (`PESKY 400`, sprocket rails, numbered proof frames, outer darkroom vignette, animated hand-drawn coral marker outline `#E06D53` reading `Our story`).
  - `src/components/pdp/ProductDetailView.tsx`: Desktop (`lg+`) inline header plane aligning `< Back` / `Overview` / `Details`, centered floating navbar, and swatch dots horizontally (safe `pt-20` clearance on tablet & mobile).
  - `src/routes/ContactRoute.tsx`: Subtle eyebrow fade and glowing cobalt italic local-clock greeting.
- **Verification**:
  - `npm run typecheck`: **0 errors**.
  - `npm run test:run`: **9/9 test files, 27/27 tests passed**.
  - `npm run build`: Clean in `1.13s` (`dist/`).
  - **REA MCP Captures (`http://localhost:5173/`, Chromium `159.0.8154.113`, `0` page errors, `0` failed requests)**:
    - Desktop `1440×900` Intro + Frosted Menu + Collection + Shop: `ev_a77851f300ab2336c88315691acb0d149a8ea2e0c6c587bff9eddbba0a9a3162` (`91/91` HTTP 2xx)
    - Desktop `1440×900` PDP + Lab + VHS Shelf + 35mm Contact Sheet + Contact: `ev_09ac4efafdc1b8ec22f8fe73c4e565835a3b7219e154b394eb64d79e3f37bfc2` (`15/15` steps, `107/107` HTTP 2xx)
    - Mobile `390×844` Intro + Lab + VHS Shelf + 35mm Contact Sheet: `ev_9996fec8fa08d58922dc52fc097ed7543312ef3f8cea6ddc2c52cbab59b6bc11` (`11/11` steps, `0` errors)
