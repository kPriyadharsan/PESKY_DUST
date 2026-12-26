import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { SpecimenPlateData } from '../../data/plates.ts';
import { isVerifiedImagePath } from '../../data/assetManifest.ts';
import { PeskyDustMark } from '../brand/PeskyDustMark.tsx';

interface SpecimenPlateProps {
  plate: SpecimenPlateData;
  index: number;
  reversed?: boolean;
}

export function SpecimenPlate({ plate, index, reversed = false }: SpecimenPlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const hasImage = isVerifiedImagePath(plate.image);

  return (
    <article
      ref={containerRef}
      id={`plate-${plate.id}`}
      data-plate-index={index}
      className="grid scroll-mt-24 grid-cols-1 items-center gap-8 border-t border-[var(--border-hairline)] py-14 md:py-20 lg:grid-cols-12 lg:gap-12"
    >
      <div
        className={`relative lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div className="relative overflow-hidden rounded-card border border-[var(--border-hairline)] bg-[#14161a]">
          <motion.div
            {...(prefersReducedMotion ? {} : { style: { y: parallaxY } })}
            className="aspect-[16/10] w-full"
          >
            {hasImage ? (
              <img
                src={plate.image}
                alt={plate.imageAlt}
                width={1280}
                height={800}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full scale-[1.06] object-cover"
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
                <PeskyDustMark size={30} className="text-fg-muted" />
                <span className="tabular-nums-mono text-[11px] tracking-[0.2em] text-fg-muted uppercase">
                  {plate.code} · {plate.chapter}
                </span>
              </div>
            )}
          </motion.div>

          <div className="flex items-center justify-between border-t border-white/10 bg-[#121418]/90 px-4 py-2.5 text-[10px] tracking-[0.18em] text-fg-muted uppercase">
            <span className="tabular-nums-mono">{plate.code}</span>
            <span className="tabular-nums-mono">{plate.coordinate}</span>
          </div>
        </div>
      </div>

      <div className={`space-y-6 lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full border border-white/25"
              style={{ backgroundColor: plate.accentHex }}
            />
            <span className="tabular-nums-mono text-[11px] tracking-[0.2em] text-fg-muted uppercase">
              {plate.code} · {plate.chapter}
            </span>
          </div>

          <h2 className="font-display text-3xl leading-[1.02] font-bold tracking-[-0.02em] text-fg-primary sm:text-4xl">
            {plate.title}
          </h2>

          <p className="font-serif text-xl leading-snug text-fg-secondary italic sm:text-2xl">
            {plate.subtitle}
          </p>
        </div>

        <div className="space-y-3.5 text-sm leading-relaxed text-fg-secondary sm:text-[0.9375rem]">
          {plate.narrative.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {plate.annotations.map((note) => (
            <div key={note.label} className="flex items-baseline justify-between gap-4 py-3 text-xs">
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
