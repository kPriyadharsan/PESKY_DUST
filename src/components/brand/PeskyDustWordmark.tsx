import { BRAND } from '../../lib/brand.ts';
import { PeskyDustMark } from './PeskyDustMark.tsx';

interface PeskyDustWordmarkProps {
  showMark?: boolean;
  className?: string;
}

export function PeskyDustWordmark({ showMark = true, className = '' }: PeskyDustWordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {showMark && <PeskyDustMark size={24} className="shrink-0 text-fg-primary" />}
      <span className="font-display text-sm font-semibold tracking-[0.26em] text-fg-primary uppercase">
        {BRAND.name}
      </span>
    </span>
  );
}
