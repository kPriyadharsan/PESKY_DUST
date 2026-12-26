export type LabToolId = 'mixer' | 'patina' | 'acoustic' | 'terminal';

export const LAB_TOOLS: readonly { id: LabToolId; code: string; label: string }[] = [
  { id: 'mixer', code: '01', label: 'Contrast Mixer' },
  { id: 'patina', code: '02', label: 'Patina Timeline' },
  { id: 'acoustic', code: '03', label: 'Acoustic Bench' },
  { id: 'terminal', code: '04', label: 'Bench Terminal' },
];

interface LabHeroProps {
  activeTool: LabToolId;
  onSelectTool: (tool: LabToolId) => void;
}

export function LabHero({ activeTool, onSelectTool }: LabHeroProps) {
  return (
    <header className="flex flex-col gap-2 pb-1 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-0.5">
        <p className="tabular-nums-mono whitespace-nowrap text-[10px] tracking-[0.2em] text-brass uppercase">
          05 · Studio Lab · Interactive Workbench
        </p>
        <h1 className="font-display text-2xl leading-[1] font-bold tracking-[-0.025em] text-fg-primary sm:text-3xl lg:text-[2.25rem]">
          Material &amp; Signal Instruments.
        </h1>
      </div>

      <div
        role="tablist"
        aria-label="Studio Lab instruments"
        className="flex shrink-0 flex-wrap gap-1.5 lg:flex-nowrap"
      >
        {LAB_TOOLS.map((item) => {
          const isSelected = item.id === activeTool;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectTool(item.id)}
              className={`tabular-nums-mono inline-flex min-h-9 items-center gap-1.5 rounded-pill border px-3 text-[10px] tracking-[0.13em] uppercase transition-colors ${
                isSelected
                  ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                  : 'border-[var(--border-pill)] bg-[var(--surface-pill)] text-fg-secondary hover:border-brass hover:text-fg-primary'
              }`}
            >
              <span className={isSelected ? 'text-[#8C6735]' : 'text-brass'}>{item.code}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
