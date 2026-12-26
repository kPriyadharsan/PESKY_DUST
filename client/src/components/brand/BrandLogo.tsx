import { BRAND } from '../../lib/brand.ts';
import { BRAND_ASSETS } from '../../lib/brandAssets.ts';
import { BrandIcon } from './BrandIcon.tsx';
import { BrandWordmark } from './BrandWordmark.tsx';

type BrandLogoProps =
  | {
      variant?: 'lockup';
      iconSize?: number;
      compactWordmark?: boolean;
      priority?: boolean;
      className?: string;
    }
  | {
      variant: 'full';
      size?: number;
      highRes?: boolean;
      priority?: boolean;
      alt?: string;
      framed?: boolean;
      className?: string;
    };

export function BrandLogo(props: BrandLogoProps) {
  if (props.variant === 'full') {
    const {
      size,
      highRes = false,
      priority = false,
      alt = `${BRAND.name} official logo`,
      framed = true,
      className = '',
    } = props;
    const src = highRes ? BRAND_ASSETS.logoMaster : BRAND_ASSETS.logoFull;
    const intrinsic = size ?? 512;

    return (
      <span
        className={`inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden bg-[#06020b] ${
          framed
            ? 'rounded-[22px] border border-[#a855f7]/25 shadow-[0_18px_48px_rgba(12,6,24,0.42)]'
            : 'rounded-2xl'
        } ${className}`}
        {...(size !== undefined ? { style: { width: size, height: size } } : {})}
      >
        <img
          src={src}
          alt={alt}
          width={intrinsic}
          height={intrinsic}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          className="h-full w-full object-contain select-none"
        />
      </span>
    );
  }

  const {
    iconSize = 28,
    compactWordmark = false,
    priority = false,
    className = '',
  } = props;

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap sm:gap-2.5 ${className}`}>
      <BrandIcon size={iconSize} decorative priority={priority} rounded="md" />
      <BrandWordmark compactOnMobile={compactWordmark} />
    </span>
  );
}
