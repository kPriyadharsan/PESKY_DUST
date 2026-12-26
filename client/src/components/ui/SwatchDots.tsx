import type { ProductVariant } from '../../data/types.ts';

interface SwatchDotsProps {
  variants: readonly ProductVariant[];
  activeVariantId: string;
  onSelectVariant: (variantId: string) => void;
}

export function SwatchDots({
  variants,
  activeVariantId,
  onSelectVariant,
}: SwatchDotsProps) {
  const activeVariant = variants.find((item) => item.id === activeVariantId);

  return (
    <div className="flex flex-col items-start gap-1 sm:items-end">
      <div role="group" aria-label="Choose colourway edition" className="flex items-center gap-1">
        {variants.map((variant) => {
          const isActive = variant.id === activeVariantId;
          return (
            <button
              key={variant.sku}
              type="button"
              aria-pressed={isActive}
              aria-label={`Switch to ${variant.editionLabel} edition`}
              onClick={() => onSelectVariant(variant.id)}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-full"
            >
              <span
                className={`block h-5 w-5 rounded-full transition-transform ${
                  isActive
                    ? 'scale-110 ring-2 ring-[var(--fg-primary)] ring-offset-2 ring-offset-transparent'
                    : 'border border-black/25 opacity-80 group-hover:scale-105 group-hover:opacity-100'
                }`}
                style={{ backgroundColor: variant.swatchHex }}
              />
            </button>
          );
        })}
      </div>

      {variants.length > 1 && activeVariant && (
        <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
          {variants.length} editions · {activeVariant.editionLabel}
        </span>
      )}
    </div>
  );
}
