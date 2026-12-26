import { useState } from 'react';
import type { ProductFamily, ProductVariant } from '../../data/types.ts';

type DetailTabId = 'info' | 'care' | 'shipping';

const DETAIL_TABS: readonly { id: DetailTabId; label: string }[] = [
  { id: 'info', label: 'Information' },
  { id: 'care', label: 'Materials & Care' },
  { id: 'shipping', label: 'Demo Shipping' },
];

interface PdpDetailsPanelProps {
  family: ProductFamily;
  variant: ProductVariant;
}

export function PdpDetailsPanel({ family, variant }: PdpDetailsPanelProps) {
  const [activeTab, setActiveTab] = useState<DetailTabId>('info');

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const currentIndex = DETAIL_TABS.findIndex((tab) => tab.id === activeTab);
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = DETAIL_TABS[(currentIndex + delta + DETAIL_TABS.length) % DETAIL_TABS.length];
    if (nextTab) {
      setActiveTab(nextTab.id);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-fg-muted uppercase">
          Product Details · {variant.sku}
        </p>
        <h1 className="mt-1.5 font-display text-2xl leading-tight font-bold tracking-[-0.02em] text-fg-primary uppercase sm:text-3xl">
          {family.name}{' '}
          <span className="font-serif text-2xl font-normal tracking-normal text-fg-secondary normal-case italic">
            {variant.editionLabel} Edition
          </span>
        </h1>
      </div>

      <div
        role="tablist"
        aria-label="Product specification tabs"
        onKeyDown={handleTabKeyDown}
        className="flex flex-wrap gap-2"
      >
        {DETAIL_TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`pdp-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`pdp-panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-10 items-center rounded-pill border px-4 text-xs font-medium transition-colors ${
                selected
                  ? 'border-transparent bg-[var(--surface-pill-active)] font-semibold text-[var(--fg-pill-active)]'
                  : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-[var(--fg-primary)] hover:text-fg-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'info' && (
        <div
          id="pdp-panel-info"
          role="tabpanel"
          aria-labelledby="pdp-tab-info"
          className="space-y-4 text-sm text-fg-secondary"
        >
          <p className="max-w-[50ch] leading-relaxed">{family.description}</p>

          <dl className="grid grid-cols-1 gap-y-2 border-y border-[var(--border-hairline)] py-3.5 text-xs sm:grid-cols-[140px_1fr] sm:gap-x-4">
            {family.specs.map((spec) => (
              <div key={spec.label} className="contents">
                <dt className="font-medium text-fg-muted">{spec.label}</dt>
                <dd className="text-fg-primary sm:mt-0">{spec.value}</dd>
              </div>
            ))}
            <div className="contents">
              <dt className="font-medium text-fg-muted">Edition Note</dt>
              <dd className="text-fg-primary">{variant.shortNote}</dd>
            </div>
          </dl>
        </div>
      )}

      {activeTab === 'care' && (
        <div
          id="pdp-panel-care"
          role="tabpanel"
          aria-labelledby="pdp-tab-care"
          className="space-y-3 text-sm text-fg-secondary"
        >
          <p className="font-medium text-fg-primary">{family.materialSummary}</p>
          <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed">
            {family.careNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === 'shipping' && (
        <div
          id="pdp-panel-shipping"
          role="tabpanel"
          aria-labelledby="pdp-tab-shipping"
          className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-glass)] p-4 text-xs leading-relaxed text-fg-secondary"
        >
          <p className="font-semibold text-fg-primary">Fictional Storefront Disclosure</p>
          <p>{family.shippingNote}</p>
          <p>
            Adding items to the Demo Bag lets you preview local persistence and a simulated order
            summary without collecting any personal or payment data.
          </p>
        </div>
      )}
    </div>
  );
}
