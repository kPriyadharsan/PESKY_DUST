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

---

## Responsive Engineering & Mobile Optimization Sprint (`COMPLETED`, uncommitted on `5cc2e69`)

- **Scope & Constraints**:
  - Dedicated responsive audit and refinement pass over the existing PESKY DUST storefront (`index.html`, `src/styles/globals.css`, navigation/overlays, intro, showcase, PDP, editorial, lab, films, contact).
  - Preserved the locked `100dvh` outer bezel with zero outer browser scrollbars (`html` and `body` both compile to `height: 100dvh; overflow: hidden; overscroll-behavior: none`), while enabling clean internal scrolling (`.pd-admin-scroll`) and compact `@media (max-height: 520px/540px)` spacing for overlays, forms, and constrained landscape phones.
- **Modified Files (24 source files + this ledger)**:
  - `index.html`, `src/styles/globals.css`
  - `src/components/brand/PeskyDustWordmark.tsx`, `src/components/ui/SwatchDots.tsx`
  - `src/components/layout/FloatingHeader.tsx`, `src/components/layout/MenuLevels.tsx`, `src/components/layout/AmbientNoticePill.tsx`, `src/components/layout/CartDrawer.tsx`, `src/components/layout/DemoNoticeModal.tsx`
  - `src/components/intro/HorizonIntro.tsx`
  - `src/components/showcase/FilterBar.tsx`, `src/components/showcase/ShowcaseStage.tsx`
  - `src/components/pdp/ProductDetailView.tsx`
  - `src/components/about/SpecimenBinder.tsx`
  - `src/components/films/VhsShelf.tsx`
  - `src/components/lab/LabHero.tsx`, `src/components/lab/RetroWorkstation.tsx`, `src/components/lab/ColorwayMixer.tsx`, `src/components/lab/PatinaSimulator.tsx`, `src/components/lab/AcousticBench.tsx`, `src/components/lab/BestSellersPanel.tsx`
  - `src/components/contact/MockInquiryForm.tsx`
  - `src/routes/LabRoute.tsx`, `src/routes/ContactRoute.tsx`
- **Defects Discovered & Resolved**:
  1. **Safe-area insets missing**: Added `viewport-fit=cover` (`index.html`) and `max(var(--pd-frame-pad), env(safe-area-inset-*))` on `.pd-frame-shell`, plus safe-area padding on `FloatingHeader`, `AmbientNoticePill`, and `CartDrawer`.
  2. **Tiny mobile (`320×740`)**: `PeskyDustWordmark` wrapped onto 2 lines (now single-line `whitespace-nowrap`, fluid size/tracking); `MenuLevels` `Collection` subtitle collided with the chevron pill (now `min-w-0` + `truncate` + `gap-3`); `FilterBar` pills wrapped tightly (fluid padding/gap/type); `SwatchDots` widened from `36px` → `44px` (`min-w-11`); `ColorwayMixer` swatch pills raised from `28px` → `40px`.
  3. **Mobile landscape (`844×390`, `932×430`)**: `AmbientNoticePill` overlapped `ENTER SHOWCASE` on intro; `#pd-command-menu` clipped its bottom `Admin` footer; `RetroWorkstation` CRT monitor clipped vertically; `VhsShelf` cassette labels/play icons clipped; `SpecimenBinder` outer rows tucked under navbar and `· {plate.code}` crowded adjacent frames; `ContactRoute` `text-5xl` headline pushed below navbar. Fixed with `clamp(..., min(vw, dvh), ...)` typography/sizing, `[@media(max-height:520px/540px)]` compact layouts, `hidden lg:inline` plate stamp, and `.pd-admin-scroll` internal overflow guards on menus, modals, forms, PDP, and lab panels.
  4. **Breakpoint collision (`1024×768`)**: `ProductDetailView` aligned `< Back`/`Overview`/`Details` inline with the centered `496px` navbar at `lg:` (`1024px`), overlapping `Details`. Moved the inline header plane to `xl:` (`1280px+`).
  5. **Ultrawide edge bleed (`1920×1080`)**: `VhsShelf` left/right blank reserve cassettes stopped slightly short of `1920px` corners. Increased `LEFT_BLANKS`/`RIGHT_BLANKS` from `7` → `9` (`hidden 2xl:flex` on outer 2 per side) for seamless edge-to-edge bleed.
  6. **Demo notice honesty**: Updated `DemoNoticeModal` copy to accurately list `pd_cms_v1` alongside `pd_cart_v1` and `pd_notice_seen`.
