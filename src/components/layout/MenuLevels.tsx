import {
  ArrowLeft,
  ChevronRight,
  Cpu,
  Film,
  Layers,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router';
import {
  getAllCategories,
  getAllFamilies,
  getAllShowcaseEntries,
  getCategoryById,
  getFamiliesByCategory,
} from '../../data/selectors.ts';
import { BRAND } from '../../lib/brand.ts';
import { formatUsd } from '../../lib/format.ts';
import { useUi } from '../../state/uiStore.tsx';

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

  const categories = getAllCategories();
  const totalFamilies = getAllFamilies().length;
  const totalSkus = getAllShowcaseEntries().length;
  const activeCatDef = getCategoryById(menuCategory);
  const categoryFamilies = getFamiliesByCategory(menuCategory);

  const slideVariants = {
    initial: (direction: number) => ({
      opacity: 0,
      x: direction * 14,
    }),
    animate: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction * -14,
    }),
  };

  return (
    <div className="border-t border-[var(--border-hairline)] px-3 pt-3 pb-3.5">
      <AnimatePresence mode="wait" initial={false} custom={menuDirection}>
        {menuLevel === 'main' && (
          <motion.div
            key="menu-main"
            custom={menuDirection}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <button
              type="button"
              onClick={goToMenuCollection}
              className="group flex min-h-14 w-full items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-4 py-3 text-left transition-colors hover:border-[var(--fg-primary)]"
            >
              <div>
                <div className="font-display text-sm font-semibold tracking-[0.06em] text-fg-primary uppercase">
                  Collection
                </div>
                <div className="tabular-nums-mono mt-0.5 text-[11px] text-fg-muted">
                  {totalFamilies} product families · {totalSkus} editions
                </div>
              </div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] text-fg-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-fg-primary">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/lab"
                onClick={closeOverlays}
                className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-3.5 transition-colors hover:border-[var(--fg-primary)]"
              >
                <Cpu className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                <span className="text-xs font-medium text-fg-primary">Studio Lab</span>
              </Link>

              <Link
                to="/films"
                onClick={closeOverlays}
                className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-3.5 transition-colors hover:border-[var(--fg-primary)]"
              >
                <Film className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                <span className="text-xs font-medium text-fg-primary">Motion Archive</span>
              </Link>

              <Link
                to="/about"
                onClick={closeOverlays}
                className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-3.5 transition-colors hover:border-[var(--fg-primary)]"
              >
                <Layers className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                <span className="text-xs font-medium text-fg-primary">Material Archive</span>
              </Link>

              <Link
                to="/contact"
                onClick={closeOverlays}
                className="flex min-h-[76px] flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-3.5 transition-colors hover:border-[var(--fg-primary)]"
              >
                <Mail className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                <span className="text-xs font-medium text-fg-primary">Studio Desk</span>
              </Link>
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
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <button
              type="button"
              onClick={goBackMenuLevel}
              aria-label="Back to main menu"
              className="flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] px-3.5 text-xs font-medium text-fg-secondary transition-colors hover:border-[var(--fg-primary)] hover:text-fg-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>

            <div className="pt-1">
              <div className="tabular-nums-mono px-1 text-[10px] tracking-[0.2em] text-fg-muted uppercase">
                Overview
              </div>
              <Link
                to="/shop"
                onClick={() => {
                  setActiveCategory('all');
                  closeOverlays();
                }}
                className="mt-1.5 flex min-h-12 items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-4 py-2.5 transition-colors hover:border-[var(--fg-primary)]"
              >
                <div>
                  <div className="text-sm font-semibold text-fg-primary">View All Collection</div>
                  <div className="tabular-nums-mono text-[11px] text-fg-muted">
                    {totalFamilies} families · {totalSkus} SKUs
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-1">
              <div className="tabular-nums-mono px-1 text-[10px] tracking-[0.2em] text-fg-muted uppercase">
                Categories
              </div>
              <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => goToMenuCategory(category.id)}
                    className="flex min-h-[72px] flex-col items-start justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-3 text-left transition-colors hover:border-[var(--fg-primary)]"
                  >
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
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={goBackMenuLevel}
                aria-label="Back to collection categories"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-hairline)] px-3.5 text-xs font-medium text-fg-secondary transition-colors hover:border-[var(--fg-primary)] hover:text-fg-primary"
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
                className="tabular-nums-mono inline-flex min-h-11 items-center rounded-xl border border-[var(--border-hairline)] px-3 text-[11px] tracking-[0.1em] text-fg-secondary uppercase transition-colors hover:border-[var(--fg-primary)] hover:text-fg-primary"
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

            <ul className="space-y-1.5">
              {categoryFamilies.map((family) => {
                const leadVariant = family.variants[0];
                const editionCount = family.variants.length;
                return (
                  <li key={family.slug}>
                    <Link
                      to={`/shop/${family.slug}`}
                      onClick={closeOverlays}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] px-3.5 py-2.5 transition-colors hover:border-[var(--fg-primary)]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-fg-primary">
                          {family.name}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-fg-muted">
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

      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] px-1 pt-2.5 text-[11px] text-fg-muted">
        <span>© 2026 {BRAND.name} · Demo</span>
        <button
          type="button"
          onClick={openDemoNotice}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-pill px-2 text-[11px] text-fg-secondary underline-offset-4 transition-colors hover:text-fg-primary hover:underline"
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Project notice</span>
        </button>
      </div>
    </div>
  );
}
