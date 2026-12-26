import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  quantity: number;
  min?: number;
  max?: number;
  onChange: (nextQuantity: number) => void;
  labelPrefix?: string;
}

export function QuantityStepper({
  quantity,
  min = 1,
  max = 10,
  onChange,
  labelPrefix = 'Quantity',
}: QuantityStepperProps) {
  const canDecrease = quantity > min;
  const canIncrease = quantity < max;

  return (
    <div
      role="group"
      aria-label={labelPrefix}
      className="inline-flex items-center rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)]"
    >
      <button
        type="button"
        disabled={!canDecrease}
        onClick={() => canDecrease && onChange(quantity - 1)}
        aria-label="Decrease quantity"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-l-pill text-fg-secondary transition-colors hover:text-fg-primary disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        className="tabular-nums-mono min-w-8 text-center text-xs font-semibold text-fg-primary"
      >
        {quantity}
      </span>

      <button
        type="button"
        disabled={!canIncrease}
        onClick={() => canIncrease && onChange(quantity + 1)}
        aria-label="Increase quantity"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-pill text-fg-secondary transition-colors hover:text-fg-primary disabled:cursor-not-allowed disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
