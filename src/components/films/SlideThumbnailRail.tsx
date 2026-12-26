import type { FilmEssay } from '../../data/films.ts';
import { isVerifiedImagePath } from '../../data/assetManifest.ts';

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
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {essays.map((essay, idx) => {
        const isActive = idx === activeIndex;
        const preview = essay.frames[0];
        const hasImage = isVerifiedImagePath(preview.image);

        return (
          <button
            key={essay.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(idx)}
            className={`group overflow-hidden rounded-2xl border p-3 text-left transition-colors ${
              isActive
                ? 'border-brass bg-[#20242c]'
                : 'border-[var(--border-hairline)] bg-[#16181d] hover:border-white/30'
            }`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#101216]">
              {hasImage ? (
                <img
                  src={preview.image}
                  alt={preview.alt}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <span className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
                {essay.code}
              </span>
              <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted">
                {essay.durationLabel}
              </span>
            </div>

            <p className="mt-1 font-display text-base font-semibold text-fg-primary">
              {essay.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-fg-secondary">{essay.subtitle}</p>
          </button>
        );
      })}
    </div>
  );
}
