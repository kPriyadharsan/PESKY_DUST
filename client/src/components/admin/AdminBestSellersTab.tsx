import { ArrowDown, ArrowUp, ExternalLink, Plus, Star, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { getAllShowcaseEntries, getVariantBySku } from '../../data/selectors.ts';
import { formatUsd, padTwoDigits } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { ProductVisual } from '../ui/ProductVisual.tsx';
import { ADMIN_BTN_SECONDARY } from './adminStyles.ts';

export function AdminBestSellersTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { products, bestSellerSkus, toggleBestSeller, moveBestSeller } = useCms();
  const allEntries = getAllShowcaseEntries(products);

  const ranked = bestSellerSkus
    .map((sku) => getVariantBySku(sku, products))
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const unpinned = allEntries.filter((entry) => !bestSellerSkus.includes(entry.variant.sku));

  return (
    <div className="grid h-full min-h-0 grid-cols-1 gap-3 lg:grid-cols-2">
      {/* Ranked Best Sellers */}
      <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161b]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div>
            <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-brass uppercase">
              Pinned Order ({ranked.length})
            </p>
            <h2 className="font-display text-base font-bold text-fg-primary">
              Best Sellers Ledger
            </h2>
          </div>
          <Link to="/lab" className={ADMIN_BTN_SECONDARY}>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            <span>Preview /lab</span>
          </Link>
        </div>

        <ol className="pd-admin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
          {ranked.length === 0 ? (
            <li className="rounded-xl border border-dashed border-white/15 p-6 text-center text-xs text-fg-muted">
              No editions pinned. Click "+ Pin" on any catalog SKU to feature it on Bestsellers.
            </li>
          ) : (
            ranked.map(({ family, variant }, idx) => (
              <li
                key={variant.sku}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#191c22] p-2.5"
              >
                <span className="tabular-nums-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brass/20 text-[11px] font-semibold text-brass">
                  {padTwoDigits(idx + 1)}
                </span>
                <ProductVisual
                  src={variant.images.front}
                  alt={variant.images.frontAlt}
                  swatchHex={variant.swatchHex}
                  overline={family.overline}
                  size="thumb"
                  className="h-10 w-10 shrink-0 rounded-lg bg-white/[0.04] p-0.5"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate font-display text-xs font-semibold text-fg-primary">
                      {family.name}
                    </span>
                    <Star className="h-3 w-3 shrink-0 fill-brass text-brass" aria-hidden="true" />
                  </div>
                  <p className="tabular-nums-mono truncate text-[10px] text-fg-muted">
                    {variant.editionLabel} · {variant.sku} · {formatUsd(variant.priceCents)}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Move ${variant.sku} up`}
                    disabled={idx === 0}
                    onClick={() => moveBestSeller(variant.sku, -1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-fg-secondary hover:border-brass hover:text-brass disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${variant.sku} down`}
                    disabled={idx === ranked.length - 1}
                    onClick={() => moveBestSeller(variant.sku, 1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-fg-secondary hover:border-brass hover:text-brass disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${variant.sku} from best sellers`}
                    onClick={() => {
                      toggleBestSeller(variant.sku);
                      onFeedback(`Removed ${variant.sku} from Best Sellers.`);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E06D53]/40 text-[#F4A18D] hover:bg-[#E06D53]/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))
          )}
        </ol>
      </section>

      {/* Available Catalog SKUs */}
      <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161b]">
        <div className="border-b border-white/10 px-4 py-3">
          <p className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
            Available Catalog ({unpinned.length})
          </p>
          <h2 className="font-display text-base font-bold text-fg-primary">
            Pin Editions to Best Sellers
          </h2>
        </div>

        <ul className="pd-admin-scroll min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
          {unpinned.length === 0 ? (
            <li className="rounded-xl border border-dashed border-white/15 p-6 text-center text-xs text-fg-muted">
              Every catalog variant is currently pinned as a Best Seller.
            </li>
          ) : (
            unpinned.map(({ family, variant }) => (
              <li
                key={variant.sku}
                className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-2.5"
              >
                <ProductVisual
                  src={variant.images.front}
                  alt={variant.images.frontAlt}
                  swatchHex={variant.swatchHex}
                  overline={family.overline}
                  size="thumb"
                  className="h-10 w-10 shrink-0 rounded-lg bg-white/[0.04] p-0.5"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-xs font-semibold text-fg-primary">
                    {family.name}
                  </p>
                  <p className="tabular-nums-mono truncate text-[10px] text-fg-muted">
                    {variant.editionLabel} · {variant.sku} · {formatUsd(variant.priceCents)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleBestSeller(variant.sku);
                    onFeedback(`Pinned ${variant.sku} to Best Sellers.`);
                  }}
                  className={ADMIN_BTN_SECONDARY}
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  <span>Pin</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
