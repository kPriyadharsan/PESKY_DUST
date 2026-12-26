const BENCH_LINKS = [
  { href: '#tool-mixer', code: '01', label: 'Contrast Mixer' },
  { href: '#tool-patina', code: '02', label: 'Patina Timeline' },
  { href: '#tool-acoustic', code: '03', label: 'Acoustic Bench' },
  { href: '#tool-terminal', code: '04', label: 'Bench Terminal' },
] as const;

export function LabHero() {
  return (
    <header className="space-y-6 pb-10">
      <div className="max-w-3xl space-y-4">
        <p className="tabular-nums-mono text-[11px] tracking-[0.22em] text-brass uppercase">
          05 · Studio Lab · Interactive Workbench
        </p>
        <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-fg-primary sm:text-5xl md:text-6xl">
          Material &amp; Signal Instruments.
        </h1>
        <p className="max-w-[54ch] text-sm leading-relaxed text-fg-secondary sm:text-base">
          Four client-side experiments for pairing leather tones, previewing illustrative surface
          aging, synthesizing quiet bench tones in Web Audio, and querying our deterministic catalog
          terminal.
        </p>
      </div>

      <nav aria-label="Studio Lab instruments" className="flex flex-wrap gap-2">
        {BENCH_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="tabular-nums-mono inline-flex min-h-11 items-center gap-2 rounded-pill border border-[var(--border-pill)] bg-[var(--surface-pill)] px-4 text-[11px] tracking-[0.14em] text-fg-secondary uppercase transition-colors hover:border-brass hover:text-fg-primary"
          >
            <span className="text-brass">{item.code}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