- **Automated Verification (post-fix)**:
  - `npm run typecheck`: **0 errors** (`tsc --noEmit`).
  - `npx vitest run --maxWorkers=2`: **9/9 test files, 27/27 tests passed** (`18.69s`; non-failing React `AnimatePresence`/`RouterProvider` `act(...)` stderr notices remain).
  - `npm run build`: **clean** (`1.31s`; `dist/index.html` `0.80 kB`, CSS `15.46 kB` gzip, main JS `172.47 kB` gzip, lazy `AboutRoute` `3.60 kB`, `FilmsRoute` `4.12 kB`, `LabRoute` `10.88 kB`, `AdminRoute` `11.26 kB` gzip).
- **REA MCP Browser Verification (`http://127.0.0.1:4173/`, Chromium `159.0.8154.113`, `0` page errors; all 12 IDs confirmed in `resp_spot.json`)**:
  - **Baseline**:
    - `320×740`: `ev_7d325db53d72e135e5cc34a943660ebf12428cafd1659842a55a3c0502d7758b`
    - `844×390`: `ev_167682988fb2bdb5a0af3724859416fbfabc2efe5e422d9b47f76e33b4a1f9a0`
    - `768×1024`: `ev_4b89fee83783d75898b9c28f3fe5b194055ddb521c94ad3ff642fd950575c6a5`
    - `1024×768`: `ev_60cd07bddf6cd7e330126c42bcbe211f5c94535a97b5f451ea7c2c3aa1e951c2`
    - `1920×1080`: `ev_86041531e91fc6756dbc02a82fc20f3564f414f49e5fa0754536c0e4d8971712`
  - **Post-Fix Re-Verification**:
    - `320×740`: `ev_bd2128b50dfc6037d7d6718bb5aa1bbaab856f72f005ea5e558037cc6045770d` (single-line wordmark, clean menu & stage)
    - `844×390`: `ev_e283d0f1580be32caa58fd175b89c46c840691bc4ed43e1f74a153b0ee3638b6` (Intro, Menu, Lab, Films, About, Contact fit without clipping)
    - `1024×768` (`/shop/fold-wallet`): `ev_82e4a9b2545d124acab86206f48f3583bef415c5719cce9c7caab33137ffb694` (zero navbar overlap)
    - `1920×1080` (`/films`): `ev_c2838dcab934e3acadaee8f045b502ff21b68f2ca755895dfb1a7c5d2e47551f` (edge-to-edge 21-cassette shelf)
    - `640×900` (`/shop/fold-wallet`): `ev_5ed72d263149d4144bfe332dd99cd313b3237d8781ae13b6af84e582b4da5f93` (clean stacked tablet layout)
    - `1280×720` (`/shop/fold-wallet`): `ev_f8837a590d4fa169f1204420ecaafaac8f769eeed38830a287bd22c29e13fc2a` (clean inline `xl:` desktop plane)
    - `932×430` (`/about`): `ev_124c1784c3b2bd16a8589841dbf51abbead6e7622b7e3a28d4921a8812954143` (clean 4-col landscape contact sheet, uncrowded headers)
- **Remaining Limitations (Honest Disclosure)**:
  - Individual screenshots were NOT captured for every intermediate width in the 22-entry prompt list (`340`, `360`, `375`, `393`, `414`, `430`, `480`, `600`, `820`, `900`, `1366`, `1600` were not separately captured in this sprint; fluid `clamp()`/flex/grid rules cover them continuously).
  - Locked `100dvh` bezel (per prior user request) means constrained viewports and long panels rely on internal `.pd-admin-scroll` rather than outer document scrolling.
  - No Lighthouse CLI audit was run; Vitest logs non-failing `act(...)` warnings; no real backend auth/payment/email transmission exists (local-only demo).

---

## Brand Logo & Icon Integration (`COMPLETED`, uncommitted)

