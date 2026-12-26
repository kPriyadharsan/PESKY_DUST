import { motion, useReducedMotion } from 'motion/react';
import { Play } from 'lucide-react';
import type { FilmEssay } from '../../data/films.ts';

interface VhsShelfProps {
  essays: readonly FilmEssay[];
  onPlayEssay: (index: number) => void;
}

const LEFT_BLANKS = 9;
const RIGHT_BLANKS = 9;

function RainbowBand() {
  return (
    <span
      aria-hidden="true"
      className="block h-3 w-full shrink-0"
      style={{
        background:
          'linear-gradient(90deg, #91D2C5 0%, #91D2C5 20%, #BBDDA5 20%, #BBDDA5 40%, #F3DA9C 40%, #F3DA9C 60%, #F0B69C 60%, #F0B69C 80%, #DF9CB5 80%, #DF9CB5 100%)',
      }}
    />
  );
}

/**
 * Full-bleed edge-to-edge VHS cassette archive shelf inspired by classic tactile video archives.
 * Original PESKY DUST cassette shells with pastel color-banded paper spines and vertical italic ink.
 */
export function VhsShelf({ essays, onPlayEssay }: VhsShelfProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden">
      {/* Edge-to-edge cassette stack bleeding past left & right bezel edges */}
      <div
        role="list"
        aria-label="VHS Cassette Archive"
        className="flex w-[calc(100%+4rem)] items-end justify-center gap-1 sm:gap-1.5"
      >
        {/* Left reserve blank cassettes */}
        {Array.from({ length: LEFT_BLANKS }).map((_, idx) => (
          <div
            key={`l-${idx}`}
            aria-hidden="true"
            className={`h-[min(520px,62dvh)] w-[clamp(58px,6.2vw,84px)] shrink-0 flex-col rounded-t-[6px] border border-white/[0.06] bg-gradient-to-r from-[#2E2E30] via-[#1C1C1E] to-[#111113] p-1.5 opacity-60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.08),0_18px_36px_rgba(0,0,0,0.65)] [@media(max-height:520px)]:h-[calc(100dvh-10.5rem)] [@media(max-height:520px)]:p-1 ${
              idx < 2
                ? 'hidden 2xl:flex'
                : idx < 5
                  ? 'hidden xl:flex'
                  : idx < 7
                    ? 'hidden lg:flex'
                    : idx === 7
                      ? 'hidden sm:flex'
                      : 'flex'
            }`}
          >
            <div className="flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[2px] bg-[#ECEAE4] py-2 text-[#444] [@media(max-height:520px)]:py-1">
              <div className="w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                <span className="tabular-nums-mono block text-center text-[8px] font-semibold tracking-[0.14em] text-[#555]/75 [@media(max-height:520px)]:hidden">
                  T-180
                </span>
                <RainbowBand />
              </div>

              <span className="font-serif text-lg font-bold tracking-[0.12em] text-[#283B6F]/70 uppercase italic [writing-mode:vertical-rl] rotate-180 sm:text-xl [@media(max-height:520px)]:text-sm">
                BLANK
              </span>

              <div className="w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                <span className="block text-center text-[6px] leading-tight tracking-[0.14em] text-[#666]/70 uppercase [@media(max-height:520px)]:hidden">
                  Archive
                  <br />
                  Cassette
                </span>
                <RainbowBand />
              </div>
            </div>
            <div className="mt-1.5 flex h-9 items-center justify-between rounded-b-[2px] border-t border-white/10 bg-[#18181A] px-1">
              <span className="h-5 w-1.5 rounded-full bg-black/50" />
              <span className="h-5 w-1.5 rounded-full bg-black/50" />
            </div>
          </div>
        ))}

        {/* Playable live PESKY DUST feature cassettes dead center */}
        {essays.map((essay, idx) => (
          <motion.div
            key={essay.id}
            role="listitem"
            whileHover={prefersReducedMotion ? { y: 0, scale: 1 } : { y: -26, scale: 1.018 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="z-10 shrink-0"
          >
            <button
              type="button"
              onClick={() => onPlayEssay(idx)}
              aria-label={`Play tape ${essay.code}: ${essay.title}`}
              className="group relative flex h-[min(540px,64dvh)] w-[clamp(74px,7.2vw,94px)] cursor-pointer flex-col rounded-t-[6px] border border-white/25 bg-gradient-to-r from-[#3D3C3A] via-[#202022] to-[#121214] p-1.5 shadow-[0_24px_48px_rgba(0,0,0,0.85)] transition-colors hover:border-[#F2DEC0] focus-visible:outline-2 [@media(max-height:520px)]:h-[calc(100dvh-10rem)] [@media(max-height:520px)]:p-1"
            >
              <div className="relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[2px] bg-[#F7F4EE] py-2 text-[#182850] shadow-inner [@media(max-height:520px)]:py-1">
                {/* Subtle horizontal ruled writing lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-12 left-1/2 w-px -translate-x-1/2 border-l border-dotted border-black/15"
                />

                <div className="relative z-10 w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                  <span className="tabular-nums-mono block text-center text-[8px] font-bold tracking-[0.14em] text-[#4C4842] uppercase [@media(max-height:520px)]:hidden">
                    {essay.code}
                  </span>
                  <RainbowBand />
                </div>

                {/* Vertical handwritten-style navy ink title */}
                <div className="relative z-10 my-2 flex flex-1 items-center justify-center px-1 [@media(max-height:520px)]:my-1">
                  <span className="font-serif text-lg leading-none font-bold tracking-[-0.01em] text-[#1D3068] italic [writing-mode:vertical-rl] rotate-180 sm:text-[1.35rem] [@media(max-height:520px)]:text-sm">
                    {essay.title}
                  </span>
                </div>

                <div className="relative z-10 w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1D3068] text-white shadow-sm transition-transform group-hover:scale-110 [@media(max-height:520px)]:h-5 [@media(max-height:520px)]:w-5">
                      <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums-mono text-[7px] font-semibold tracking-[0.16em] text-[#555] [@media(max-height:520px)]:hidden">
                      {essay.durationLabel}
                    </span>
                  </div>
                  <RainbowBand />
                </div>
              </div>

              <div className="mt-1.5 flex h-9 items-center justify-between rounded-b-[2px] border-t border-white/15 bg-[#1B1B1D] px-1.5 [@media(max-height:520px)]:mt-1 [@media(max-height:520px)]:h-5">
                <span className="h-5 w-2 rounded-full bg-black/60" />
                <span className="h-5 w-2 rounded-full bg-black/60" />
              </div>
            </button>
          </motion.div>
        ))}

        {/* Right reserve blank cassettes */}
        {Array.from({ length: RIGHT_BLANKS }).map((_, idx) => (
          <div
            key={`r-${idx}`}
            aria-hidden="true"
            className={`h-[min(520px,62dvh)] w-[clamp(58px,6.2vw,84px)] shrink-0 flex-col rounded-t-[6px] border border-white/[0.06] bg-gradient-to-r from-[#2E2E30] via-[#1C1C1E] to-[#111113] p-1.5 opacity-60 shadow-[inset_0_2px_4px_rgba(255,255,255,0.08),0_18px_36px_rgba(0,0,0,0.65)] [@media(max-height:520px)]:h-[calc(100dvh-10.5rem)] [@media(max-height:520px)]:p-1 ${
              idx >= 7
                ? 'hidden 2xl:flex'
                : idx >= 4
                  ? 'hidden xl:flex'
                  : idx >= 2
                    ? 'hidden lg:flex'
                    : idx === 1
                      ? 'hidden sm:flex'
                      : 'flex'
            }`}
          >
            <div className="flex flex-1 flex-col items-center justify-between overflow-hidden rounded-[2px] bg-[#ECEAE4] py-2 text-[#444] [@media(max-height:520px)]:py-1">
              <div className="w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                <span className="tabular-nums-mono block text-center text-[8px] font-semibold tracking-[0.14em] text-[#555]/75 [@media(max-height:520px)]:hidden">
                  T-180
                </span>
                <RainbowBand />
              </div>

              <span className="font-serif text-lg font-bold tracking-[0.12em] text-[#283B6F]/70 uppercase italic [writing-mode:vertical-rl] rotate-180 sm:text-xl [@media(max-height:520px)]:text-sm">
                BLANK
              </span>

              <div className="w-full space-y-1 [@media(max-height:520px)]:space-y-0">
                <span className="block text-center text-[6px] leading-tight tracking-[0.14em] text-[#666]/70 uppercase [@media(max-height:520px)]:hidden">
                  Archive
                  <br />
                  Cassette
                </span>
                <RainbowBand />
              </div>
            </div>
            <div className="mt-1.5 flex h-9 items-center justify-between rounded-b-[2px] border-t border-white/10 bg-[#18181A] px-1">
              <span className="h-5 w-1.5 rounded-full bg-black/50" />
              <span className="h-5 w-1.5 rounded-full bg-black/50" />
            </div>
          </div>
        ))}
      </div>

      {/* Dark walnut shelf ledge */}
      <div
        aria-hidden="true"
        className="relative z-20 h-4 w-full border-t border-[#8D6E52]/45 bg-gradient-to-b from-[#493729] via-[#2B2017] to-[#110C08] shadow-[0_18px_40px_rgba(0,0,0,0.9)]"
      />

      {/* Side depth vignette fading outer blank cassettes into darkness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0E0C0A] to-transparent sm:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0E0C0A] to-transparent sm:w-40"
      />
    </div>
  );
}
