import { BRAND_ASSETS } from '../../lib/brandAssets.ts';

interface BrandIconProps {
  size?: number;
  alt?: string;
  decorative?: boolean;
  priority?: boolean;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  className?: string;
}

const ROUNDED_CLASSES = {
  sm: 'rounded-[6px]',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  full: 'rounded-full',
} as const;

export function BrandIcon({
  size = 28,
  alt = 'PESKY DUST mascot icon',
  decorative = false,
  priority = false,
  rounded = 'md',
  className = '',
}: BrandIconProps) {
  const src = size > 64 ? BRAND_ASSETS.mascotIconLg : BRAND_ASSETS.mascotIcon;

  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden bg-[#06020b] ring-1 ring-[#a855f7]/35 ${ROUNDED_CLASSES[rounded]} ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={decorative ? '' : alt}
        width={size}
        height={size}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(decorative ? { 'aria-hidden': true } : {})}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className="h-full w-full object-cover select-none"
      />
    </span>
  );
}
