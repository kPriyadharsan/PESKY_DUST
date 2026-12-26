import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router';

export type PdpPanelMode = 'overview' | 'details';

interface PdpHeaderPillsProps {
  activeMode: PdpPanelMode;
  onSelectMode: (mode: PdpPanelMode) => void;
}

export function PdpHeaderPills({ activeMode, onSelectMode }: PdpHeaderPillsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        to="/shop"
        aria-label="Back to collection showcase"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-4 text-xs font-medium text-fg-secondary transition-colors hover:border-[var(--fg-primary)] hover:text-fg-primary"
      >
        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back</span>
      </Link>

      <button
        type="button"
        aria-pressed={activeMode === 'overview'}
        onClick={() => onSelectMode('overview')}
        className={`inline-flex min-h-11 items-center rounded-pill border px-4 text-xs font-medium transition-colors ${
          activeMode === 'overview'
            ? 'border-transparent bg-[var(--surface-pill-active)] font-semibold text-[var(--fg-pill-active)] shadow-xs'
            : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-[var(--fg-primary)] hover:text-fg-primary'
        }`}
      >
        Overview
      </button>

      <button
        type="button"
        aria-pressed={activeMode === 'details'}
        onClick={() => onSelectMode('details')}
        className={`inline-flex min-h-11 items-center rounded-pill border px-4 text-xs font-medium transition-colors ${
          activeMode === 'details'
            ? 'border-transparent bg-[var(--surface-pill-active)] font-semibold text-[var(--fg-pill-active)] shadow-xs'
            : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-[var(--fg-primary)] hover:text-fg-primary'
        }`}
      >
        Details
      </button>
    </div>
  );
}
