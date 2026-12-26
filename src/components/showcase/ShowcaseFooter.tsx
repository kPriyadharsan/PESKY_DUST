import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import type { ShowcaseEntry } from '../../data/types.ts';
import { formatCounter, formatUsd } from '../../lib/format.ts';

interface ShowcaseFooterProps {
  activeEntry: ShowcaseEntry;
  currentOneBased: number;
  totalSkus: number;
  isBestSeller?: boolean;
  onPrev: () => void;
  onNext: () => void;
  onReplayIntro?: () => void;
}

export function ShowcaseFooter({
  activeEntry,
  currentOneBased,
  totalSkus,
  isBestSeller = false,
  onPrev,
  onNext,
  onReplayIntro,
}: ShowcaseFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const { family, variant } = activeEntry;
  const targetUrl = `/shop/${family.slug}?variant=${variant.id}`;

  return (
    <div className="relative z-20 flex flex-col gap-4 pt-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={variant.sku}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.08 }
                : { duration: 0.32, ease: [0.45, 0, 0.25, 1] }
            }
          >
            <p className="tabular-nums-mono flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.2em] text-fg-muted uppercase">
              <span className="md:hidden">
                {formatCounter(currentOneBased, totalSkus)} ·
              </span>
              <span>{family.overline}</span>
              <span aria-hidden="true">·</span>
              <span>{formatUsd(variant.priceCents)}</span>
              {isBestSeller && (
                <span className="rounded-pill border border-brass/50 bg-brass/15 px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-brass">
                  Best Seller
                </span>
              )}
            </p>

            <h2 className="mt-1 font-display text-2xl leading-[0.96] font-bold tracking-[-0.02em] text-fg-primary uppercase sm:text-3xl md:text-4xl">
              {family.name}
            </h2>

            <p className="mt-1 font-serif text-xl leading-tight text-fg-secondary italic sm:text-2xl md:text-[1.7rem]">
              {variant.editionLabel} Edition
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2.5 sm:justify-end">
        {onReplayIntro && (
          <button
            type="button"
            onClick={onReplayIntro}
            className="tabular-nums-mono hidden min-h-11 items-center rounded-pill px-3 text-[10px] tracking-[0.18em] text-fg-muted uppercase transition-colors hover:text-fg-primary xl:inline-flex"
          >
            Intro
          </button>
        )}

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous product"
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-[var(--fg-primary)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next product"
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-[var(--fg-primary)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <Link
          to={targetUrl}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-pill bg-[var(--surface-pill-active)] px-6 text-xs font-semibold tracking-[0.18em] text-[var(--fg-pill-active)] uppercase shadow-md transition-transform hover:opacity-95 active:scale-[0.98]"
        >
          <span>Discover</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
