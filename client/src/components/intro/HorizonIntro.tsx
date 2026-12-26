import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND } from '../../lib/brand.ts';
import { useUi } from '../../state/uiStore.tsx';
import { BrandLogo } from '../brand/BrandLogo.tsx';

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
      if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === 'Enter') {
        event.preventDefault();
        triggerEnter();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-[var(--pd-gutter)] pt-20 pb-10 select-none md:pt-24 [@media(max-height:520px)]:pt-14 [@media(max-height:520px)]:pb-16"
    >
      {/* Full-bleed ethereal atmospheric mist layers (original mineral-sky composition) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 opacity-90"
        animate={
          prefersReducedMotion
            ? { x: 0, y: 0 }
            : { x: [-12, 14, -12], y: [-6, 8, -6] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 24% 30%, rgba(255,255,255,0.68) 0%, transparent 72%), radial-gradient(ellipse 56% 52% at 78% 66%, rgba(255,255,255,0.62) 0%, transparent 70%), radial-gradient(ellipse 46% 38% at 54% 48%, rgba(206,225,238,0.58) 0%, transparent 76%), radial-gradient(ellipse 70% 40% at 15% 82%, rgba(164,198,220,0.45) 0%, transparent 70%)',
        }}
      />

      {/* Delicate hairline geometric drafting triangulation web */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#3B596F] opacity-[0.14]"
      >
        <line x1="0" y1="620" x2="1440" y2="310" stroke="currentColor" strokeWidth="0.7" />
        <line x1="180" y1="0" x2="980" y2="900" stroke="currentColor" strokeWidth="0.7" />
        <line x1="1260" y1="0" x2="460" y2="900" stroke="currentColor" strokeWidth="0.7" />
        <line x1="0" y1="180" x2="1440" y2="740" stroke="currentColor" strokeWidth="0.6" />
        <line x1="590" y1="0" x2="620" y2="900" stroke="currentColor" strokeWidth="0.6" />
      </svg>

      {/* Whisper-quiet brand identity floating inside the sky atmosphere */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="mb-3 sm:mb-4 [@media(max-height:520px)]:mb-2">
          <BrandLogo
            variant="full"
            highRes
            priority
            className="h-32 w-32 sm:h-44 sm:w-44 md:h-48 md:w-48 [@media(max-height:520px)]:h-24 [@media(max-height:520px)]:w-24"
          />
        </div>

        <h1 className="font-display text-2xl font-bold tracking-[0.22em] text-[#1C2833] uppercase sm:text-3xl sm:tracking-[0.26em] [@media(max-height:520px)]:text-lg">
          {BRAND.name}
        </h1>

        <p className="mt-1 font-serif text-lg text-[#2C3B48]/80 italic sm:text-xl [@media(max-height:520px)]:mt-0 [@media(max-height:520px)]:text-sm">
          {BRAND.tagline}
        </p>

        <button
          type="button"
          onClick={triggerEnter}
          className="group mt-6 flex flex-col items-center gap-1.5 rounded-pill px-6 py-2.5 text-[#1F2C38]/80 transition-all hover:text-[#111920] focus-visible:outline-2 sm:mt-7 [@media(max-height:520px)]:mt-2 [@media(max-height:520px)]:py-1"
        >
          <span className="tabular-nums-mono text-[11px] font-medium tracking-[0.34em] uppercase">
            Enter Showcase
          </span>
          <motion.span
            aria-hidden="true"
            animate={prefersReducedMotion ? { y: 0 } : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex h-6 w-6 items-center justify-center"
          >
            <ChevronDown className="h-4 w-4 opacity-70 transition-opacity group-hover:opacity-100" />
          </motion.span>
        </button>

        <button
          type="button"
          onClick={triggerEnter}
          className="tabular-nums-mono mt-1 rounded-pill px-3 py-1 text-[10px] tracking-[0.2em] text-[#2B3D4D]/65 uppercase underline-offset-4 transition-colors hover:text-[#111920] hover:underline"
        >
          Skip Intro
        </button>
      </motion.div>
    </section>
  );
}
