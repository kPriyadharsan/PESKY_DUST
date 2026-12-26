import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import type { ShowcaseEntry } from '../../data/types.ts';
import { formatUsd } from '../../lib/format.ts';
import { ProductVisual } from '../ui/ProductVisual.tsx';

interface PerspectiveTrackProps {
  entries: readonly ShowcaseEntry[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onStep: (delta: 1 | -1) => void;
}

/**
 * Computes a unique signed circular offset in [-floor(total/2), total - 1 - floor(total/2)]
 * so every SKU appears at most once on the perspective stage regardless of category size (3, 4, 5, or 12).
 */
export function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) {
    return 0;
  }
  const half = Math.floor(total / 2);
  let diff = (index - activeIndex) % total;
  if (diff < 0) {
    diff += total;
  }
  if (diff > total - 1 - half) {
    diff -= total;
  }
  return diff;
}

export function PerspectiveTrack({
  entries,
  activeIndex,
  onSelectIndex,
  onStep,
}: PerspectiveTrackProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      time: performance.now(),
    };
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) {
      return;
    }

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const elapsedSeconds = Math.max(0.05, (performance.now() - start.time) / 1000);
    const velocityX = dx / elapsedSeconds;

    // Only treat primarily horizontal swipes as carousel gestures so vertical touch scroll stays untouched.
    if (Math.abs(dx) > Math.abs(dy) * 1.25 && (Math.abs(dx) > 48 || Math.abs(velocityX) > 360)) {
      onStep(dx < 0 ? 1 : -1);
    }
  }

  const total = entries.length;

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      style={{ touchAction: 'pan-y' }}
      className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden py-2 select-none md:py-3"
    >
      <div className="relative flex h-full max-h-[430px] w-full max-w-[1320px] items-center justify-center">
        {entries.map((entry, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const absOffset = Math.abs(offset);
          const isVisible = absOffset <= 2;
          const isActive = offset === 0;

          const scale =
            absOffset === 0 ? 1 : absOffset === 1 ? 0.64 : absOffset === 2 ? 0.44 : 0.32;
          const translatePercent =
            offset === 0
              ? 0
              : offset === 1
                ? 96
                : offset === -1
                  ? -96
                  : offset === 2
                    ? 168
                    : offset === -2
                      ? -168
                      : offset * 190;

          const zIndex = 30 - absOffset * 8;
          const targetUrl = `/shop/${entry.family.slug}?variant=${entry.variant.id}`;
          const accessibleLabel = `${entry.family.name}, ${entry.variant.editionLabel}, ${formatUsd(
            entry.variant.priceCents,
          )}`;

          const visibilityResponsiveClass =
            absOffset === 0
              ? 'block'
              : absOffset === 1
                ? 'hidden md:block'
                : absOffset === 2
                  ? 'hidden lg:block'
                  : 'hidden';

          return (
            <motion.div
              key={entry.variant.sku}
              initial={false}
              animate={{
                x: `${translatePercent}%`,
                scale,
                opacity: isActive ? 1 : absOffset === 1 ? 0.86 : isVisible ? 0.56 : 0,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.08 }
                  : { type: 'spring', stiffness: 440, damping: 36, mass: 0.62 }
              }
              style={{ zIndex }}
              aria-hidden={!isActive}
              className={`absolute w-[min(250px,36dvh)] will-change-transform sm:w-[min(295px,40dvh)] md:w-[min(340px,44dvh)] lg:w-[min(380px,46dvh)] ${visibilityResponsiveClass} ${
                isVisible ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {isActive ? (
                <Link
                  to={targetUrl}
                  aria-label={`Inspect ${accessibleLabel}`}
                  className="group relative block rounded-3xl focus-visible:outline-2"
                >
                  <ProductVisual
                    src={entry.variant.images.front}
                    alt={entry.variant.images.frontAlt}
                    swatchHex={entry.variant.swatchHex}
                    overline={entry.family.overline}
                    sku={entry.variant.sku}
                    size="stage"
                    loading="eager"
                    className="mx-auto w-full drop-shadow-[0_26px_38px_rgba(0,0,0,0.34)] transition-transform duration-300 ease-[var(--pd-ease-editorial)] group-hover:scale-[1.025]"
                  />
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => onSelectIndex(index)}
                  aria-label={`Focus ${accessibleLabel}`}
                  className="group block w-full cursor-pointer rounded-3xl text-left transition-opacity hover:opacity-100"
                >
                  <ProductVisual
                    src={entry.variant.images.front}
                    alt={entry.variant.images.frontAlt}
                    swatchHex={entry.variant.swatchHex}
                    overline={entry.family.overline}
                    sku={entry.variant.sku}
                    size="card"
                    loading={absOffset <= 1 ? 'eager' : 'lazy'}
                    className="mx-auto w-full drop-shadow-[0_18px_26px_rgba(0,0,0,0.28)]"
                  />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
