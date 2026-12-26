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
      className="mx-auto w-full max-w-5xl space-y-6 px-[var(--pd-gutter)] pt-24 pb-20 md:pt-28"
    >
      <header className="max-w-3xl space-y-4">
        <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-brass uppercase">
          06 · Motion Archive · Slide Reel
        </p>
        <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-5xl md:text-6xl">
          Three Visual Essays.
        </h1>
        <p className="max-w-[54ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
          Six original architectural macro frames sequenced across three captioned glass-slide
          reels—lightweight motion without video downloads, pausing automatically when reduced
          motion is preferred.
        </p>
      </header>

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
    </main>
  );
}
