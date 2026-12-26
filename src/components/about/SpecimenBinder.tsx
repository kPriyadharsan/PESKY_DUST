import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { padTwoDigits } from '../../lib/format.ts';
import { useUi } from '../../state/uiStore.tsx';
import { SpecimenPlate } from './SpecimenPlate.tsx';

interface SpecimenBinderProps {
  plates: readonly SpecimenPlateData[];
}

export function SpecimenBinder({ plates }: SpecimenBinderProps) {
  const prefersReducedMotion = useReducedMotion();
  const { activeOverlay } = useUi();
  const [activeIndex, setActiveIndex] = useState(0);

  const stepPlate = useCallback(
    (delta: 1 | -1) => {
      if (plates.length <= 1) {
        return;
      }
      setActiveIndex((prev) => (prev + delta + plates.length) % plates.length);
    },
    [plates.length],
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (activeOverlay !== 'none') {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepPlate(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepPlate(-1);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeOverlay, stepPlate]);

  const activePlate = plates[activeIndex] ?? plates[0];
  if (!activePlate) {
    return null;
  }

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-16 pb-3 sm:gap-3 md:pt-[4.75rem] md:pb-5">
      <header className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-0.5">
          <p className="tabular-nums-mono hidden text-[10px] tracking-[0.22em] text-fg-muted uppercase sm:block">
            04 · Material Archive
          </p>
          <h1 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-4xl lg:text-[2.75rem]">
            Quiet Objects, Documented.
          </h1>
        </div>

        <nav
          aria-label="Material Archive plate chapters"
          className="flex shrink-0 flex-wrap items-center gap-1.5 sm:gap-2 lg:flex-nowrap"
        >
          <span className="tabular-nums-mono mr-1.5 text-xs font-medium tracking-[0.2em] text-brass">
            {padTwoDigits(activeIndex + 1)} / {padTwoDigits(plates.length)}
          </span>
          {plates.map((plate, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={plate.id}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => setActiveIndex(index)}
                className={`tabular-nums-mono inline-flex min-h-10 items-center rounded-pill border px-3.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  isCurrent
                    ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                    : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
                }`}
              >
                {plate.chapter}
              </button>
            );
          })}
        </nav>
      </header>

      <div className="my-auto py-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePlate.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <SpecimenPlate plate={activePlate} />
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2.5 sm:pt-3.5">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => stepPlate(-1)}
            aria-label="Previous plate"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-fg-primary sm:min-h-10 sm:min-w-10"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepPlate(1)}
            aria-label="Next plate"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-fg-primary sm:min-h-10 sm:min-w-10"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="tabular-nums-mono ml-2 hidden text-[10px] tracking-[0.18em] text-fg-muted uppercase sm:inline">
            Use arrows or chapter tabs
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/shop"
            className="inline-flex min-h-9 items-center rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-3.5 text-[10px] font-medium tracking-[0.14em] text-fg-primary uppercase transition-colors hover:border-fg-primary sm:min-h-10 sm:px-4 sm:text-[11px]"
          >
            Collection
          </Link>
          <Link
            to="/lab"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-brass px-3.5 text-[10px] font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover sm:min-h-10 sm:px-5 sm:text-[11px]"
          >
            <span>Studio Lab</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
