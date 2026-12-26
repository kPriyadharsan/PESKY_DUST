import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { padTwoDigits } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { BrandLogo } from '../brand/BrandLogo.tsx';
import { SpecimenPlate } from './SpecimenPlate.tsx';

interface SpecimenBinderProps {
  plates: readonly SpecimenPlateData[];
}

function SprocketRail() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full items-center justify-between gap-2 px-1 py-1 opacity-55"
    >
      {Array.from({ length: 28 }).map((_, i) => (
        <span
          key={i}
          className="h-2 w-3 shrink-0 rounded-[1.5px] bg-[#6E5947]/55 shadow-inner sm:h-2.5 sm:w-4"
        />
      ))}
    </div>
  );
}

/**
 * Full-bleed multi-row dark-sepia 35mm perforated contact sheet inspired by analog darkroom proof sheets.
 * Surrounding muted frames use real PESKY DUST archive plates; center row hosts the 4 clickable live chapters.
 */
export function SpecimenBinder({ plates }: SpecimenBinderProps) {
  const prefersReducedMotion = useReducedMotion();
  const { brand } = useCms();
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

  // Fill surrounding darkroom proof rows deterministically using our real plates
  const plateAt = (offset: number) => plates[((offset % plates.length) + plates.length) % plates.length]!;

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <h1 className="sr-only">Quiet Objects, Documented.</h1>

      <AnimatePresence mode="wait" initial={false}>
        {!readerOpen ? (
          <motion.div
            key="contact-sheet-wall"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative flex min-h-0 flex-1 flex-col justify-center gap-1 overflow-hidden bg-[#1D150F] py-3 [@media(max-height:540px)]:justify-start [@media(max-height:540px)]:pt-16 [@media(max-height:540px)]:pb-14"
          >
            {/* Row 1 — Upper muted proof row */}
            <div className="hidden flex-col opacity-40 sm:flex [@media(max-height:540px)]:hidden" aria-hidden="true">
              <SprocketRail />
              <div className="grid grid-cols-5 gap-2.5 px-4 py-1.5">
                {[0, 1, 2, 3, 4].map((col) => {
                  const p = plateAt(col + 1);
                  return (
                    <div key={`top-${col}`} className="space-y-0.5">
                      <div className="tabular-nums-mono flex justify-between text-[8px] tracking-[0.2em] text-[#A9927C]/65">
                        <span>{padTwoDigits(48 + col)} · {padTwoDigits(48 + col)}A</span>
                        <span>PESKY 400</span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-white/10 bg-[#120D09]">
                        {isDisplayableImagePath(p.image) && (
                          <img
                            src={p.image}
                            alt=""
                            className="h-full w-full object-contain sepia-[45%] brightness-75"
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Row 2 — Center Interactive Live Story Strip */}
            <div className="relative z-10 flex flex-col bg-[#16100C]/90 py-1 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <SprocketRail />

              <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-3 pt-1.5 pb-1 sm:px-6 [@media(max-height:540px)]:hidden">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <BrandLogo
                    variant="full"
                    className="h-11 w-11 rounded-xl border border-[#a855f7]/30 sm:h-14 sm:w-14"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#F7F1E7] uppercase sm:text-sm">
                      {brand.name}
                    </p>
                    <p className="font-serif text-xs text-[#D9C7AE]/85 italic sm:text-sm">
                      {brand.tagline}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums-mono hidden text-[10px] tracking-[0.2em] text-[#D9C7AE]/70 uppercase sm:inline">
                  35mm Material Archive · {plates.length} Plates
                </span>
              </div>

              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-2.5 px-3 py-2 sm:gap-3.5 sm:px-6 lg:grid-cols-4 [@media(max-height:540px)]:grid-cols-4 [@media(max-height:540px)]:gap-2 [@media(max-height:540px)]:py-1">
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
                      <span className="tabular-nums-mono mb-1 flex items-center justify-between gap-2 whitespace-nowrap text-[9px] tracking-[0.18em] text-[#D9C7AE]/70 uppercase">
                        <span>
                          {padTwoDigits(60 + idx)}
                          <span className="hidden lg:inline"> · {plate.code}</span>
                        </span>
                        <span>PESKY 400</span>
                      </span>

                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border bg-[#0E0A07] transition-all duration-200 ${
                          isActive
                            ? 'border-[#E06D53]/80 shadow-[0_0_32px_rgba(224,109,83,0.32)]'
                            : 'border-white/15 group-hover:border-[#E06D53]/70'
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
                                : 'opacity-60 sepia-[35%] group-hover:opacity-100 group-hover:sepia-0'
                            }`}
                          />
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/55 to-transparent p-2.5 sm:p-3">
                          <p className="font-display text-sm font-bold text-[#F7F1E7] sm:text-base">
                            {isActive ? 'Our story' : plate.chapter}
                          </p>
                          <p className="line-clamp-1 text-[10px] text-[#E8DDD0]/85 sm:text-xs">
                            {plate.chapter} · {plate.title}
                          </p>
                        </div>

                        {/* Animated hand-drawn coral marker outline framing active frame */}
                        {isActive && (
                          <motion.svg
                            viewBox="0 0 100 62"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-[1px] h-[calc(100%+2px)] w-[calc(100%+2px)]"
                          >
                            <motion.path
                              d="M 2 14 L 2 3 L 97 2 L 98 59 L 6 60"
                              fill="none"
                              stroke="#E06D53"
                              strokeWidth="2.8"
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
            </div>

            {/* Row 3 — Lower muted proof row */}
            <div className="hidden flex-col opacity-40 sm:flex [@media(max-height:540px)]:hidden" aria-hidden="true">
              <div className="grid grid-cols-5 gap-2.5 px-4 py-1.5">
                {[0, 1, 2, 3, 4].map((col) => {
                  const p = plateAt(col + 2);
                  return (
                    <div key={`bot-${col}`} className="space-y-0.5">
                      <div className="tabular-nums-mono flex justify-between text-[8px] tracking-[0.2em] text-[#A9927C]/65">
                        <span>{padTwoDigits(71 + col)} · {padTwoDigits(71 + col)}A</span>
                        <span>PESKY 400</span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-white/10 bg-[#120D09]">
                        {isDisplayableImagePath(p.image) && (
                          <img
                            src={p.image}
                            alt=""
                            className="h-full w-full object-contain sepia-[45%] brightness-75"
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <SprocketRail />
            </div>

            {/* Soft darkroom outer vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 60% at 50% 50%, transparent 45%, rgba(16,11,8,0.82) 100%)',
              }}
            />

            {/* Floating minimal chapter pill bar pinned cleanly at bottom */}
            <div className="pointer-events-auto absolute inset-x-0 bottom-4 z-20 flex flex-wrap items-center justify-center gap-1.5 px-4 sm:gap-2">
              <button
                type="button"
                onClick={() => stepPlate(-1)}
                aria-label="Previous plate"
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F5EFE6] backdrop-blur-md transition-colors hover:border-[#E06D53]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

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
                    className={`tabular-nums-mono inline-flex min-h-9 items-center rounded-pill border px-3.5 text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition-colors ${
                      isCurrent
                        ? 'border-transparent bg-[#F5EFE6] font-semibold text-[#1A130F]'
                        : 'border-white/20 bg-black/55 text-[#F5EFE6]/85 hover:border-[#E06D53] hover:text-white'
                    }`}
                  >
                    {plate.chapter}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => stepPlate(1)}
                aria-label="Next plate"
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F5EFE6] backdrop-blur-md transition-colors hover:border-[#E06D53]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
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
            className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-20 pb-4 md:pt-24 md:pb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReaderOpen(false)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-[#E06D53]/50 bg-[#E06D53]/15 px-3.5 text-[10px] font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:bg-[#E06D53]/30"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Strip</span>
                </button>
                <span className="tabular-nums-mono text-xs font-medium tracking-[0.2em] text-[#E06D53]">
                  {padTwoDigits(activeIndex + 1)} / {padTwoDigits(plates.length)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {plates.map((plate, index) => (
                  <button
                    key={plate.id}
                    type="button"
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                    className={`tabular-nums-mono inline-flex min-h-9 items-center rounded-pill border px-3 text-[10px] tracking-[0.14em] uppercase transition-colors ${
                      index === activeIndex
                        ? 'border-transparent bg-[#F5EFE6] font-semibold text-[#1A130F]'
                        : 'border-white/20 bg-white/[0.05] text-[#F5EFE6]/75 hover:border-[#E06D53]'
                    }`}
                  >
                    {plate.chapter}
                  </button>
                ))}
              </div>
            </div>

            <div className="my-auto py-1">
              <SpecimenPlate plate={activePlate} />
            </div>

            <footer className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepPlate(-1)}
                  aria-label="Previous plate"
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-[#F5EFE6] transition-colors hover:border-[#E06D53]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPlate(1)}
                  aria-label="Next plate"
                  className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-[#F5EFE6] transition-colors hover:border-[#E06D53]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  to="/shop"
                  className="inline-flex min-h-9 items-center rounded-pill border border-white/20 bg-white/[0.06] px-3.5 text-[10px] font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:border-white/45"
                >
                  Collection
                </Link>
                <Link
                  to="/lab"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-pill bg-[#E06D53] px-4 text-[10px] font-semibold tracking-[0.14em] text-[#1A110C] uppercase transition-colors hover:bg-[#EE826A]"
                >
                  <span>Bestsellers</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
