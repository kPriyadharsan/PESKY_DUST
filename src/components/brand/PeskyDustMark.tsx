import type { SVGProps } from 'react';

interface PeskyDustMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Independently authored geometric monoline placeholder mark for PESKY DUST.
 * An architectural arch and plumb line paired with one offset brass speck.
 */
export function PeskyDustMark({ size = 28, className, ...props }: PeskyDustMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M7 25V15a9 9 0 0 1 18 0v10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path d="M16 6v19" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.72" />
      <circle cx="16" cy="25" r="1.5" fill="currentColor" />
      <circle cx="22.5" cy="9.5" r="1.35" fill="var(--pd-brass)" />
    </svg>
  );
}
