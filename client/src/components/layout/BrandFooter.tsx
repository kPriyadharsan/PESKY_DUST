import { Link } from 'react-router';
import { useCms } from '../../state/cmsStore.tsx';
import { useUi } from '../../state/uiStore.tsx';
import { BrandIcon } from '../brand/BrandIcon.tsx';

export function BrandFooter() {
  const { brand } = useCms();
  const { shellTheme, openDemoNotice } = useUi();
  const isLight = shellTheme.polarity === 'light';

  return (
    <footer
      aria-label="PESKY DUST site footer"
      className={`relative z-20 flex shrink-0 items-center justify-between gap-2 border-t px-[var(--pd-gutter)] py-1.5 text-[10px] backdrop-blur-md transition-colors sm:py-2 sm:text-[11px] [@media(max-height:520px)]:py-1 ${
        isLight
          ? 'border-[#161719]/10 bg-[#f0ede6]/70 text-[#262930]/80'
          : 'border-white/10 bg-[#111318]/80 text-[#f2f0ea]/70'
      }`}
    >
      <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
        <Link
          to="/"
          aria-label={`${brand.name} — Home`}
          className="inline-flex min-w-0 items-center gap-2 rounded-pill py-0.5 transition-opacity hover:opacity-85"
        >
          <BrandIcon size={20} decorative rounded="sm" />
          <span className="font-display text-[10px] font-semibold tracking-[0.16em] text-fg-primary uppercase whitespace-nowrap sm:text-[11px]">
            {brand.name}
          </span>
        </Link>
        <span
          aria-hidden="true"
          className="hidden h-3 w-px bg-[var(--border-hairline)] md:inline-block"
        />
        <span className="hidden truncate font-serif text-sm text-fg-secondary italic md:inline">
          {brand.tagline}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2.5 sm:gap-4">
        <Link
          to="/about"
          className="hidden transition-colors hover:text-fg-primary sm:inline"
        >
          About
        </Link>
        <Link
          to="/contact"
          className="hidden transition-colors hover:text-fg-primary sm:inline"
        >
          Contact
        </Link>
        <button
          type="button"
          onClick={openDemoNotice}
          className="whitespace-nowrap underline-offset-4 transition-colors hover:text-fg-primary hover:underline"
        >
          Demo Notice
        </button>
        <span className="tabular-nums-mono hidden whitespace-nowrap text-fg-muted lg:inline">
          © 2026 {brand.name}
        </span>
      </div>
    </footer>
  );
}
