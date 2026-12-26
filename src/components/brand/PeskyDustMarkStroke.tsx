import { motion, useReducedMotion } from 'motion/react';

interface PeskyDustMarkStrokeProps {
  size?: number;
  className?: string;
}

/**
 * Single-stroke animated architectural drafting emblem for the PESKY DUST Horizon Intro.
 * Respects prefers-reduced-motion automatically.
 */
export function PeskyDustMarkStroke({ size = 88, className = '' }: PeskyDustMarkStrokeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      role="img"
      aria-label="PESKY DUST architectural drafting emblem"
      className={className}
    >
      {/* Subtle drafting construction circle & horizon axis */}
      <circle
        cx="48"
        cy="46"
        r="34"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="0.75"
        strokeDasharray="2 3"
      />
      <line
        x1="10"
        y1="74"
        x2="86"
        y2="74"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="0.75"
      />

      {/* Primary continuous monoline arch */}
      <motion.path
        d="M24 74V46C24 32.745 34.745 22 48 22C61.255 22 72 32.745 72 46V74"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        initial={prefersReducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
        }
      />

      {/* Central plumb line */}
      <motion.path
        d="M48 14V74"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.75"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
        }
      />

      {/* Plumb anchor & signature offset brass dust speck */}
      <motion.circle
        cx="48"
        cy="74"
        r="2.6"
        fill="currentColor"
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3, delay: 0.65 }}
      />
      <motion.circle
        cx="65"
        cy="27"
        r="3"
        fill="var(--pd-brass)"
        initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.35, delay: 0.75 }}
      />
    </svg>
  );
}
