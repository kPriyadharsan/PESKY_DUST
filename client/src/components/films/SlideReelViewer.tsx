import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { FilmEssay } from '../../data/films.ts';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import { BrandLogo } from '../brand/BrandLogo.tsx';

interface SlideReelViewerProps {
  essay: FilmEssay;
  onPrevEssay: () => void;
  onNextEssay: () => void;
}

export function SlideReelViewer({ essay, onPrevEssay, onNextEssay }: SlideReelViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [frameIndex, setFrameIndex] = useState<0 | 1>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!prefersReducedMotion);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    setFrameIndex(0);
    setProgress(0);
  }, [essay.id]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const tickMs = 100;
    const step = (tickMs / essay.frameDurationMs) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          setFrameIndex((current) => (current === 0 ? 1 : 0));
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, essay.frameDurationMs]);

  const activeFrame = essay.frames[frameIndex];
  const hasImage = isDisplayableImagePath(activeFrame.image);

  function selectFrame(idx: 0 | 1) {
    setFrameIndex(idx);
    setProgress(0);
  }

  return (
    <section
      aria-label={`Playing visual essay ${essay.title}`}
      className="overflow-hidden rounded-card border border-[var(--border-hairline)] bg-[#14161a]"
    >
      {/* Backlit Glass Slide Viewport */}
      <div className="relative aspect-[16/10] max-h-[26dvh] w-full overflow-hidden bg-[#101216] sm:max-h-[38dvh] lg:max-h-[50dvh]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${essay.id}-${frameIndex}`}
            initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.4 }}
            className="absolute inset-0"
          >
            {hasImage ? (
              <motion.img
                src={activeFrame.image}
                alt={activeFrame.alt}
                width={1280}
                height={800}
                initial={
                  prefersReducedMotion
                    ? { scale: 1, x: '0%' }
                    : { scale: activeFrame.motionScale[0], x: `${activeFrame.motionPanX[0]}%` }
                }
                animate={
                  prefersReducedMotion || !isPlaying
                    ? { scale: 1, x: '0%' }
                    : { scale: activeFrame.motionScale[1], x: `${activeFrame.motionPanX[1]}%` }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: essay.frameDurationMs / 1000, ease: 'linear' }
                }
                className="h-full w-full object-contain"
              />
            ) : (
              <div
                role="img"
                aria-label={activeFrame.alt}
                className="flex h-full w-full flex-col items-center justify-center gap-4"
                style={{
                  background: `radial-gradient(circle, ${essay.accentHex}55 0%, #101216 78%)`,
                }}
              >
                <BrandLogo variant="full" className="h-24 w-24 rounded-2xl" />
                <span className="tabular-nums-mono text-xs tracking-[0.2em] text-fg-muted uppercase">
                  {essay.code} · Frame 0{frameIndex + 1}
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom caption scrim */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/92 via-black/70 to-transparent p-3.5 pt-8 sm:p-6 sm:pt-12">
          <p className="tabular-nums-mono text-[9px] tracking-[0.18em] text-brass uppercase sm:text-[10px]">
            {activeFrame.technicalNote}
          </p>
          <p className="mt-1 max-w-[58ch] font-serif text-sm leading-snug text-white italic sm:text-xl">
            {activeFrame.caption}
          </p>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="space-y-2.5 border-t border-white/10 bg-[#171a20] p-3 sm:space-y-3.5 sm:p-5">
        <div
          role="progressbar"
          aria-label="Frame playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-1.5 w-full overflow-hidden rounded-pill bg-white/10"
        >
          <div
            className="h-full rounded-pill bg-brass transition-[width] duration-100 ease-linear"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              className="inline-flex min-h-11 items-center gap-2 rounded-pill bg-brass px-5 text-xs font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-pressed={frameIndex === 0}
              onClick={() => selectFrame(0)}
              className={`tabular-nums-mono inline-flex min-h-11 items-center rounded-pill border px-4 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                frameIndex === 0
                  ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                  : 'border-[var(--border-pill)] bg-transparent text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
              }`}
            >
              Frame 01
            </button>

            <button
              type="button"
              aria-pressed={frameIndex === 1}
              onClick={() => selectFrame(1)}
              className={`tabular-nums-mono inline-flex min-h-11 items-center rounded-pill border px-4 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                frameIndex === 1
                  ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                  : 'border-[var(--border-pill)] bg-transparent text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
              }`}
            >
              Frame 02
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="tabular-nums-mono mr-2 text-[11px] tracking-[0.16em] text-fg-muted uppercase">
              {essay.code} · {essay.durationLabel}
            </span>
            <button
              type="button"
              onClick={onPrevEssay}
              aria-label="Previous essay"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-pill)] text-fg-primary transition-colors hover:border-fg-primary"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNextEssay}
              aria-label="Next essay"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-pill)] text-fg-primary transition-colors hover:border-fg-primary"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
