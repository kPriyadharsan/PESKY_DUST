import type { ProductFamily, ProductVariant } from '../../data/types.ts';
import type { ImageAngle } from './PdpGalleryStage.tsx';

interface PdpOverviewPanelProps {
  family: ProductFamily;
  variant: ProductVariant;
  categoryLabel: string;
  hasBackAngle: boolean;
  angle: ImageAngle;
  onSelectAngle: (angle: ImageAngle) => void;
}

export function PdpOverviewPanel({
  family,
  variant,
  categoryLabel,
  hasBackAngle,
  angle,
  onSelectAngle,
}: PdpOverviewPanelProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-fg-muted uppercase">
          {family.overline} · {categoryLabel}
        </p>

        {hasBackAngle && (
          <div
            role="group"
            aria-label="Product photography angle"
            className="flex items-center gap-2 text-xs"
          >
            <button
              type="button"
              aria-pressed={angle === 'front'}
              onClick={() => onSelectAngle('front')}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-pill px-2 text-xs transition-colors ${
                angle === 'front'
                  ? 'font-semibold text-fg-primary'
                  : 'text-fg-muted hover:text-fg-secondary'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full border ${
                  angle === 'front'
                    ? 'border-transparent bg-current'
                    : 'border-current bg-transparent'
                }`}
              />
              <span>Front</span>
            </button>

            <span aria-hidden="true" className="text-fg-muted">
              /
            </span>

            <button
              type="button"
              aria-pressed={angle === 'back'}
              onClick={() => onSelectAngle('back')}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-pill px-2 text-xs transition-colors ${
                angle === 'back'
                  ? 'font-semibold text-fg-primary'
                  : 'text-fg-muted hover:text-fg-secondary'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full border ${
                  angle === 'back'
                    ? 'border-transparent bg-current'
                    : 'border-current bg-transparent'
                }`}
              />
              <span>Back</span>
            </button>
          </div>
        )}
      </div>

      <div>
        <h1 className="font-display text-3xl leading-[0.95] font-bold tracking-[-0.025em] text-fg-primary uppercase sm:text-4xl lg:text-5xl">
          {family.name}
        </h1>
        <p className="mt-1.5 font-serif text-2xl leading-tight text-fg-secondary italic sm:text-3xl">
          {variant.editionLabel} Edition
        </p>
      </div>

      <p className="hidden text-sm leading-relaxed text-fg-secondary lg:block">{family.tagline}</p>

      <p className="max-w-[48ch] text-sm leading-relaxed text-fg-secondary">
        {family.description}
      </p>

      <ul aria-label="Key product attributes" className="flex flex-wrap gap-2 pt-1">
        {family.attributeChips.map((chip, index) => (
          <li
            key={chip}
            className={`rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-3.5 py-1.5 text-xs text-fg-secondary ${
              index >= 2 ? 'hidden lg:inline-flex' : 'inline-flex'
            }`}
          >
            {chip}
          </li>
        ))}
      </ul>

      <div className="hidden space-y-2 pt-1 lg:block">
        <p className="tabular-nums-mono text-xs text-fg-muted">
          Dimensions: {family.dimensions} · SKU {variant.sku}
        </p>
        <p className="max-w-[46ch] font-serif text-base leading-snug text-fg-muted italic">
          “{family.craftQuote}”
        </p>
      </div>
    </div>
  );
}
