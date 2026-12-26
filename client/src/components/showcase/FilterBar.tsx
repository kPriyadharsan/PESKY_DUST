import type { FilterSummary } from '../../data/selectors.ts';
import type { CategoryFilter } from '../../data/types.ts';
import { formatCounter } from '../../lib/format.ts';

interface FilterBarProps {
  summaries: readonly FilterSummary[];
  activeFilter: CategoryFilter;
  currentOneBased: number;
  totalSkus: number;
  activeFamilyCount: number;
  onSelectFilter: (filter: CategoryFilter) => void;
}

export function FilterBar({
  summaries,
  activeFilter,
  currentOneBased,
  totalSkus,
  activeFamilyCount,
  onSelectFilter,
}: FilterBarProps) {
  return (
    <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Filter products" className="flex flex-wrap items-center gap-1 sm:gap-2">
        {summaries.map((item) => {
          const isActive = item.id === activeFilter;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectFilter(item.id)}
              className={`tabular-nums-mono inline-flex min-h-10 items-center gap-1 rounded-pill border px-2.5 text-[10px] tracking-[0.1em] uppercase transition-colors sm:min-h-11 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.14em] ${
                isActive
                  ? 'border-transparent bg-[var(--surface-pill-active)] font-semibold text-[var(--fg-pill-active)] shadow-sm'
                  : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-[var(--fg-primary)] hover:text-fg-primary'
              }`}
            >
              <span>{item.shortLabel}</span>
              <span className={isActive ? 'opacity-75' : 'opacity-65'}>{item.skuCount}</span>
            </button>
          );
        })}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <span className="tabular-nums-mono text-[11px] tracking-[0.18em] text-fg-muted uppercase">
          {activeFamilyCount} {activeFamilyCount === 1 ? 'family' : 'families'}
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-[var(--border-hairline)]" />
        <p className="tabular-nums-mono text-xs font-medium tracking-[0.2em] text-fg-secondary">
          {formatCounter(currentOneBased, totalSkus)}
        </p>
      </div>
    </div>
  );
}
