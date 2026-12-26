/**
 * Tracks image assets verified on disk under `public/images/`.
 * Prevents broken 404 requests and allows intentional architectural swatch fallbacks
 * whenever an optional image (such as a rear angle for a single-plane family) is absent.
 */
export const VERIFIED_IMAGE_PATHS = new Set<string>([
  // Product front & rear views (8 families, 12 SKUs, 3 reverse/interior views = 15 assets)
  '/images/products/fold-wallet-smoked-umber-front.webp',
  '/images/products/fold-wallet-smoked-umber-back.webp',
  '/images/products/fold-wallet-oxblood-front.webp',
  '/images/products/arc-sleeve-parchment-front.webp',
  '/images/products/arc-sleeve-parchment-back.webp',
  '/images/products/arc-sleeve-cobalt-front.webp',
  '/images/products/plinth-tray-moss-front.webp',
  '/images/products/plinth-tray-moss-back.webp',
  '/images/products/key-tether-saddle-front.webp',
  '/images/products/key-tether-chalk-front.webp',
  '/images/products/transit-sling-graphite-front.webp',
  '/images/products/field-lanyard-terracotta-front.webp',
  '/images/products/six-panel-cap-mineral-blue-front.webp',
  '/images/products/six-panel-cap-sandstone-front.webp',
  '/images/products/studio-tee-bone-front.webp',

  // Material Archive specimen plates (4 assets)
  '/images/about/plate-01-origin.webp',
  '/images/about/plate-02-material.webp',
  '/images/about/plate-03-construction.webp',
  '/images/about/plate-04-longevity.webp',

  // Motion Archive visual essay frames (6 assets)
  '/images/films/film-01-frame-a.webp',
  '/images/films/film-01-frame-b.webp',
  '/images/films/film-02-frame-a.webp',
  '/images/films/film-02-frame-b.webp',
  '/images/films/film-03-frame-a.webp',
  '/images/films/film-03-frame-b.webp',
]);

export function isVerifiedImagePath(path: string | undefined): path is string {
  return typeof path === 'string' && VERIFIED_IMAGE_PATHS.has(path);
}

/**
 * Allows verified bundled assets plus explicit custom image URLs entered in the local Demo Admin Panel.
 */
export function isDisplayableImagePath(path: string | undefined): path is string {
  if (typeof path !== 'string') {
    return false;
  }
  const trimmed = path.trim();
  if (!trimmed) {
    return false;
  }
  return (
    VERIFIED_IMAGE_PATHS.has(trimmed) ||
    trimmed.startsWith('/images/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  );
}
