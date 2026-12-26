import type { CSSProperties, ReactNode } from 'react';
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
  const customBackdropStyle: CSSProperties | undefined =
    bgCenter && bgEdge
      ? {
          background: `radial-gradient(circle at 50% 38%, ${bgCenter} 0%, ${bgEdge} 78%)`,
        }
      : undefined;

  const surfaceLayoutClass =
    'relative flex min-h-[calc(100dvh-(var(--pd-frame-pad)*2))] flex-col overflow-x-clip overscroll-x-none';

  return (
    <div
      className="pd-frame-shell overflow-x-clip overscroll-x-none"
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
        className={`pd-frame-surface transition-[background,color] duration-[650ms] ease-[var(--pd-ease-backdrop)] ${surfaceLayoutClass}`}
        style={customBackdropStyle}
      >
        <CrosshairTicks />
        {children}
      </div>
    </div>
  );
}
