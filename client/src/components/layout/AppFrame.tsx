import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ThemePolarity } from '../../data/types.ts';
import type { FrameMode } from '../../state/uiStore.tsx';
import { CrosshairTicks } from '../ui/CrosshairTicks.tsx';

interface AppFrameProps {
  polarity: ThemePolarity;
  mode?: FrameMode;
  bgCenter?: string;
  bgEdge?: string;
  children: ReactNode;
}

export function AppFrame({
  polarity,
  mode = 'document',
  bgCenter,
  bgEdge,
  children,
}: AppFrameProps) {
  const prefersReducedMotion = useReducedMotion();

  const resolvedGradient =
    bgCenter && bgEdge
      ? `radial-gradient(circle at 50% 38%, ${bgCenter} 0%, ${bgEdge} 78%)`
      : polarity === 'light'
        ? 'var(--pd-gradient-light)'
        : 'var(--pd-gradient-dark)';

  const baseColor = bgEdge ?? (polarity === 'light' ? '#dad3c5' : '#14161a');
  const fadeDuration = prefersReducedMotion ? 0.08 : 0.92;
  const velvetEase: [number, number, number, number] = [0.45, 0, 0.25, 1];

  return (
    <div
      className="pd-frame-shell h-dvh overflow-hidden overscroll-none"
      data-polarity={polarity}
      data-frame-mode={mode}
    >
      <a
        href="#pd-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 focus:z-[70] focus:rounded-pill focus:bg-brass focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#161719]"
      >
        Skip to main content
      </a>

      <div
        className="pd-frame-surface relative isolate flex h-full min-h-0 flex-col overflow-hidden overscroll-none"
        style={{
          backgroundColor: baseColor,
          transition: prefersReducedMotion
            ? 'none'
            : 'background-color 920ms cubic-bezier(0.45, 0, 0.25, 1), color 620ms cubic-bezier(0.45, 0, 0.25, 1)',
        }}
      >
        {/* GPU-composited radial backdrop cross-fade layers (native CSS cannot interpolate radial-gradient) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={`${polarity}-${resolvedGradient}`}
              initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: fadeDuration, ease: velvetEase }}
              style={{ background: resolvedGradient }}
              className="absolute inset-0 will-change-[opacity]"
            />
          </AnimatePresence>
        </div>

        <CrosshairTicks />
        {children}
      </div>
    </div>
  );
}
