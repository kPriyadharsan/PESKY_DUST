import { useEffect } from 'react';
import { Link } from 'react-router';
import { useUi } from '../state/uiStore.tsx';

export function NotFoundRoute() {
  const { setShellTheme, resetShellTheme } = useUi();

  useEffect(() => {
    setShellTheme({
      polarity: 'dark',
      bgCenter: '#22252C',
      bgEdge: '#131518',
      frameMode: 'document',
    });
    return () => resetShellTheme();
  }, [setShellTheme, resetShellTheme]);

  return (
    <main
      aria-label="Page not found"
      className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center gap-6 px-[var(--pd-gutter)] pt-24 pb-16"
    >
      <p className="tabular-nums-mono text-xs tracking-[0.22em] text-brass uppercase">
        Error 404 · Unmapped Coordinate
      </p>
      <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-6xl">
        Page Not Found
      </h1>
      <p className="max-w-[46ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
        The requested route does not exist in this PESKY DUST storefront. Return to the collection
        or open the navigation pill above to jump to an archive chapter.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/shop"
          className="inline-flex min-h-12 items-center rounded-pill bg-brass px-6 text-xs font-semibold tracking-[0.16em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
        >
          Back to Collection
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-12 items-center rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-6 text-xs font-medium tracking-[0.16em] text-fg-primary uppercase transition-colors hover:border-fg-primary"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
