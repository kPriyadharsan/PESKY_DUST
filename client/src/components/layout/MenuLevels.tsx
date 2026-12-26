import {
  ArrowLeft,
  ChevronRight,
  Film,
  Info,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import { getFamiliesByCategory, getCategoryById } from '../../data/selectors.ts';
import { formatUsd } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { BrandIcon } from '../brand/BrandIcon.tsx';

const GLASS_TILE_STYLE = {
  background:
    'radial-gradient(ellipse at 24% 8%, rgba(226, 174, 130, 0.28) 0%, rgba(145, 148, 156, 0.22) 48%, rgba(50, 52, 60, 0.28) 100%)',
};

export function MenuLevels() {
  const {
    menuLevel,
    menuCategory,
    menuDirection,
    goToMenuCollection,
    goToMenuCategory,
    goBackMenuLevel,
    setActiveCategory,
    closeOverlays,
    openDemoNotice,
  } = useUi();

  const { brand, categories, products, bestSellerSkus } = useCms();
  const totalFamilies = products.length;
  const totalSkus = products.reduce((sum, family) => sum + family.variants.length, 0);
  const activeCatDef = categories.find((cat) => cat.id === menuCategory) ?? getCategoryById(menuCategory);
  const categoryFamilies = getFamiliesByCategory(menuCategory, products);

  const slideVariants = {
    initial: (direction: number) => ({
      opacity: 0,
      x: direction * 20,
      scale: 0.985,
    }),
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -20,
      scale: 0.985,
    }),
  };

  const itemReveal = (delay: number) => ({
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.2, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="px-3 pt-1 pb-3 [@media(max-height:520px)]:pb-2">
      <AnimatePresence mode="wait" initial={false} custom={menuDirection}>
        {menuLevel === 'main' && (
          <motion.div
            key="menu-main"
            custom={menuDirection}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.19, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <motion.button
              type="button"
              onClick={goToMenuCollection}
              style={GLASS_TILE_STYLE}
              {...itemReveal(0.02)}
              className="group flex min-h-14 w-full items-center justify-between gap-3 rounded-[22px] border border-white/15 px-4 py-2.5 text-left transition-all duration-200 hover:scale-[1.01] hover:border-white/35 sm:px-5 sm:py-3 [@media(max-height:520px)]:min-h-11 [@media(max-height:520px)]:py-2"
            >
              <div className="min-w-0">
                <div className="font-display text-[15px] font-semibold text-fg-primary">
                  Collection
                </div>
                <div className="tabular-nums-mono mt-0.5 truncate text-[9.5px] text-fg-secondary sm:text-[10px]">
                  {totalFamilies} product families · {totalSkus} editions
                </div>
              </div>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-fg-primary transition-transform duration-200 group-hover:translate-x-0.5">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </motion.button>

            <div className="grid grid-cols-2 gap-2.5">
              <motion.div {...itemReveal(0.05)}>
                <Link
                  to="/lab"
                  onClick={closeOverlays}
                  style={GLASS_TILE_STYLE}
                  className="group flex min-h-[78px] flex-col items-center justify-center gap-1 rounded-[22px] border border-white/15 p-2.5 text-center transition-all duration-200 hover:scale-[1.015] hover:border-white/35 sm:min-h-[82px] sm:gap-1.5 sm:p-3 [@media(max-height:520px)]:min-h-[58px] [@media(max-height:520px)]:py-2"
                >
                  <Star className="h-4 w-4 text-fg-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                  <span className="text-xs font-medium text-fg-primary">Bestsellers</span>
                  <span className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase">
                    {bestSellerSkus.length} ranked · Lab
                  </span>
                </Link>
              </motion.div>

              <motion.div {...itemReveal(0.075)}>
                <Link
                  to="/films"
                  onClick={closeOverlays}
                  style={GLASS_TILE_STYLE}
                  className="group flex min-h-[78px] flex-col items-center justify-center gap-1 rounded-[22px] border border-white/15 p-2.5 text-center transition-all duration-200 hover:scale-[1.015] hover:border-white/35 sm:min-h-[82px] sm:gap-1.5 sm:p-3 [@media(max-height:520px)]:min-h-[58px] [@media(max-height:520px)]:py-2"
                >
                  <Film className="h-4 w-4 text-fg-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                  <span className="text-xs font-medium text-fg-primary">Motion Pictures</span>
                  <span className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase">
                    VHS Archive
                  </span>
                </Link>
              </motion.div>

              <motion.div {...itemReveal(0.1)}>
                <Link
                  to="/about"
                  onClick={closeOverlays}
                  style={GLASS_TILE_STYLE}
                  className="group flex min-h-[78px] flex-col items-center justify-center gap-1 rounded-[22px] border border-white/15 p-2.5 text-center transition-all duration-200 hover:scale-[1.015] hover:border-white/35 sm:min-h-[82px] sm:gap-1.5 sm:p-3 [@media(max-height:520px)]:min-h-[58px] [@media(max-height:520px)]:py-2"
                >
                  <Info className="h-4 w-4 text-fg-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                  <span className="text-xs font-medium text-fg-primary">About us</span>
                  <span className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase">
                    35mm Story
                  </span>
                </Link>
              </motion.div>

              <motion.div {...itemReveal(0.125)}>
                <Link
                  to="/contact"
                  onClick={closeOverlays}
                  style={GLASS_TILE_STYLE}
                  className="group flex min-h-[78px] flex-col items-center justify-center gap-1 rounded-[22px] border border-white/15 p-2.5 text-center transition-all duration-200 hover:scale-[1.015] hover:border-white/35 sm:min-h-[82px] sm:gap-1.5 sm:p-3 [@media(max-height:520px)]:min-h-[58px] [@media(max-height:520px)]:py-2"
                >
                  <Mail className="h-4 w-4 text-fg-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                  <span className="text-xs font-medium text-fg-primary">Contact</span>
                  <span className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase">
                    Studio Desk
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}

        {menuLevel === 'collection' && (
          <motion.div
            key="menu-collection"
            custom={menuDirection}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.19, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <button
              type="button"
              onClick={goBackMenuLevel}
              aria-label="Back to main menu"
              style={GLASS_TILE_STYLE}
              className="flex min-h-11 w-full items-center gap-3 rounded-[20px] border border-white/15 px-3.5 text-xs font-medium text-fg-primary transition-colors hover:border-white/35"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>Back</span>
            </button>

            <div className="pt-0.5">
              <div className="tabular-nums-mono px-2 text-[10px] tracking-[0.2em] text-fg-muted uppercase">
                Overview
              </div>
              <Link
                to="/shop"
                onClick={() => {
                  setActiveCategory('all');
                  closeOverlays();
                }}
                style={GLASS_TILE_STYLE}
                className="group mt-1.5 flex min-h-13 items-center justify-between rounded-[22px] border border-white/15 px-4 py-2.5 transition-all hover:border-white/35"
              >
                <div>
                  <div className="text-sm font-semibold text-fg-primary">View All Collection</div>
                  <div className="tabular-nums-mono text-[10px] text-fg-secondary">
                    {totalFamilies} families · {totalSkus} SKUs
                  </div>
                </div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-fg-primary transition-transform group-hover:translate-x-0.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </div>

            <div className="pt-0.5">
              <div className="tabular-nums-mono px-2 text-[10px] tracking-[0.2em] text-fg-muted uppercase">
                Products
              </div>
              <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => goToMenuCategory(category.id)}
                    style={GLASS_TILE_STYLE}
                    className="group flex min-h-[82px] flex-col items-center justify-center gap-1.5 rounded-[22px] border border-white/15 p-3 text-center transition-all hover:scale-[1.02] hover:border-white/35"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-fg-primary transition-transform group-hover:translate-x-0.5">
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-fg-primary">
                      {category.shortLabel}
                    </span>
                    <span className="tabular-nums-mono text-[10px] text-fg-muted">
                      {category.familyCount}F · {category.skuCount} SKU
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {menuLevel === 'category' && (
          <motion.div
            key={`menu-category-${menuCategory}`}
            custom={menuDirection}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.19, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={goBackMenuLevel}
                aria-label="Back to collection categories"
                style={GLASS_TILE_STYLE}
                className="inline-flex min-h-10 items-center gap-2 rounded-[18px] border border-white/15 px-3 text-xs font-medium text-fg-primary transition-colors hover:border-white/35"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Categories</span>
              </button>

              <Link
                to={`/shop?category=${activeCatDef.id}`}
                onClick={() => {
                  setActiveCategory(activeCatDef.id);
                  closeOverlays();
                }}
                className="tabular-nums-mono inline-flex min-h-10 items-center rounded-[18px] border border-white/15 bg-white/10 px-3 text-[10px] tracking-[0.1em] text-fg-primary uppercase transition-colors hover:border-white/35"
              >
                Filter {activeCatDef.shortLabel} ({activeCatDef.skuCount})
              </Link>
            </div>

            <div className="flex items-baseline justify-between px-1 pt-0.5">
              <span className="tabular-nums-mono text-[10px] tracking-[0.2em] text-fg-muted uppercase">
                {activeCatDef.label}
              </span>
              <span className="tabular-nums-mono text-[10px] text-fg-muted">
                {activeCatDef.familyCount} families · {activeCatDef.skuCount} SKUs
              </span>
            </div>

            <ul className="max-h-60 space-y-1.5 overflow-y-auto pr-0.5">
              {categoryFamilies.map((family) => {
                const leadVariant = family.variants[0];
                const editionCount = family.variants.length;
                return (
                  <li key={family.slug}>
                    <Link
                      to={`/shop/${family.slug}`}
                      onClick={closeOverlays}
                      style={GLASS_TILE_STYLE}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-[16px] border border-white/15 px-3.5 py-2 transition-colors hover:border-white/35"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-fg-primary">
                          {family.name}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[10px] text-fg-muted">
                          <span className="tabular-nums-mono">
                            {editionCount} {editionCount === 1 ? 'edition' : 'editions'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="flex items-center gap-1" aria-hidden="true">
                            {family.variants.map((variant) => (
                              <span
                                key={variant.sku}
                                className="h-2.5 w-2.5 rounded-full border border-white/25"
                                style={{ backgroundColor: variant.swatchHex }}
                              />
                            ))}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {leadVariant && (
                          <span className="tabular-nums-mono text-xs text-fg-secondary">
                            {formatUsd(leadVariant.priceCents)}
                          </span>
                        )}
                        <ChevronRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 flex items-center justify-between gap-2 px-1 pt-2 text-[11px] text-fg-secondary">
        <span className="inline-flex items-center gap-2">
          <BrandIcon size={18} decorative rounded="sm" />
          <span>© 2026 {brand.name}</span>
        </span>
        <div className="flex items-center gap-1">
          <Link
            to="/admin"
            onClick={closeOverlays}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-pill px-2.5 text-[11px] font-medium text-fg-primary transition-colors hover:bg-white/10"
          >
            <SlidersHorizontal className="h-3 w-3 text-brass" aria-hidden="true" />
            <span>Admin</span>
          </Link>
          <button
            type="button"
            onClick={openDemoNotice}
            className="inline-flex min-h-8 items-center gap-1 rounded-pill px-2 text-[11px] text-fg-secondary underline-offset-4 transition-colors hover:text-fg-primary hover:underline"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Demo notice</span>
          </button>
        </div>
      </div>
    </div>
  );
}
