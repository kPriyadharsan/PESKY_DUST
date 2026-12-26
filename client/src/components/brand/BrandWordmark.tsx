import { BRAND } from '../../lib/brand.ts';

interface BrandWordmarkProps {
  compactOnMobile?: boolean;
  className?: string;
}

export function BrandWordmark({ compactOnMobile = false, className = '' }: BrandWordmarkProps) {
  return (
    <span
      className={`font-display text-[11px] font-semibold tracking-[0.16em] text-fg-primary uppercase whitespace-nowrap sm:text-[13px] sm:tracking-[0.24em] ${
        compactOnMobile ? 'hidden min-[350px]:inline' : 'inline'
      } ${className}`}
    >
      {BRAND.name}
    </span>
  );
}
