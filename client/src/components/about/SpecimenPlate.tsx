import type { SpecimenPlateData } from '../../data/plates.ts';
import { isDisplayableImagePath } from '../../data/assetManifest.ts';
import { BrandLogo } from '../brand/BrandLogo.tsx';

interface SpecimenPlateProps {
  plate: SpecimenPlateData;
}

export function SpecimenPlate({ plate }: SpecimenPlateProps) {
  const hasImage = isDisplayableImagePath(plate.image);

  return (
    <article
      aria-label={`${plate.code}: ${plate.title}`}
      className="grid grid-cols-1 items-center gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-10"
    >
      <div className="relative lg:col-span-7">
        <div className="relative overflow-hidden rounded-card border border-[var(--border-hairline)] bg-[#14161a]">
          <div className="aspect-[16/10] max-h-[20dvh] w-full sm:max-h-[38dvh] lg:max-h-[54dvh]">
            {hasImage ? (
              <img
                src={plate.image}
                alt={plate.imageAlt}
                width={1280}
                height={800}
                loading="eager"
                decoding="async"
                className="h-full w-full object-contain"
              />
            ) : (
              <div
                role="img"
                aria-label={plate.imageAlt}
                className="flex h-full w-full flex-col items-center justify-center gap-4 p-8"
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${plate.accentHex}55 0%, #14161a 78%)`,
                }}
              >
                <BrandLogo variant="full" className="h-24 w-24 rounded-2xl" />
                <span className="tabular-nums-mono text-[11px] tracking-[0.2em] text-fg-muted uppercase">
                  {plate.code} · {plate.chapter}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 bg-[#121418]/90 px-4 py-2 text-[10px] tracking-[0.18em] text-fg-muted uppercase">
            <span className="tabular-nums-mono">{plate.code}</span>
            <span className="tabular-nums-mono">{plate.coordinate}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5 sm:space-y-3.5 lg:col-span-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full border border-white/25"
              style={{ backgroundColor: plate.accentHex }}
            />
            <span className="tabular-nums-mono text-[10px] tracking-[0.2em] text-fg-muted uppercase">
              {plate.code} · {plate.chapter}
            </span>
          </div>

          <h2 className="font-display text-xl leading-[1.04] font-bold tracking-[-0.02em] text-fg-primary sm:text-3xl lg:text-4xl">
            {plate.title}
          </h2>

          <p className="font-serif text-base leading-snug text-fg-secondary italic sm:text-xl">
            {plate.subtitle}
          </p>
        </div>

        <div className="space-y-1.5 text-xs leading-relaxed text-fg-secondary sm:space-y-2.5 sm:text-sm">
          {plate.narrative.map((paragraph, pIdx) => (
            <p key={paragraph} className={pIdx > 0 ? 'hidden sm:block' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {plate.annotations.map((note, idx) => (
            <div
              key={note.label}
              className={`items-baseline justify-between gap-3 py-1.5 text-[11px] sm:py-2 sm:text-xs ${
                idx === 2 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <dt className="tabular-nums-mono tracking-[0.14em] text-fg-muted uppercase">
                {note.label}
              </dt>
              <dd className="text-right font-medium text-fg-primary">{note.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