- **Official Asset Integration**: Saved user-supplied `1254×1254` artwork strictly inside the project (`client/public/brand/logo-master.webp` after restructuring, originally `public/brand/logo-master.webp`) with zero external path references. Generated `logo-full-512.webp`, pure `376×376` mascot head/hair/face crop derivatives (`mascot-icon-128.webp`, `mascot-icon-256.webp`), framed `og-image.jpg` (`1200×630`), multi-res `favicon.ico` (`16/32/48`), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (`180×180`), `icon-192.png`, `icon-512.png`, and `site.webmanifest`.
- **Reusable System**: Added `BrandIcon`, `BrandWordmark`, `BrandLogo`, `brandAssets.ts`, and slim polarity-aware global `BrandFooter` inside `AppShell`. Integrated across header (mascot-only below `350px`), global footer, intro, About 35mm plaque, 404, CartDrawer empty state, DemoNoticeModal, MenuLevels footer, and Admin header (zero logos on product photos/cards/thumbnails).
- **REA Verification (`http://127.0.0.1:4173/`, Chromium `159.0.8154.113`, `0` errors across all 9 widths)**: `320×740` (`ev_75c637d447ec50c3eef11f27d3228e470ea289d60cc61b910bee90732114edb2`), `360×800` (`ev_96a349d506ed68a8ce795728601ef34b89381ef005b18a08cd98ba2e5000e9f2`), `390×844` (`ev_a336141b7bb8df41e468f80405903ce5381ccaaf6693bc5091979a051a7d208f`), `430×932` (`ev_1d2dff07a391df2e54ed00ad249c3fa1c34d38bc2e9fc917b68a3786acf8529b`), `768×1024` (`ev_b638c6e0d5df40a83e5ac2e93ec185c1319c35c3825a68b241402c87171b45de`), `1024×768` (`ev_f9b8a38f2ab79e2f70ad08f2002ecd171f8ccb6a43e189adc691cb61f312d6cd`), `1280×720` (`ev_ceab6241d241a81f9a76af8871804bd1264db69a446eb04e87f9fcd1b19c4aa7`), `1440×900` (`ev_0e3e439fe00295c7929824eeb33cbf2f07d4880f1bd76f5f647ed21f5ff5358d`), `1920×1080` (`ev_67bb16a6d0609fbf8b817bb212860a8241342ab44f79ab87fe6e42d155588baf`).

---

## Workspace Restructuring & Vercel Deployment Preparation (`COMPLETED`, uncommitted on `5cc2e69`)

- **Architecture Decision**: Codebase audit confirmed PESKY DUST is a pure client-side React 19 + Vite 8 + TypeScript 7 SPA (zero backend server, zero database, zero `fetch`/API/WebSocket calls, zero `import.meta.env`/`process.env` usage). Migrated frontend cleanly into `client/` (`@pesky-dust/client` npm workspace) preserving internal paths (`src/`, `public/`, `index.html`, `tsconfig.json`, `vite.config.ts`) without inventing empty `server/` or `shared/` directories.
- **Deployment Files Added/Updated**: `client/package.json`, root `package.json` (`workspaces: ["client"]`), regenerated root `package-lock.json`, `vercel.json` (`outputDirectory: "client/dist"`, SPA fallback excluding `/api/`, immutable `/assets/*` cache + security headers), `.env.example` (placeholder-only), `.gitignore` (added `.vercel/`, `client/dist/`, `client/node_modules/`, `server/dist/`, `server/node_modules/`), and `README.md`.
- **Verification (post-migration, from repo root)**:
  - `npm install`: Clean (`0` vulnerabilities, `@pesky-dust/client@0.0.0 -> .\client`).
  - `npm run typecheck`: **0 errors**.
  - `npm --workspace=client exec -- vitest run --maxWorkers=2`: **9/9 test files, 27/27 tests passed**.
  - `npm run build`: **Succeeded** in `1.70s` (`client/dist/`, `2861` modules — identical to baseline).
  - Secret scan: **0** secret patterns found.
  - REA Regression (`http://127.0.0.1:4173/`, serving `client/dist/`): Desktop `1440×900` (`ev_a665f7b1ef6ea3dd7eb1962afc687d2a39d3db7331ead671c10436175f024b88`, `21/21` steps, `187/187` transactions, `0` failed, `0` errors) and Mobile `390×844` (`ev_16b7ff3295c6a242de8436ece94b94b9c83bf402a53714eed7f1e52d488001f8`, `7/7` steps, `57/57` transactions, `0` failed, `0` errors).
- **Note**: Old root `dist/` (gitignored) was left untouched per non-deletion safety; active production build output is now `client/dist/`. No commits, pushes, or deployments were performed.
