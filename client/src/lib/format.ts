export interface FormatUsdOptions {
  showCents?: boolean;
}

/**
 * Formats integer USD cents into a display price (e.g. 16500 -> "$165" or "$165.00").
 */
export function formatUsd(cents: number, options?: FormatUsdOptions): string {
  const safeCents = Number.isFinite(cents) ? Math.round(cents) : 0;
  const hasRemainder = Math.abs(safeCents) % 100 !== 0;
  const showDecimals = options?.showCents === true || hasRemainder;

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(safeCents / 100);
}

export function padTwoDigits(value: number): string {
  const clamped = Math.max(0, Math.trunc(value));
  return String(clamped).padStart(2, '0');
}

export function formatCounter(currentOneBased: number, total: number): string {
  return `${padTwoDigits(currentOneBased)} / ${padTwoDigits(total)}`;
}

export type DayPeriod = 'morning' | 'afternoon' | 'evening';

export function getDayPeriod(date: Date = new Date()): DayPeriod {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) {
    return 'morning';
  }
  if (hour >= 12 && hour < 18) {
    return 'afternoon';
  }
  return 'evening';
}
