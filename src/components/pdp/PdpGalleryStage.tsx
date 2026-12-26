import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProductFamily, ProductVariant } from '../../data/types.ts';
import { ProductVisual } from '../ui/ProductVisual.tsx';

export type ImageAngle = 'front' | 'back';

interface PdpGalleryStageProps {
  family: ProductFamily;
  variant: ProductVariant;
  angle: ImageAngle;
}

export function PdpGalleryStage({ family, variant, angle }: PdpGalleryStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const useBack = angle === 'back' && Boolean(variant.images.back);
  const activeSrc = useBack ? variant.images.back : variant.images.front;
  const activeAlt =
    useBack && variant.images.backAlt ? variant.images.backAlt : variant.images.frontAlt;

  return (
    <div className="relative flex items-center justify-center py-2 md:py-4">
      {/* Subtle studio radial key spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full opacity-50 blur-3xl sm:h-88 sm:w-88"
        style={{
          background:
            variant.theme.polarity === 'dark'
              ? 'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.75) 0%, transparent 70%)',
        }}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${variant.sku}-${angle}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.975 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
          transition={
            prefersReducedMotion ? { duration: 0.1 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative z-10 w-full max-w-[min(220px,28dvh)] sm:max-w-[min(320px,40dvh)] lg:max-w-[min(390px,45dvh)]"
        >
          <ProductVisual
            src={activeSrc}
            alt={activeAlt}
            swatchHex={variant.swatchHex}
            overline={family.overline}
            sku={variant.sku}
            size="stage"
            loading="eager"
            className="mx-auto w-full drop-shadow-[0_28px_40px_rgba(0,0,0,0.32)]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
