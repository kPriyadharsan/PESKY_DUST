import { useEffect, useState } from 'react';
import { SlideReelViewer } from '../components/films/SlideReelViewer.tsx';
import { SlideThumbnailRail } from '../components/films/SlideThumbnailRail.tsx';
import { FILM_ESSAYS } from '../data/films.ts';
import { useUi } from '../state/uiStore.tsx';

export function FilmsRoute() {
  const { setShellTheme, resetShellTheme } = useUi();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#202229',
      bgEdge: '#121316',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  const activeEssay = FILM_ESSAYS[activeIndex] ?? FILM_ESSAYS[0];
  if (!activeEssay) {
    return null;
  }

  function stepEssay(delta: 1 | -1) {
    setActiveIndex((prev) => (prev + delta + FILM_ESSAYS.length) % FILM_ESSAYS.length);
  }

  return (
    <main
      aria-label="Motion Archive"
      className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-3 px-[var(--pd-gutter)] pt-16 pb-4 md:pt-[4.75rem] md:pb-5"
    >
      <header className="flex flex-col gap-0.5">
        <p className="tabular-nums-mono text-[10px] tracking-[0.22em] text-brass uppercase">
          06 · Motion Archive · Slide Reel
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-display text-2xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-3xl lg:text-[2.25rem]">
            Three Visual Essays.
          </h1>
          <p className="hidden max-w-[46ch] text-xs text-fg-secondary lg:block">
            Six macro frames across three captioned slide reels — zero video downloads, reduced-motion safe.
          </p>
        </div>
      </header>

      <div className="my-auto grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_320px]">
        <SlideReelViewer
          essay={activeEssay}
          onPrevEssay={() => stepEssay(-1)}
          onNextEssay={() => stepEssay(1)}
        />

        <SlideThumbnailRail
          essays={FILM_ESSAYS}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
      </div>
    </main>
  );
}
