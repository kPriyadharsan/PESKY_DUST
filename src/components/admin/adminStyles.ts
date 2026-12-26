import { VERIFIED_IMAGE_PATHS } from '../../data/assetManifest.ts';

export const ADMIN_LABEL_CLS =
  'tabular-nums-mono block text-[10px] tracking-[0.16em] text-fg-muted uppercase mb-1';

export const ADMIN_INPUT_CLS =
  'w-full min-h-9 rounded-xl border border-white/14 bg-[#111317] px-3 py-1.5 text-xs text-fg-primary placeholder:text-fg-muted/70 focus:border-brass focus:outline-none';

export const ADMIN_TEXTAREA_CLS =
  'w-full rounded-xl border border-white/14 bg-[#111317] px-3 py-2 text-xs leading-relaxed text-fg-primary placeholder:text-fg-muted/70 focus:border-brass focus:outline-none resize-none';

export const ADMIN_BTN_PRIMARY =
  'tabular-nums-mono inline-flex min-h-9 items-center justify-center gap-1.5 rounded-pill bg-brass px-4 text-[10px] font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover disabled:opacity-40';

export const ADMIN_BTN_SECONDARY =
  'tabular-nums-mono inline-flex min-h-9 items-center justify-center gap-1.5 rounded-pill border border-white/18 bg-white/[0.04] px-3.5 text-[10px] tracking-[0.13em] text-fg-primary uppercase transition-colors hover:border-brass hover:text-brass disabled:opacity-35';

export const ADMIN_BTN_DANGER =
  'tabular-nums-mono inline-flex min-h-9 items-center justify-center gap-1.5 rounded-pill border border-[#E06D53]/45 bg-[#E06D53]/12 px-3.5 text-[10px] tracking-[0.13em] text-[#F4A18D] uppercase transition-colors hover:bg-[#E06D53]/25 disabled:opacity-35';

export const BUNDLED_PRODUCT_IMAGES = [...VERIFIED_IMAGE_PATHS].filter((p) =>
  p.startsWith('/images/products/'),
);

export const BUNDLED_ABOUT_IMAGES = [...VERIFIED_IMAGE_PATHS].filter((p) =>
  p.startsWith('/images/about/'),
);

export const BUNDLED_FILM_IMAGES = [...VERIFIED_IMAGE_PATHS].filter((p) =>
  p.startsWith('/images/films/'),
);

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
