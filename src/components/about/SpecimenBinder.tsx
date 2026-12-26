import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { padTwoDigits } from '../../lib/format.ts';
import { useUi } from '../../state/uiStore.tsx';
import { SpecimenPlate } from './SpecimenPlate.tsx';

interface SpecimenBinderProps {
  plates: readonly SpecimenPlateData[];
}

function SprocketRail() {
  return (
    <div aria-hidden="true" className="flex items-center justify-between gap-2 px-1 py-1 opacity-45">
      {Array.from({ length: 16 }).map((_, i) => (
        <span key={i} className="h-1.5 w-2.5 rounded-[1.5px] bg-[#D9C7AE]/50 sm:h-2 sm:w-3.5" />
      ))}
    </div>
  );
}

export function SpecimenBinder({ plates }: SpecimenBinderProps) {
  const prefersReducedMotion = useReducedMotion();
  const { activeOverlay } = useUi();
  const [activeIndex, setActiveIndex] = useState(0);
  const [readerOpen, setReaderOpen] = useState(false);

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
      } else if (event.key === 'Escape' && readerOpen) {
        setReaderOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeOverlay, readerOpen, stepPlate]);

  const activePlate = plates[activeIndex % plates.length] ?? plates[0];
  if (!activePlate) {
    return null;
  }

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-16 pb-3 sm:gap-3 md:pt-[4.75rem] md:pb-5">
      <header className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-0.5">
          <p className="tabular-nums-mono hidden text-[10px] tracking-[0.22em] text-[#E6B8A2]/75 uppercase sm:block">
            About Us · 35mm Contact Sheet
          </p>
          <h1 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.025em] text-[#F5EFE6] sm:text-4xl lg:text-[2.5rem]">
            Quiet Objects, Documented.
          </h1>
        </div>

        <nav
          aria-label="Material Archive plate chapters"
          className="flex shrink-0 flex-wrap items-center gap-1.5 sm:gap-2 lg:flex-nowrap"
        >
          {readerOpen && (
            <button
              type="button"
              onClick={() => setReaderOpen(false)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-[#E06D53]/50 bg-[#E06D53]/15 px-3 text-[10px] font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#E06D53]/30"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>Strip</span>
            </button>
          )}
          <span className="tabular-nums-mono mr-1 text-xs font-medium tracking-[0.2em] text-[#E06D53]">
            {padTwoDigits(activeIndex + 1)} / {padTwoDigits(plates.length)}
          </span>
          {plates.map((plate, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={plate.id}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => {
                  setActiveIndex(index);
                  setReaderOpen(true);
                }}
                className={`tabular-nums-mono inline-flex min-h-9 items-center rounded-pill border px-3 text-[10px] tracking-[0.14em] uppercase transition-colors sm:min-h-10 sm:text-[11px] ${
                  isCurrent
                    ? 'border-transparent bg-[#F5EFE6] font-semibold text-[#1A130F]'
                    : 'border-white/20 bg-white/[0.06] text-[#F5EFE6]/75 hover:border-[#E06D53] hover:text-[#F5EFE6]'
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
          {!readerOpen ? (
            <motion.div
              key="contact-sheet"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
              className="overflow-hidden rounded-2xl border border-[#D9C7AE]/15 bg-[#1B140F]/90 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              <SprocketRail />

              <div className="grid grid-cols-2 gap-2.5 bg-[#16100C] p-2.5 sm:gap-3.5 sm:p-4 lg:grid-cols-4">
                {plates.map((plate, idx) => {
                  const isActive = idx === activeIndex;
                  const canShow = isDisplayableImagePath(plate.image);
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setReaderOpen(true);
                      }}
                      className="group relative flex flex-col text-left focus-visible:outline-2"
                    >
                      <span className="tabular-nums-mono mb-1 flex items-center justify-between gap-2 whitespace-nowrap text-[9px] tracking-[0.18em] text-[#D9C7AE]/60 uppercase">
                        <span>
                          {padTwoDigits(idx + 1)}
                          <span className="hidden sm:inline"> · {plate.code}</span>
                        </span>
                        <span>PESKY 400</span>
                      </span>

                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border-2 bg-[#0F0C09] transition-all duration-200 ${
                          isActive
                            ? 'border-[#E06D53] shadow-[0_0_24px_rgba(224,109,83,0.3)]'
                            : 'border-white/10 group-hover:border-[#E06D53]/70'
                        }`}
                      >
                        {canShow && (
                          <img
                            src={plate.image}
                            alt={plate.imageAlt}
                            width={640}
                            height={400}
                            className={`h-full w-full object-contain transition-all duration-300 ${
                              isActive
                                ? 'opacity-100 scale-[1.03]'
                                : 'opacity-65 grayscale-[35%] group-hover:opacity-100 group-hover:grayscale-0'
                            }`}
                          />
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-2 sm:p-2.5">
                          <p className="font-display text-xs font-bold text-[#F5EFE6] sm:text-sm">
                            {plate.chapter}
                          </p>
                          <p className="line-clamp-1 font-serif text-[11px] text-[#E8DDD0]/85 italic">
                            {plate.title}
                          </p>
                        </div>

                        {/* Hand-drawn analog highlight corner bracket on active frame */}
                        {isActive && (
                          <motion.svg
                            viewBox="0 0 100 62"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full"
                          >
                            <motion.path
                              d="M 2 14 L 2 3 L 97 2 L 98 59 L 6 60"
                              fill="none"
                              stroke="#E06D53"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </motion.svg>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <SprocketRail />
            </motion.div>
          ) : (
            <motion.div
              key={`plate-reader-${activePlate.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <SpecimenPlate plate={activePlate} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 sm:pt-3.5">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => stepPlate(-1)}
            aria-label="Previous plate"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-[#F5EFE6] transition-colors hover:border-[#E06D53] sm:min-h-10 sm:min-w-10"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepPlate(1)}
            aria-label="Next plate"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-[#F5EFE6] transition-colors hover:border-[#E06D53] sm:min-h-10 sm:min-w-10"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="tabular-nums-mono ml-2 hidden text-[10px] tracking-[0.18em] text-[#D9C7AE]/60 uppercase sm:inline">
            {readerOpen ? 'Press Esc or Strip to view full roll' : 'Click any film frame to open story'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/shop"
            className="inline-flex min-h-9 items-center rounded-pill border border-white/20 bg-white/[0.06] px-3.5 text-[10px] font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:border-white/45 sm:min-h-10 sm:px-4 sm:text-[11px]"
          >
            Collection
          </Link>
          <Link
            to="/lab"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-[#E06D53] px-3.5 text-[10px] font-semibold tracking-[0.14em] text-[#1A110C] uppercase transition-colors hover:bg-[#EE826A] sm:min-h-10 sm:px-5 sm:text-[11px]"
          >
            <span>Bestsellers</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
