import { useMemo, useState } from 'react';
import { ExternalLink, Plus, Save, Star, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import type { CategoryId, ProductFamily, ProductVariant } from '../../data/types.ts';
import { formatUsd } from '../../lib/format.ts';
import { useCms } from '../../state/cmsStore.tsx';
import { ProductVisual } from '../ui/ProductVisual.tsx';
import {
  ADMIN_BTN_DANGER,
  ADMIN_BTN_PRIMARY,
  ADMIN_BTN_SECONDARY,
  ADMIN_INPUT_CLS,
  ADMIN_LABEL_CLS,
  ADMIN_TEXTAREA_CLS,
  BUNDLED_PRODUCT_IMAGES,
  slugify,
} from './adminStyles.ts';

function cloneFamily(family: ProductFamily): ProductFamily {
  return {
    ...family,
    attributeChips: [...family.attributeChips],
    specs: family.specs.map((spec) => ({ ...spec })),
    careNotes: [...family.careNotes],
    variants: family.variants.map((variant) => ({
      ...variant,
      images: { ...variant.images },
      theme: { ...variant.theme },
    })),
  };
}

function createBlankVariant(index: number): ProductVariant {
  const num = String(index).padStart(2, '0');
  return {
    id: `edition-${num}`,
    sku: `PD-NEW-${Date.now().toString().slice(-3)}${num}`,
    editionLabel: 'Obsidian',
    swatchHex: '#3A3A3A',
    priceCents: 9500,
    images: {
      front: '/images/products/fold-wallet-smoked-umber-front.webp',
      frontAlt: 'Studio front photograph of new product edition',
    },
    theme: {
      bgCenter: '#2E3138',
      bgEdge: '#15171C',
      polarity: 'dark',
      accentCta: '#B8935E',
      accentCtaInk: '#161719',
    },
    shortNote: 'Limited studio demo edition.',
    inStockDemo: true,
    isBestSeller: false,
  };
}

function createBlankFamily(): ProductFamily {
  const suffix = Date.now().toString().slice(-4);
  return {
    slug: `studio-object-${suffix}`,
    category: 'objects',
    overline: 'New Edition',
    name: 'Studio Object',
    watermark: 'OBJECT',
    tagline: 'Minimal everyday companion designed for quiet durability.',
    description:
      'Fictional demo entry added inside the local PESKY DUST Admin Panel. Update every field and save to see it live across Showcase, PDP, and Search.',
    attributeChips: ['Limited Run', 'Demo Item', 'Studio Finish'],
    dimensions: '100 × 65 × 12 mm',
    materialSummary: 'Vegetable-tanned leather & brushed solid brass',
    craftQuote: 'Cut to proportion, finished by hand.',
    specs: [
      { label: 'Finish', value: 'Matte wax seal' },
      { label: 'Weight', value: '48 g' },
    ],
    careNotes: ['Wipe clean with a dry cotton cloth.'],
    shippingNote: 'Simulated demo item — zero payment or shipping fulfillment.',
    variants: [createBlankVariant(1)],
  };
}

export function AdminProductsTab({ onFeedback }: { onFeedback: (msg: string) => void }) {
  const { products, categories, bestSellerSkus, upsertProduct, deleteProduct, toggleBestSeller } =
    useCms();

  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string>(products[0]?.slug ?? '');
  const [isNew, setIsNew] = useState(false);
  const [draft, setDraft] = useState<ProductFamily>(() =>
    products[0] ? cloneFamily(products[0]) : createBlankFamily(),
  );
  const [chipsText, setChipsText] = useState(() => (products[0]?.attributeChips ?? []).join(', '));
  const [careText, setCareText] = useState(() => (products[0]?.careNotes ?? []).join('\n'));
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.slug.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.variants.some(
          (v) => v.sku.toLowerCase().includes(q) || v.editionLabel.toLowerCase().includes(q),
        ),
    );
  }, [products, query]);

  function selectFamily(family: ProductFamily) {
    setIsNew(false);
    setConfirmDelete(false);
    setSelectedSlug(family.slug);
    setDraft(cloneFamily(family));
    setChipsText(family.attributeChips.join(', '));
    setCareText(family.careNotes.join('\n'));
    setActiveVariantIdx(0);
  }

  function startNewFamily() {
    const blank = createBlankFamily();
    setIsNew(true);
    setConfirmDelete(false);
    setSelectedSlug(blank.slug);
    setDraft(blank);
    setChipsText(blank.attributeChips.join(', '));
    setCareText(blank.careNotes.join('\n'));
    setActiveVariantIdx(0);
  }

  function updateVariant(idx: number, patch: Partial<ProductVariant>) {
    setDraft((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) => (i === idx ? { ...v, ...patch } : v)),
    }));
  }

  function addVariant() {
    const nextIdx = draft.variants.length;
    setDraft((prev) => ({
      ...prev,
      variants: [...prev.variants, createBlankVariant(nextIdx + 1)],
    }));
    setActiveVariantIdx(nextIdx);
  }

  function removeVariant(idx: number) {
    if (draft.variants.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== idx),
    }));
    setActiveVariantIdx((curr) => Math.max(0, curr >= idx ? curr - 1 : curr));
  }

  function handleSave() {
    const safeName = draft.name.trim();
    const safeSlug = slugify(draft.slug || safeName);
    if (!safeName || !safeSlug) {
      onFeedback('Product name and slug are required.');
      return;
    }

    const sanitizedVariants = draft.variants.map((variant, idx) => ({
      ...variant,
      id: slugify(variant.id || variant.editionLabel || `v-${idx + 1}`),
      sku: variant.sku.trim().toUpperCase() || `PD-CUSTOM-${idx + 1}`,
      editionLabel: variant.editionLabel.trim() || `Edition ${idx + 1}`,
      priceCents: Math.max(100, Math.round(variant.priceCents)),
    }));

    const payload: ProductFamily = {
      ...draft,
      name: safeName,
      slug: safeSlug,
      watermark: (draft.watermark.trim() || safeName).toUpperCase(),
      attributeChips: chipsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      careNotes: careText
        .split('\n')
        .map((c) => c.trim())
        .filter(Boolean),
      variants: sanitizedVariants,
    };

    upsertProduct(payload, isNew ? undefined : selectedSlug);
    setSelectedSlug(payload.slug);
    setIsNew(false);
    setDraft(cloneFamily(payload));
    onFeedback(`Saved "${payload.name}" (${payload.variants.length} SKU${payload.variants.length === 1 ? '' : 's'}).`);
  }

  function handleDelete() {
    if (products.length <= 1) {
      onFeedback('Keep at least one product family in the catalog.');
      return;
    }
    const targetName = draft.name;
    deleteProduct(selectedSlug);
    const remaining = products.find((p) => p.slug !== selectedSlug);
    if (remaining) {
      selectFamily(remaining);
    }
    setConfirmDelete(false);
    onFeedback(`Deleted "${targetName}".`);
  }

  const activeVariant = draft.variants[activeVariantIdx] ?? draft.variants[0];

  return (
    <div className="grid h-full min-h-0 grid-cols-1 grid-rows-[auto_1fr] gap-2.5 lg:grid-cols-[260px_1fr] lg:grid-rows-1 lg:gap-3">
      {/* Left Family List */}
      <aside className="flex max-h-40 min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14161b] lg:max-h-none">
        <div className="space-y-2 border-b border-white/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
              Families ({products.length})
            </span>
            <button type="button" onClick={startNewFamily} className={ADMIN_BTN_PRIMARY}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, slug, SKU..."
            aria-label="Search product families"
            className={ADMIN_INPUT_CLS}
          />
        </div>

        <ul className="pd-admin-scroll min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2">
          {filtered.map((family) => {
            const selected = !isNew && family.slug === selectedSlug;
            const firstVariant = family.variants[0];
            const hasStar = family.variants.some((v) => bestSellerSkus.includes(v.sku));
            return (
              <li key={family.slug}>
                <button
                  type="button"
                  onClick={() => selectFamily(family)}
                  className={`flex w-full items-center gap-2.5 rounded-xl border p-2 text-left transition-colors ${
                    selected
                      ? 'border-brass bg-[#21242c]'
                      : 'border-white/8 bg-white/[0.02] hover:border-white/25'
                  }`}
                >
                  {firstVariant && (
                    <ProductVisual
                      src={firstVariant.images.front}
                      alt={firstVariant.images.frontAlt}
                      swatchHex={firstVariant.swatchHex}
                      overline={family.overline}
                      size="thumb"
                      className="h-10 w-10 shrink-0 rounded-lg bg-white/[0.04] p-0.5"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="truncate font-display text-xs font-semibold text-fg-primary">
                        {family.name}
                      </span>
                      {hasStar && (
                        <Star className="h-3 w-3 shrink-0 fill-brass text-brass" aria-hidden="true" />
                      )}
                    </div>
                    <p className="tabular-nums-mono truncate text-[10px] text-fg-muted">
                      {family.variants.length} SKU{family.variants.length === 1 ? '' : 's'} ·{' '}
                      {firstVariant ? formatUsd(firstVariant.priceCents) : '—'}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Right Family & Variant Editor */}
      <div className="pd-admin-scroll flex min-h-0 flex-col gap-4 overflow-y-auto rounded-2xl border border-white/10 bg-[#14161b] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="tabular-nums-mono text-[10px] tracking-[0.18em] text-brass uppercase">
              {isNew ? 'Creating New Product Family' : `Editing · /shop/${selectedSlug}`}
            </p>
            <h2 className="font-display text-lg font-bold text-fg-primary">
              {draft.name || 'Untitled Object'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isNew && (
              <Link to={`/shop/${selectedSlug}`} className={ADMIN_BTN_SECONDARY}>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                <span>View PDP</span>
              </Link>
            )}
            {!isNew && (
              confirmDelete ? (
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={handleDelete} className={ADMIN_BTN_DANGER}>
                    Confirm Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className={ADMIN_BTN_SECONDARY}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  disabled={products.length <= 1}
                  className={ADMIN_BTN_DANGER}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              )
            )}
            <button type="button" onClick={handleSave} className={ADMIN_BTN_PRIMARY}>
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Product</span>
            </button>
          </div>
        </div>

        {/* Family Metadata */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="adm-prod-name" className={ADMIN_LABEL_CLS}>
              Product Name
            </label>
            <input
              id="adm-prod-name"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-slug" className={ADMIN_LABEL_CLS}>
              URL Slug
            </label>
            <input
              id="adm-prod-slug"
              value={draft.slug}
              onChange={(e) => setDraft({ ...draft, slug: slugify(e.target.value) })}
              className={`${ADMIN_INPUT_CLS} font-mono`}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-cat" className={ADMIN_LABEL_CLS}>
              Category
            </label>
            <select
              id="adm-prod-cat"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value as CategoryId })}
              className={ADMIN_INPUT_CLS}
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="adm-prod-over" className={ADMIN_LABEL_CLS}>
              Overline
            </label>
            <input
              id="adm-prod-over"
              value={draft.overline}
              onChange={(e) => setDraft({ ...draft, overline: e.target.value })}
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-wm" className={ADMIN_LABEL_CLS}>
              Stage Watermark
            </label>
            <input
              id="adm-prod-wm"
              value={draft.watermark}
              onChange={(e) => setDraft({ ...draft, watermark: e.target.value })}
              className={`${ADMIN_INPUT_CLS} uppercase`}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-dim" className={ADMIN_LABEL_CLS}>
              Dimensions
            </label>
            <input
              id="adm-prod-dim"
              value={draft.dimensions}
              onChange={(e) => setDraft({ ...draft, dimensions: e.target.value })}
              className={ADMIN_INPUT_CLS}
            />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="adm-prod-tagline" className={ADMIN_LABEL_CLS}>
              Tagline
            </label>
            <input
              id="adm-prod-tagline"
              value={draft.tagline}
              onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-chips" className={ADMIN_LABEL_CLS}>
              Attribute Chips (comma-separated)
            </label>
            <input
              id="adm-prod-chips"
              value={chipsText}
              onChange={(e) => setChipsText(e.target.value)}
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="adm-prod-desc" className={ADMIN_LABEL_CLS}>
              Description
            </label>
            <textarea
              id="adm-prod-desc"
              rows={2}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className={ADMIN_TEXTAREA_CLS}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-mat" className={ADMIN_LABEL_CLS}>
              Material Summary
            </label>
            <input
              id="adm-prod-mat"
              value={draft.materialSummary}
              onChange={(e) => setDraft({ ...draft, materialSummary: e.target.value })}
              className={ADMIN_INPUT_CLS}
            />
          </div>
          <div>
            <label htmlFor="adm-prod-care" className={ADMIN_LABEL_CLS}>
              Care Notes (one per line)
            </label>
            <textarea
              id="adm-prod-care"
              rows={2}
              value={careText}
              onChange={(e) => setCareText(e.target.value)}
              className={ADMIN_TEXTAREA_CLS}
            />
          </div>
        </section>

        {/* Variant SKUs Manager */}
        <section className="space-y-3 rounded-2xl border border-white/10 bg-[#191c22] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="tabular-nums-mono mr-1 text-[10px] tracking-[0.16em] text-brass uppercase">
                Variant SKUs ({draft.variants.length})
              </span>
              {draft.variants.map((variant, idx) => (
                <button
                  key={`${variant.sku}-${idx}`}
                  type="button"
                  onClick={() => setActiveVariantIdx(idx)}
                  className={`tabular-nums-mono inline-flex min-h-8 items-center gap-1.5 rounded-pill border px-2.5 text-[10px] tracking-[0.1em] uppercase transition-colors ${
                    idx === activeVariantIdx
                      ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                      : 'border-white/15 text-fg-secondary hover:border-white/35'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: variant.swatchHex }}
                    aria-hidden="true"
                  />
                  <span>{variant.editionLabel}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={addVariant} className={ADMIN_BTN_SECONDARY}>
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>Add Variant</span>
            </button>
          </div>

          {activeVariant && (
            <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="adm-var-label" className={ADMIN_LABEL_CLS}>
                  Edition Label
                </label>
                <input
                  id="adm-var-label"
                  value={activeVariant.editionLabel}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      editionLabel: e.target.value,
                      id: slugify(e.target.value) || activeVariant.id,
                    })
                  }
                  className={ADMIN_INPUT_CLS}
                />
              </div>
              <div>
                <label htmlFor="adm-var-sku" className={ADMIN_LABEL_CLS}>
                  SKU Code
                </label>
                <input
                  id="adm-var-sku"
                  value={activeVariant.sku}
                  onChange={(e) => updateVariant(activeVariantIdx, { sku: e.target.value })}
                  className={`${ADMIN_INPUT_CLS} font-mono uppercase`}
                />
              </div>
              <div>
                <label htmlFor="adm-var-price" className={ADMIN_LABEL_CLS}>
                  Demo Price (USD)
                </label>
                <input
                  id="adm-var-price"
                  type="number"
                  min={1}
                  step={1}
                  value={Math.round(activeVariant.priceCents / 100)}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      priceCents: Math.max(1, Number(e.target.value) || 0) * 100,
                    })
                  }
                  className={`${ADMIN_INPUT_CLS} tabular-nums-mono`}
                />
              </div>
              <div>
                <label htmlFor="adm-var-pol" className={ADMIN_LABEL_CLS}>
                  Stage Polarity
                </label>
                <select
                  id="adm-var-pol"
                  value={activeVariant.theme.polarity}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      theme: {
                        ...activeVariant.theme,
                        polarity: e.target.value as 'dark' | 'light',
                      },
                    })
                  }
                  className={ADMIN_INPUT_CLS}
                >
                  <option value="dark">Dark (Light Ink)</option>
                  <option value="light">Light (Dark Ink)</option>
                </select>
              </div>

              <div>
                <label htmlFor="adm-var-swatch" className={ADMIN_LABEL_CLS}>
                  Swatch Hex
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="adm-var-swatch"
                    value={activeVariant.swatchHex}
                    onChange={(e) => updateVariant(activeVariantIdx, { swatchHex: e.target.value })}
                    className={`${ADMIN_INPUT_CLS} font-mono`}
                  />
                  <input
                    type="color"
                    aria-label="Pick swatch color"
                    value={/^#[0-9a-f]{6}$/i.test(activeVariant.swatchHex) ? activeVariant.swatchHex : '#333333'}
                    onChange={(e) => updateVariant(activeVariantIdx, { swatchHex: e.target.value })}
                    className="h-9 w-10 shrink-0 cursor-pointer rounded-lg border border-white/15 bg-transparent p-0.5"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-var-bgc" className={ADMIN_LABEL_CLS}>
                  Bg Center Hex
                </label>
                <input
                  id="adm-var-bgc"
                  value={activeVariant.theme.bgCenter}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      theme: { ...activeVariant.theme, bgCenter: e.target.value },
                    })
                  }
                  className={`${ADMIN_INPUT_CLS} font-mono`}
                />
              </div>

              <div>
                <label htmlFor="adm-var-bge" className={ADMIN_LABEL_CLS}>
                  Bg Edge Hex
                </label>
                <input
                  id="adm-var-bge"
                  value={activeVariant.theme.bgEdge}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      theme: { ...activeVariant.theme, bgEdge: e.target.value },
                    })
                  }
                  className={`${ADMIN_INPUT_CLS} font-mono`}
                />
              </div>

              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const nextVal = !(activeVariant.isBestSeller ?? bestSellerSkus.includes(activeVariant.sku));
                    updateVariant(activeVariantIdx, { isBestSeller: nextVal });
                    if (!isNew && products.some((p) => p.variants.some((v) => v.sku === activeVariant.sku))) {
                      toggleBestSeller(activeVariant.sku);
                    }
                  }}
                  aria-pressed={activeVariant.isBestSeller ?? bestSellerSkus.includes(activeVariant.sku)}
                  className={`${
                    activeVariant.isBestSeller ?? bestSellerSkus.includes(activeVariant.sku)
                      ? ADMIN_BTN_PRIMARY
                      : ADMIN_BTN_SECONDARY
                  } flex-1`}
                >
                  <Star className="h-3 w-3" aria-hidden="true" />
                  <span>Best Seller</span>
                </button>
                {draft.variants.length > 1 && (
                  <button
                    type="button"
                    aria-label="Remove variant"
                    onClick={() => removeVariant(activeVariantIdx)}
                    className={ADMIN_BTN_DANGER}
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="adm-var-front" className={ADMIN_LABEL_CLS}>
                  Front Image Path / URL
                </label>
                <input
                  id="adm-var-front"
                  list="bundled-product-images"
                  value={activeVariant.images.front}
                  onChange={(e) =>
                    updateVariant(activeVariantIdx, {
                      images: { ...activeVariant.images, front: e.target.value },
                    })
                  }
                  className={`${ADMIN_INPUT_CLS} font-mono`}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="adm-var-back" className={ADMIN_LABEL_CLS}>
                  Back Image Path / URL (Optional)
                </label>
                <input
                  id="adm-var-back"
                  list="bundled-product-images"
                  value={activeVariant.images.back ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const { back: _prevBack, ...restImages } = activeVariant.images;
                    void _prevBack;
                    updateVariant(activeVariantIdx, {
                      images: val ? { ...restImages, back: val } : restImages,
                    });
                  }}
                  className={`${ADMIN_INPUT_CLS} font-mono`}
                />
              </div>
              <datalist id="bundled-product-images">
                {BUNDLED_PRODUCT_IMAGES.map((path) => (
                  <option key={path} value={path} />
                ))}
              </datalist>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
