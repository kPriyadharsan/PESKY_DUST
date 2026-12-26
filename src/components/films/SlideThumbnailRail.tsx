import type { FilmEssay } from '../../data/films.ts';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';

interface SlideThumbnailRailProps {
  essays: readonly FilmEssay[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SlideThumbnailRail({
  essays,
  activeIndex,
  onSelect,
}: SlideThumbnailRailProps) {
  return (
    <div
      role="tablist"
      aria-label="Motion Archive visual essays"
      className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:flex-col lg:justify-between"
    >
      {essays.map((essay, idx) => {
        const isActive = idx === activeIndex;
        const preview = essay.frames[0];
        const hasImage = isDisplayableImagePath(preview.image);

        return (
          <button
            key={essay.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(idx)}
            className={`group flex flex-1 items-center overflow-hidden rounded-2xl border p-2 text-left transition-colors sm:p-2.5 ${
              isActive
                ? 'border-brass bg-[#20242c]'
                : 'border-[var(--border-hairline)] bg-[#16181d] hover:border-white/30'
            }`}
          >
            <div className="flex w-full items-center gap-2.5 sm:gap-3">
              <div className="aspect-[16/10] w-16 shrink-0 overflow-hidden rounded-lg bg-[#101216] sm:w-20 lg:w-24">
                {hasImage ? (
                  <img
                    src={preview.image}
                    alt={preview.alt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background: `radial-gradient(circle, ${essay.accentHex}55 0%, #101216 80%)`,
                    }}
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
                    {essay.code}
                  </span>
                  <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted">
                    {essay.durationLabel}
                  </span>
                </div>

                <p className="mt-0.5 truncate font-display text-sm font-semibold text-fg-primary">
                  {essay.title}
                </p>
                <p className="mt-0.5 hidden line-clamp-2 text-[11px] leading-snug text-fg-secondary sm:block">
                  {essay.subtitle}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
