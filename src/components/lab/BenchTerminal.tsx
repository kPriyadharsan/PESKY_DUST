import { useState } from 'react';
import { getAllShowcaseEntries, getVariantBySku } from '../../data/selectors.ts';
import { useCart } from '../../state/cartStore.tsx';
import { useCms } from '../../state/cmsStore.tsx';
import { formatUsd } from '../../lib/format.ts';

interface TerminalEntry {
  id: number;
  command: string;
  output: string;
}

const QUICK_COMMANDS = [
  'help',
  'bestsellers',
  'catalog',
  'materials',
  'polarity',
  'bag',
  'clear',
] as const;

export function BenchTerminal() {
  const { items, totalQuantity, subtotalCents } = useCart();
  const { products, categories, bestSellerSkus } = useCms();
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'boot',
      output:
        'PESKY DUST Studio Terminal v1.0 (local deterministic sandbox — zero shell access).\nType "help" or click any quick command below.',
    },
  ]);

  function evaluateCommand(raw: string): string | null {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) {
      return null;
    }

    switch (cmd) {
      case 'help':
        return 'Available commands: help · bestsellers · catalog · materials · polarity · patina · bag · clear';

      case 'bestsellers': {
        if (bestSellerSkus.length === 0) {
          return 'No Best Sellers pinned yet. Toggle editions inside /admin.';
        }
        const rows = bestSellerSkus
          .map((sku, idx) => {
            const match = getVariantBySku(sku, products);
            if (!match) return null;
            return `  #${String(idx + 1).padStart(2, '0')} ${match.variant.sku} — ${match.family.name} (${match.variant.editionLabel}) · ${formatUsd(match.variant.priceCents)}`;
          })
          .filter(Boolean);
        return `Pinned Best Sellers (${rows.length}):\n${rows.join('\n')}`;
      }

      case 'catalog': {
        const lines = categories.map(
          (cat) => `  - ${cat.label}: ${cat.familyCount} families / ${cat.skuCount} SKUs`,
        );
        return `Catalog totals: ${categories.length} categories · ${products.length} families · ${getAllShowcaseEntries(products).length} variant SKUs\n${lines.join('\n')}`;
      }

      case 'materials':
        return [
          'Material Index:',
          '  - Bridle & calf hides: drum-dyed vegetable tan, 3.38 mm waxed linen stitch',
          '  - Technical weave: 840D carbonate-coated nylon (PFC-free DWR)',
          '  - Hardware: C36000 bead-blasted solid brass & matte PVD stainless',
          '  - Textiles: 10 oz peached twill & 310 GSM organic combed cotton jersey',
        ].join('\n');

      case 'polarity': {
        const all = getAllShowcaseEntries(products);
        const dark = all.filter((entry) => entry.variant.theme.polarity === 'dark').length;
        const light = all.filter((entry) => entry.variant.theme.polarity === 'light').length;
        return `Theme polarity split across ${all.length} SKUs:\n  - dark:  ${dark} editions (light ink)\n  - light: ${light} editions (dark ink)`;
      }

      case 'patina':
        return 'Illustrative care note: Raw Parchment & Saddle Tan darken gently over years of contact. Wipe dry; balm sparingly 1–2× per year.';

      case 'bag': {
        if (items.length === 0) {
          return 'Demo bag is currently empty (0 items · $0).';
        }
        const rows = items.map(
          (item) => `  - ${item.sku} ${item.name} (${item.editionLabel}) × ${item.quantity} = ${formatUsd(item.lineTotalCents)}`,
        );
        return `Demo bag (${totalQuantity} items · subtotal ${formatUsd(subtotalCents)}):\n${rows.join('\n')}`;
      }

      default:
        return `Unknown command "${raw.trim()}". Try: ${QUICK_COMMANDS.join(', ')}.`;
    }
  }

  function runCommand(rawCommand: string) {
    const cleaned = rawCommand.trim();
    if (!cleaned) {
      return;
    }
    if (cleaned.toLowerCase() === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }
    const output = evaluateCommand(cleaned);
    if (output !== null) {
      setEntries((prev) => [
        ...prev,
        { id: Date.now() + prev.length, command: cleaned, output },
      ]);
    }
    setInput('');
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  return (
    <section
      id="tool-terminal"
      aria-labelledby="tool-terminal-heading"
      className="scroll-mt-24 rounded-card border border-[var(--border-hairline)] bg-[#191c21]/90 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="tabular-nums-mono text-[11px] tracking-[0.2em] text-brass uppercase">
            Instrument 05
          </p>
          <h2 id="tool-terminal-heading" className="mt-1 font-display text-2xl font-bold text-fg-primary sm:text-3xl">
            Bench Terminal
          </h2>
        </div>
        <p className="tabular-nums-mono text-[11px] tracking-[0.14em] text-fg-muted uppercase">
          Fictional CLI · Read-Only Sandbox
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0f1115]">
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-4 py-3">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="tabular-nums-mono inline-flex min-h-9 items-center rounded-pill border border-white/14 bg-white/[0.04] px-3 text-[11px] tracking-[0.12em] text-fg-secondary transition-colors hover:border-brass hover:text-fg-primary"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div
          role="log"
          aria-live="polite"
          data-testid="terminal-output"
          className="max-h-56 min-h-40 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5"
        >
          {entries.length === 0 ? (
            <p className="text-fg-muted">Log cleared. Enter a command such as "help".</p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p className="text-brass">
                  <span aria-hidden="true">pd&gt; </span>
                  {entry.command}
                </p>
                <pre className="whitespace-pre-wrap font-mono text-fg-secondary">
                  {entry.output}
                </pre>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
          <label htmlFor="bench-terminal-input" className="tabular-nums-mono text-xs text-brass">
            pd&gt;
          </label>
          <input
            id="bench-terminal-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Enter command (e.g. bestsellers, catalog, bag)..."
            autoComplete="off"
            className="min-h-10 flex-1 bg-transparent font-mono text-xs text-fg-primary placeholder:text-fg-muted focus:outline-none"
          />
          <button
            type="submit"
            className="tabular-nums-mono inline-flex min-h-10 items-center rounded-pill bg-brass px-4 text-[11px] font-semibold tracking-[0.14em] text-[#161719] uppercase transition-colors hover:bg-brass-hover"
          >
            Run
          </button>
        </form>
      </div>
    </section>
  );
}
