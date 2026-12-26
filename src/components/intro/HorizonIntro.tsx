import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND } from '../../lib/brand.ts';
import { useUi } from '../../state/uiStore.tsx';
import { PeskyDustMarkStroke } from '../brand/PeskyDustMarkStroke.tsx';

interface HorizonIntroProps {
  onEnter: () => void;
}

export function HorizonIntro({ onEnter }: HorizonIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { activeOverlay } = useUi();
  const touchStartYRef = useRef<number | null>(null);
  const enteredRef = useRef(false);

  function triggerEnter() {
    if (enteredRef.current) {
      return;
    }
    enteredRef.current = true;
    onEnter();
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (activeOverlay !== 'none') {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'A')
      ) {
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        triggerEnter();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  function handleWheel(event: React.WheelEvent<HTMLElement>) {
    if (activeOverlay !== 'none') {
      return;
    }
    if (event.deltaY > 22) {
      triggerEnter();
    }
  }

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    const firstTouch = event.touches[0];
    if (firstTouch) {
      touchStartYRef.current = firstTouch.clientY;
    }
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    if (activeOverlay !== 'none' || touchStartYRef.current === null) {
      return;
    }
    const endTouch = event.changedTouches[0];
    if (endTouch && touchStartYRef.current - endTouch.clientY > 36) {
      triggerEnter();
    }
    touchStartYRef.current = null;
  }

  return (
    <section
      aria-label="PESKY DUST Studio Introduction"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[calc(100dvh-(var(--pd-frame-pad)*2))] flex-1 flex-col items-center justify-between overflow-hidden px-[var(--pd-gutter)] pt-24 pb-10 select-none md:pt-28 md:pb-12"
    >
      {/* Subtle architectural drafting triangulation lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      >
        <line x1="0" y1="610" x2="1440" y2="390" stroke="currentColor" strokeWidth="0.75" />
        <line x1="220" y1="0" x2="880" y2="900" stroke="currentColor" strokeWidth="0.75" />
        <line x1="1180" y1="0" x2="540" y2="900" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="720" cy="450" r="290" stroke="currentColor" strokeWidth="0.75" fill="none" />
      </svg>

      {/* Ambient mineral mist glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255,255,255,0.52) 0%, rgba(214,205,190,0.18) 48%, transparent 76%)',
        }}
      />

      <div className="relative z-10 flex w-full items-center justify-between text-[11px] tracking-[0.2em] text-fg-muted uppercase">
        <span className="tabular-nums-mono">Edition 01 — 12</span>
        <span className="tabular-nums-mono">Studio Objects</span>
      </div>

      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <PeskyDustMarkStroke size={92} className="text-fg-primary" />

        <p className="tabular-nums-mono mt-6 text-[11px] tracking-[0.28em] text-fg-muted uppercase">
          Architectural Everyday Carry
        </p>

        <h1 className="mt-3 font-display text-4xl leading-[0.96] font-bold tracking-[0.14em] text-fg-primary uppercase sm:text-5xl md:text-6xl">
          {BRAND.name}
        </h1>

        <p className="mt-4 font-serif text-2xl text-fg-secondary italic md:text-3xl">
          {BRAND.tagline}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={triggerEnter}
            className="group inline-flex min-h-12 items-center gap-3 rounded-pill bg-[var(--surface-pill-active)] px-7 text-xs font-semibold tracking-[0.18em] text-[var(--fg-pill-active)] uppercase shadow-md transition-transform active:scale-[0.98]"
          >
            <span>Enter Showcase</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={triggerEnter}
            className="inline-flex min-h-12 items-center rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-5 text-xs font-medium tracking-[0.14em] text-fg-secondary uppercase transition-colors hover:border-[var(--fg-primary)] hover:text-fg-primary"
          >
            Skip Intro
          </button>
        </div>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
        <span className="tabular-nums-mono text-[10px] tracking-[0.26em] text-fg-muted uppercase">
          Start to scroll or press enter
        </span>
        <ArrowDown className="h-3.5 w-3.5 text-fg-muted opacity-75" aria-hidden="true" />
      </div>
    </section>
  );
}
