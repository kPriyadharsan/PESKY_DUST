import { useState } from 'react';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import { PeskyDustMark } from '../brand/PeskyDustMark.tsx';

interface ProductVisualProps {
  src: string | undefined;
  alt: string;
  swatchHex: string;
  overline: string;
  sku?: string;
  size?: 'thumb' | 'card' | 'stage';
  loading?: 'eager' | 'lazy';
  className?: string;
}

/**
 * Renders verified product photography with reserved dimensions, or an intentional
 * architectural material swatch tile when an asset is not yet generated or fails to load.
 */
export function ProductVisual({
  src,
  alt,
  swatchHex,
  overline,
  sku,
  size = 'card',
  loading = 'lazy',
  className = '',
}: ProductVisualProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const canRenderImage = isDisplayableImagePath(src) && !loadFailed;

  if (canRenderImage) {
    const pixelSize = size === 'thumb' ? 112 : size === 'card' ? 480 : 960;
    return (
      <img
        src={src}
        alt={alt}
        width={pixelSize}
        height={pixelSize}
        loading={loading}
        decoding="async"
        onError={() => setLoadFailed(true)}
        className={`aspect-square object-contain select-none ${className}`}
      />
    );
  }

  if (size === 'thumb') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-white/14 bg-[#1d2026] ${className}`}
      >
        <span
          aria-hidden="true"
          className="h-6 w-6 rounded-full border border-white/25 shadow-inner"
          style={{ backgroundColor: swatchHex }}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex aspect-square flex-col items-center justify-between overflow-hidden rounded-2xl border border-[var(--border-hairline)] p-5 ${className}`}
      style={{
        background: `radial-gradient(circle at 38% 32%, ${swatchHex}55 0%, rgba(20, 22, 26, 0.28) 78%)`,
      }}
    >
      <div className="flex w-full items-center justify-between text-[10px] tracking-[0.18em] text-fg-muted uppercase">
        <span className="tabular-nums-mono">{overline}</span>
        {sku && <span className="tabular-nums-mono">{sku}</span>}
      </div>

      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="h-16 w-16 rounded-full border border-[var(--border-pill)] shadow-lg"
          style={{ backgroundColor: swatchHex }}
        />
        <PeskyDustMark size={20} className="text-fg-muted opacity-70" />
      </div>

      <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
        Studio Specimen
      </span>
    </div>
  );
}
