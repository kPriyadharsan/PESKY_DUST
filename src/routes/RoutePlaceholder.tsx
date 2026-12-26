import { Link, useParams } from 'react-router';
import { PeskyDustWordmark } from '../components/brand/PeskyDustWordmark.tsx';
import { BRAND, FOUNDATION_ROUTES } from '../lib/brand.ts';

interface RoutePlaceholderProps {
  code: string;
  routeLabel: string;
  title: string;
  summary: string;
  polarity?: 'dark' | 'light';
  isNotFound?: boolean;
}

export function RoutePlaceholder({
  code,
  routeLabel,
  title,
  summary,
  polarity = 'dark',
  isNotFound = false,
}: RoutePlaceholderProps) {
  const params = useParams();
  const slug = params.slug;

  return (
    <div className="pd-frame-shell" data-polarity={polarity}>
      <div className="pd-frame-surface flex flex-col justify-between px-[var(--pd-gutter)] py-6 md:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-pill px-2 transition-opacity hover:opacity-80"
          >
            <PeskyDustWordmark />
          </Link>
          <span className="tabular-nums-mono text-[length:var(--pd-text-overline)] tracking-[0.18em] text-fg-muted uppercase">
            M0 · Foundation · Route {code}
          </span>
        </header>

        <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-16 md:py-24">
          <p className="tabular-nums-mono text-[length:var(--pd-text-overline)] tracking-[0.2em] text-fg-muted uppercase">
            {routeLabel}
            {slug ? ` / ${slug}` : ''}
          </p>

          <h1 className="font-display text-[length:var(--pd-text-display)] leading-[0.98] font-bold tracking-[-0.03em] text-fg-primary uppercase">
            {title}
          </h1>

          <p className="font-serif text-2xl leading-snug text-fg-secondary italic md:text-3xl">
            {BRAND.tagline}
          </p>

          <p className="max-w-[52ch] text-fg-secondary">{summary}</p>

          <nav aria-label="Foundation route directory" className="pt-4">
            <ul className="flex flex-wrap gap-2">
              {FOUNDATION_ROUTES.map((route) => {
                const target = route.path === '/shop/:slug' ? '/shop/fold-wallet' : route.path;
                const display = route.path === '/shop/:slug' ? '/shop/:slug' : route.path;
                return (
                  <li key={route.path}>
                    <Link
                      to={target}
                      className="tabular-nums-mono inline-flex min-h-11 items-center rounded-pill border border-hairline px-4 text-xs tracking-[0.1em] text-fg-secondary uppercase transition-colors hover:border-fg-primary hover:text-fg-primary"
                    >
                      {display}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {isNotFound && (
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex min-h-11 items-center rounded-pill bg-brass px-6 text-sm font-medium text-[#161719] transition-colors hover:bg-brass-hover"
              >
                Return home
              </Link>
            </div>
          )}
        </main>

        <footer className="flex flex-col gap-2 border-t border-hairline pt-5 text-xs text-fg-muted md:flex-row md:items-center md:justify-between">
          <span>
            © 2026 {BRAND.name} · {BRAND.demoNotice}
          </span>
          <span className="tabular-nums-mono">{BRAND.handlePlaceholder}</span>
        </footer>
      </div>
    </div>
  );
}
