import { motion, useReducedMotion } from 'motion/react';
import { Play } from 'lucide-react';
import type { FilmEssay } from '../../data/films.ts';

interface VhsShelfProps {
  essays: readonly FilmEssay[];
  onPlayEssay: (index: number) => void;
}

const ARCHIVE_RESERVE_LABELS = ['BLANK', 'BLANK', 'BLANK', 'BLANK', 'BLANK'];

/**
 * Tactile dark walnut shelf of vertical VHS cassettes inspired by classic analog archives.
 * Original PESKY DUST cassette shells with color-banded paper spines.
 */
export function VhsShelf({ essays, onPlayEssay }: VhsShelfProps) {
  const prefersReducedMotion = useReducedMotion();

  // Frame the live playable essays symmetrically between subtle blank reserve tapes
  const leftReserve = ARCHIVE_RESERVE_LABELS.slice(0, 4);
  const rightReserve = ARCHIVE_RESERVE_LABELS.slice(0, 4);

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <div className="relative w-full max-w-[1160px] overflow-hidden pt-4">
        <div
          role="list"
          aria-label="VHS Cassette Archive"
          className="flex items-end justify-center gap-1.5 px-2 sm:gap-2.5 md:gap-3"
        >
          {/* Left reserve blank cassettes (hidden gradually on narrower viewports) */}
          {leftReserve.map((_, idx) => (
            <div
              key={`l-${idx}`}
              aria-hidden="true"
              className={`h-[min(300px,44dvh)] w-11 shrink-0 rounded-t-md border border-white/[0.06] bg-gradient-to-b from-[#2b2824] via-[#1c1a17] to-[#12110f] p-1.5 opacity-75 shadow-[inset_-2px_0_4px_rgba(0,0,0,0.6),0_12px_24px_rgba(0,0,0,0.45)] sm:h-[min(350px,48dvh)] sm:w-14 md:h-[min(380px,50dvh)] ${
                idx < 2 ? 'hidden lg:flex' : idx === 2 ? 'hidden sm:flex' : 'hidden md:flex'
              } flex-col`}
            >
              <div className="flex flex-1 flex-col items-center justify-between rounded-[3px] bg-[#dcd6cb]/85 py-2.5 text-[#34302b]/65">
                <span className="h-2.5 w-full bg-gradient-to-r from-[#d59c5b]/60 via-[#c97e68]/60 to-[#6e8a9c]/60" />
                <span className="tabular-nums-mono [writing-mode:vertical-rl] rotate-180 text-[10px] tracking-[0.26em] uppercase">
                  Archive
                </span>
                <span className="tabular-nums-mono text-[8px] tracking-widest uppercase">
                  T-180
                </span>
              </div>
            </div>
          ))}

          {/* Playable live PESKY DUST feature cassettes */}
          {essays.map((essay, idx) => (
            <motion.div
              key={essay.id}
              role="listitem"
              whileHover={prefersReducedMotion ? { y: 0, scale: 1 } : { y: -18, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="shrink-0"
            >
              <button
                type="button"
                onClick={() => onPlayEssay(idx)}
                aria-label={`Play tape ${essay.code}: ${essay.title}`}
                className="group relative flex h-[min(320px,47dvh)] w-20 cursor-pointer flex-col rounded-t-md border border-white/25 bg-gradient-to-b from-[#342f2a] via-[#1f1c19] to-[#12110f] p-1.5 shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-colors hover:border-[#E7D4B6] focus-visible:outline-2 sm:h-[min(370px,51dvh)] sm:w-20 md:h-[min(410px,54dvh)] md:w-22"
              >
                <div className="flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[3px] bg-[#F2ECE0] py-3 text-[#181614] shadow-inner">
                  {/* Accent color-stripe header */}
                  <div className="w-full space-y-1">
                    <span
                      className="block h-3 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${essay.accentHex} 0%, ${essay.accentHex}BB 65%, #1A1816 100%)`,
                      }}
                    />
                    <span className="tabular-nums-mono block text-center text-[8px] font-semibold tracking-[0.14em] text-[#554F47] uppercase">
                      {essay.code}
                    </span>
                  </div>

                  {/* Vertical handwritten/editorial spine label */}
                  <div className="my-2 flex flex-1 flex-col items-center justify-center px-1">
                    <span className="font-serif text-base leading-none font-semibold tracking-tight text-[#1D2B4C] italic [writing-mode:vertical-rl] rotate-180 sm:text-lg md:text-xl">
                      {essay.title}
                    </span>
                  </div>

                  {/* Duration & tiny play badge */}
                  <div className="flex w-full flex-col items-center gap-1.5">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#181614] text-[#F2ECE0] transition-transform group-hover:scale-110">
                      <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums-mono text-[8px] tracking-[0.16em] text-[#554F47]">
                      {essay.durationLabel}
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}

          {/* Right reserve blank cassettes */}
          {rightReserve.map((_, idx) => (
            <div
              key={`r-${idx}`}
              aria-hidden="true"
              className={`h-[min(300px,44dvh)] w-11 shrink-0 rounded-t-md border border-white/[0.06] bg-gradient-to-b from-[#2b2824] via-[#1c1a17] to-[#12110f] p-1.5 opacity-75 shadow-[inset_2px_0_4px_rgba(0,0,0,0.6),0_12px_24px_rgba(0,0,0,0.45)] sm:h-[min(350px,48dvh)] sm:w-14 md:h-[min(380px,50dvh)] ${
                idx >= 2 ? 'hidden lg:flex' : idx === 1 ? 'hidden md:flex' : 'hidden sm:flex'
              } flex-col`}
            >
              <div className="flex flex-1 flex-col items-center justify-between rounded-[3px] bg-[#dcd6cb]/85 py-2.5 text-[#34302b]/65">
                <span className="h-2.5 w-full bg-gradient-to-r from-[#6e8a9c]/60 via-[#c97e68]/60 to-[#d59c5b]/60" />
                <span className="tabular-nums-mono [writing-mode:vertical-rl] rotate-180 text-[10px] tracking-[0.26em] uppercase">
                  Archive
                </span>
                <span className="tabular-nums-mono text-[8px] tracking-widest uppercase">
                  T-180
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Molded walnut shelf rail */}
        <div
          aria-hidden="true"
          className="mx-auto h-4 w-full rounded-sm border-t border-[#755B47]/50 bg-gradient-to-b from-[#49382B] via-[#31251C] to-[#1B140F] shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
        />
      </div>

      <p className="mt-3.5 max-w-[54ch] text-center text-xs leading-relaxed text-[#E7DFD2]/70 sm:mt-4 sm:text-sm">
        Short visual essays from the PESKY DUST studio archive, stored on a shelf of analog
        cassettes. Pick a labeled tape to play.
      </p>
    </div>
  );
}
