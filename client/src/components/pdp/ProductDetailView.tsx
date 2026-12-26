import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link, useSearchParams } from 'react-router';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import {
  getAdjacentVariantInFamily,
  getCategoryById,
  resolveFamilyVariant,
} from '../../data/selectors.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { SwatchDots } from '../ui/SwatchDots.tsx';
import { PdpActionBar } from './PdpActionBar.tsx';
import { PdpDetailsPanel } from './PdpDetailsPanel.tsx';
import { PdpGalleryStage, type ImageAngle } from './PdpGalleryStage.tsx';
import { PdpHeaderPills, type PdpPanelMode } from './PdpHeaderPills.tsx';
import { PdpOverviewPanel } from './PdpOverviewPanel.tsx';

interface ProductDetailViewProps {
  slug: string | undefined;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const { addItem, setShellTheme, resetShellTheme, openCart, openDemoNotice } = useCartAndUi();
  const { products, bestSellerSkus } = useCms();

  const requestedVariantId = searchParams.get('variant');
  const resolved = slug ? resolveFamilyVariant(slug, requestedVariantId, products) : undefined;

  const [panelMode, setPanelMode] = useState<PdpPanelMode>('overview');
  const [angle, setAngle] = useState<ImageAngle>('front');
  const [quantity, setQuantity] = useState<number>(1);

  const activeTheme = resolved?.variant.theme;

  useEffect(() => {
    if (activeTheme) {
      setShellTheme({
        polarity: activeTheme.polarity,
        bgCenter: activeTheme.bgCenter,
        bgEdge: activeTheme.bgEdge,
        frameMode: 'document',
      });
    } else {
      setShellTheme({
        polarity: 'dark',
        frameMode: 'document',
      });
    }
  }, [activeTheme, setShellTheme]);

  useEffect(() => {
    return () => resetShellTheme();
  }, [resetShellTheme]);

  useEffect(() => {
    setAngle('front');
    setQuantity(1);
  }, [resolved?.variant.sku]);

  if (!resolved) {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center gap-5 px-[var(--pd-gutter)] pt-24 pb-12">
        <p className="tabular-nums-mono text-xs tracking-[0.2em] text-fg-muted uppercase">
          Collection Lookup
        </p>
        <h1 className="font-display text-3xl font-bold text-fg-primary uppercase sm:text-4xl">
          Product Family Not Found
        </h1>
        <p className="text-sm text-fg-secondary">
          No PESKY DUST object family matched <code>{slug ?? 'unknown'}</code>.
        </p>
        <Link
          to="/shop"
          className="inline-flex min-h-11 items-center rounded-pill bg-brass px-6 text-xs font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
        >
          Return to Collection
        </Link>
      </main>
    );
  }

  const { family, variant } = resolved;
  const categoryDef = getCategoryById(family.category);
  const hasBackAngle = Boolean(variant.images.back) && isDisplayableImagePath(variant.images.back);
  const isBestSeller = bestSellerSkus.includes(variant.sku);

  function selectVariant(variantId: string) {
    setSearchParams({ variant: variantId }, { replace: true });
  }

  function stepVariant(direction: 1 | -1) {
    const next = getAdjacentVariantInFamily(family, variant.id, direction);
    selectVariant(next.id);
  }

  return (
    <main
      aria-label={`${family.name}, ${variant.editionLabel} Edition`}
      className="pd-admin-scroll flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-[var(--pd-gutter)] pt-20 pb-3 xl:pt-7 xl:pb-5 [@media(max-height:520px)]:pt-16 [@media(max-height:520px)]:pb-2"
    >
      {/* Top control bar aligns inline with the floating center navbar only at xl+ (1280px+) to guarantee zero overlap at 1024px */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 xl:pointer-events-none xl:[&_a]:pointer-events-auto xl:[&_button]:pointer-events-auto">
        <PdpHeaderPills activeMode={panelMode} onSelectMode={setPanelMode} />
        <SwatchDots
          variants={family.variants}
          activeVariantId={variant.id}
          onSelectVariant={selectVariant}
        />
      </div>

      {/* Desktop 2-column editorial split / Tablet & Mobile vertical stack */}
      <div className="my-auto grid grid-cols-1 items-center gap-3 py-2 lg:grid-cols-[48%_52%] lg:gap-8 lg:py-2">
        <div className="order-1">
          <AnimatePresence mode="wait" initial={false}>
            {panelMode === 'overview' ? (
              <motion.div
                key={`overview-${variant.sku}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.08 }
                    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <PdpOverviewPanel
                  family={family}
                  variant={variant}
                  categoryLabel={isBestSeller ? `${categoryDef.label} · Best Seller` : categoryDef.label}
                  hasBackAngle={hasBackAngle}
                  angle={angle}
                  onSelectAngle={setAngle}
                />
              </motion.div>
            ) : (
              <motion.div
                key={`details-${variant.sku}`}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.08 }
                    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <PdpDetailsPanel family={family} variant={variant} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="order-2">
          <PdpGalleryStage family={family} variant={variant} angle={angle} />
        </div>
      </div>

      {/* Bottom pricing & demo cart action bar */}
      <PdpActionBar
        variant={variant}
        quantity={quantity}
        hasMultipleVariants={family.variants.length > 1}
        onChangeQuantity={setQuantity}
        onAddToBag={() => {
          resolvedAddToBag(variant.sku, quantity);
        }}
        onPrevVariant={() => stepVariant(-1)}
        onNextVariant={() => stepVariant(1)}
        onOpenDemoNotice={openDemoNotice}
      />
    </main>
  );

  function resolvedAddToBag(sku: string, qty: number) {
    addItem(sku, qty);
    openCart();
  }
}

function useCartAndUi() {
  const { addItem } = useCart();
  const { setShellTheme, resetShellTheme, openCart, openDemoNotice } = useUi();
  return { addItem, setShellTheme, resetShellTheme, openCart, openDemoNotice };
}
