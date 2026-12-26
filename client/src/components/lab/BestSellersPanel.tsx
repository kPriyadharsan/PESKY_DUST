import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router';
import { getVariantBySku } from '../../data/selectors.ts';
import { formatUsd, padTwoDigits } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { ProductVisual } from '../ui/ProductVisual.tsx';

export function BestSellersPanel() {
  const { products, bestSellerSkus } = useCms();

  const ranked = bestSellerSkus
    .map((sku, idx) => {
      const found = getVariantBySku(sku, products);
      return found ? { rank: idx + 1, ...found } : null;
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      aria-labelledby="tool-rankings-heading"
      className="pd-admin-scroll max-h-[calc(100dvh-10.5rem)] overflow-y-auto rounded-card border border-[#F5EFE6]/12 bg-[#231813]/92 p-4 sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="tabular-nums-mono text-[10px] tracking-[0.2em] text-[#F08A42] uppercase">
            Module 01 · Live Ranking
          </p>
          <h2 id="tool-rankings-heading" className="mt-0.5 font-display text-xl font-bold text-[#F5EFE6] sm:text-2xl">
            Best Sellers Ledger
          </h2>
        </div>
        <Link
          to="/admin"
          className="tabular-nums-mono text-[10px] tracking-[0.14em] text-[#F5EFE6]/65 underline-offset-4 hover:text-[#F08A42] hover:underline uppercase"
        >
          Manage in Admin →
        </Link>
      </div>

      {ranked.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#18100C] p-6 text-center text-xs text-fg-secondary">
          No Best Sellers pinned yet. Open <Link to="/admin" className="text-[#F08A42] underline">Admin</Link> to feature editions.
        </div>
      ) : (
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ranked.slice(0, 6).map(({ rank, family, variant }) => (
            <li key={variant.sku}>
              <Link
                to={`/shop/${family.slug}?variant=${variant.id}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#19110D]/90 p-2.5 transition-colors hover:border-[#F08A42]/60"
              >
                <span className="tabular-nums-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F08A42]/18 text-[11px] font-semibold text-[#F08A42]">
                  {padTwoDigits(rank)}
                </span>

                <ProductVisual
                  src={variant.images.front}
                  alt={variant.images.frontAlt}
                  swatchHex={variant.swatchHex}
                  overline={family.overline}
                  size="thumb"
                  className="h-12 w-12 shrink-0 rounded-xl bg-white/[0.04] p-1"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate font-display text-xs font-semibold text-[#F5EFE6] sm:text-sm">
                      {family.name}
                    </p>
                    <Star className="h-3 w-3 shrink-0 fill-[#F08A42] text-[#F08A42]" aria-hidden="true" />
                  </div>
                  <p className="truncate font-serif text-xs text-[#F5EFE6]/70 italic">
                    {variant.editionLabel}
                  </p>
                  <p className="tabular-nums-mono text-[10px] text-[#F08A42]">
                    {formatUsd(variant.priceCents)} · {variant.sku}
                  </p>
                </div>

                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:text-[#F08A42]" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
