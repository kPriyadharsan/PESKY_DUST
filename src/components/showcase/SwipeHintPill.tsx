import { ArrowRight } from 'lucide-react';

export function SwipeHintPill() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-20 flex justify-center lg:hidden"
    >
      <div className="tabular-nums-mono inline-flex items-center gap-2.5 rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-4 py-1.5 text-[10px] tracking-[0.2em] text-fg-secondary uppercase backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
        <span>Swipe to explore</span>
        <ArrowRight className="h-3 w-3 opacity-80" />
      </div>
    </div>
  );
}
