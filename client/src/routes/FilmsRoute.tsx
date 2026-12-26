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
      bgCenter: '#1A1714',
      bgEdge: '#0D0B09',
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
    <main aria-label="Motion Archive" className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      <h1 className="sr-only">{activeEssay ? activeEssay.title : 'Studio Tape Archive.'}</h1>

      <AnimatePresence mode="wait" initial={false}>
        {!activeEssay ? (
          <motion.div
            key="vhs-shelf"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={
              prefersReducedMotion ? { duration: 0.08 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="flex min-h-0 flex-1 flex-col justify-between pt-20 pb-5 md:pt-24"
          >
            <VhsShelf essays={films} onPlayEssay={setPlayingIndex} />

            <div className="relative z-20 flex justify-center px-4 pt-3">
              <p className="tabular-nums-mono rounded-pill border border-white/12 bg-black/45 px-4 py-1.5 text-center text-[10px] tracking-[0.16em] text-[#EDE5DA]/75 uppercase backdrop-blur-md">
                {films.length} playable tapes · Pick a labeled VHS cassette to play
              </p>
            </div>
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
            className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col justify-center gap-3 px-[var(--pd-gutter)] pt-20 pb-6 md:pt-24"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="tabular-nums-mono text-[10px] tracking-[0.2em] text-brass uppercase">
                  {activeEssay.code} · {activeEssay.durationLabel}
                </p>
                <p className="font-display text-2xl font-bold text-[#F5EFE6] sm:text-3xl">
                  {activeEssay.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayingIndex(null)}
                className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-white/20 bg-white/[0.06] px-4 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-brass"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Shelf</span>
              </button>
            </div>

            <SlideReelViewer
              essay={activeEssay}
              onPrevEssay={() => stepEssay(-1)}
              onNextEssay={() => stepEssay(1)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
