import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { SlideReelViewer } from '../components/films/SlideReelViewer.tsx';
import { VhsShelf } from '../components/films/VhsShelf.tsx';
import { useCms } from '../state/cmsStore.tsx';
import { useUi } from '../state/uiStore.tsx';

export function FilmsRoute() {
  const prefersReducedMotion = useReducedMotion();
  const { films } = useCms();
  const { setShellTheme, resetShellTheme } = useUi();
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#261E18',
      bgEdge: '#100D0B',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  useEffect(() => {
    if (playingIndex === null) {
      return;
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setPlayingIndex(null);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [playingIndex]);

  const activeEssay =
    playingIndex !== null ? (films[playingIndex % films.length] ?? films[0]) : undefined;

  function stepEssay(delta: 1 | -1) {
    setPlayingIndex((prev) => {
      if (prev === null || films.length === 0) {
        return 0;
      }
      return (prev + delta + films.length) % films.length;
    });
  }

  return (
    <main
      aria-label="Motion Archive"
      className="mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col justify-between gap-2 px-[var(--pd-gutter)] pt-16 pb-4 md:pt-[4.75rem] md:pb-5"
    >
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div className="space-y-0.5">
          <p className="tabular-nums-mono text-[10px] tracking-[0.22em] text-brass uppercase">
            Motion Pictures · Analog Shelf
          </p>
          <h1 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.025em] text-[#F5EFE6] sm:text-3xl lg:text-[2.3rem]">
            {activeEssay ? activeEssay.title : 'Studio Tape Archive.'}
          </h1>
        </div>

        {activeEssay && (
          <button
            type="button"
            onClick={() => setPlayingIndex(null)}
            className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-white/20 bg-white/[0.06] px-4 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-brass"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Shelf</span>
          </button>
        )}
      </header>

      <div className="my-auto flex w-full flex-col justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {!activeEssay ? (
            <motion.div
              key="vhs-shelf"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <VhsShelf essays={films} onPlayEssay={setPlayingIndex} />
            </motion.div>
          ) : (
            <motion.div
              key={`player-${activeEssay.id}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
              transition={
                prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
              }
              className="mx-auto w-full max-w-4xl"
            >
              <SlideReelViewer
                essay={activeEssay}
                onPrevEssay={() => stepEssay(-1)}
                onNextEssay={() => stepEssay(1)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="tabular-nums-mono hidden border-t border-white/10 pt-2.5 text-[10px] tracking-[0.18em] text-[#F5EFE6]/45 uppercase sm:block">
        {films.length} playable tapes · Edited live from Demo Admin · Reduced-motion safe
      </p>
    </main>
  );
}
