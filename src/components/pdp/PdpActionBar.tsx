import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductVariant } from '../../data/types.ts';
import { BRAND } from '../../lib/brand.ts';
import { formatUsd } from '../../lib/format.ts';
import { QuantityStepper } from '../ui/QuantityStepper.tsx';

interface PdpActionBarProps {
  variant: ProductVariant;
  quantity: number;
  hasMultipleVariants: boolean;
  onChangeQuantity: (quantity: number) => void;
  onAddToBag: () => void;
  onPrevVariant: () => void;
  onNextVariant: () => void;
  onOpenDemoNotice: () => void;
}

export function PdpActionBar({
  variant,
  quantity,
  hasMultipleVariants,
  onChangeQuantity,
  onAddToBag,
  onPrevVariant,
  onNextVariant,
  onOpenDemoNotice,
}: PdpActionBarProps) {
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setJustAdded(false);
  }, [variant.sku]);

  useEffect(() => {
    if (!justAdded) {
      return;
    }
    const timer = window.setTimeout(() => setJustAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  function handleAddClick() {
    onAddToBag();
    setJustAdded(true);
  }

  return (
    <div className="space-y-2 border-t border-[var(--border-hairline)] pt-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div>
            <span className="tabular-nums-mono block text-xl font-bold tracking-[-0.02em] text-fg-primary sm:text-2xl">
              {formatUsd(variant.priceCents, { showCents: true })}
            </span>
            <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
              Illustrative Demo USD
            </span>
          </div>

          <QuantityStepper
            quantity={quantity}
            onChange={onChangeQuantity}
            labelPrefix={`Select quantity for ${variant.editionLabel}`}
          />

          <button
            type="button"
            onClick={handleAddClick}
            style={{
              backgroundColor: variant.theme.accentCta,
              color: variant.theme.accentCtaInk,
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-pill px-5 text-xs font-semibold tracking-[0.14em] uppercase shadow-md transition-transform hover:opacity-95 active:scale-[0.98]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added (Demo)</span>
              </>
            ) : (
              <span>Add to Bag</span>
            )}
          </button>
        </div>

        {hasMultipleVariants && (
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={onPrevVariant}
              aria-label="Previous variant"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-[var(--fg-primary)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNextVariant}
              aria-label="Next variant"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-primary transition-colors hover:border-[var(--fg-primary)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="hidden items-center justify-between pt-1 text-[11px] text-fg-muted lg:flex">
        <span>
          © 2026 {BRAND.name}. Fictional portfolio demo — no real checkout or payments.
        </span>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenDemoNotice}
            className="underline-offset-4 hover:text-fg-primary hover:underline"
          >
            Project notice
          </button>
          <span className="tabular-nums-mono">{BRAND.handlePlaceholder}</span>
        </div>
      </div>
    </div>
  );
}
