import { BrandLogo } from './BrandLogo.tsx';

interface PeskyDustWordmarkProps {
  showMark?: boolean;
  className?: string;
}

/**
 * Compatibility wrapper delegating to the official PESKY DUST BrandLogo lockup.
 */
export function PeskyDustWordmark({ className = '' }: PeskyDustWordmarkProps) {
  return <BrandLogo variant="lockup" iconSize={28} compactWordmark priority className={className} />;
}
