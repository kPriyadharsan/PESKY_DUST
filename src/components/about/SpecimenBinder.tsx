import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { padTwoDigits } from '../../lib/format.ts';
import { SpecimenPlate } from './SpecimenPlate.tsx';

interface SpecimenBinderProps {
  plates: readonly SpecimenPlateData[];
}

export function SpecimenBinder({ plates }: SpecimenBinderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | undefined;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry?.target instanceof HTMLElement) {
          const parsed = Number.parseInt(bestEntry.target.dataset.plateIndex ?? '0', 10);
          if (Number.isFinite(parsed)) {
            setActiveIndex(parsed);
          }
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-18% 0px -30% 0px' },
    );

    for (const plate of plates) {
      const node = document.getElementById(`plate-${plate.id}`);
      if (node) {
        observer.observe(node);
      }
    }

    return () => observer.disconnect();
  }, [plates]);

  return (
    <div className="mx-auto w-full max-w-6xl px-[var(--pd-gutter)] pt-24 pb-20 md:pt-28">
      <header className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-fg-muted uppercase">
            04 · Material Archive
          </p>
          <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-5xl md:text-6xl">
            Quiet Objects, Documented.
          </h1>
          <p className="max-w-[52ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
            Four architectural specimen plates outlining how PESKY DUST approaches proportion,
            material honesty, internal skiving, and natural aging across every fictional edition.
          </p>
        </div>

        {/* Sticky-ready plate progress indicator */}
        <nav
          aria-label="Material Archive plate chapters"
          className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-nowrap lg:justify-end"
        >
          <span className="tabular-nums-mono mr-2 text-xs font-medium tracking-[0.2em] text-brass">
            {padTwoDigits(activeIndex + 1)} / {padTwoDigits(plates.length)}
          </span>
          {plates.map((plate, index) => {
            const isCurrent = index === activeIndex;
            return (
              <a
                key={plate.id}
                href={`#plate-${plate.id}`}
                onClick={() => setActiveIndex(index)}
                className={`tabular-nums-mono inline-flex min-h-11 items-center rounded-pill border px-3.5 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  isCurrent
                    ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                    : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
                }`}
              >
                {plate.chapter}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Subtle sticky progress bar */}
      <div className="sticky top-[4.5rem] z-20 mb-2 hidden justify-end md:flex">
        <div className="tabular-nums-mono inline-flex items-center gap-3 rounded-pill border border-[var(--border-pill)] bg-[var(--surface-command-card)] px-4 py-1.5 text-[10px] tracking-[0.18em] text-fg-secondary uppercase backdrop-blur-md">
          <span>Archive Progress</span>
          <span className="text-brass">
            {padTwoDigits(activeIndex + 1)} / {padTwoDigits(plates.length)}
          </span>
          <span className="text-fg-muted">{plates[activeIndex]?.chapter}</span>
        </div>
      </div>

      <div>
        {plates.map((plate, index) => (
          <SpecimenPlate key={plate.id} plate={plate} index={index} reversed={index % 2 === 1} />
        ))}
      </div>

      <footer className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-[var(--border-hairline)] pt-10 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="tabular-nums-mono text-[11px] tracking-[0.18em] text-fg-muted uppercase">
            Continue Exploring
          </p>
          <p className="font-serif text-2xl text-fg-primary italic">
            Test hides, contrast, and wear inside Studio Lab.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="inline-flex min-h-11 items-center rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-5 text-xs font-medium tracking-[0.14em] text-fg-primary uppercase transition-colors hover:border-fg-primary"
          >
            View Collection
          </Link>
          <Link
            to="/lab"
            className="inline-flex min-h-11 items-center gap-2 rounded-pill bg-brass px-5 text-xs font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
          >
            <span>Open Studio Lab</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
