export type LabToolId = 'rankings' | 'mixer' | 'patina' | 'acoustic' | 'terminal';

export const LAB_TOOLS: readonly { id: LabToolId; code: string; label: string }[] = [
  { id: 'rankings', code: '01', label: 'Best Sellers' },
  { id: 'mixer', code: '02', label: 'Contrast' },
  { id: 'patina', code: '03', label: 'Patina' },
  { id: 'acoustic', code: '04', label: 'Signal' },
  { id: 'terminal', code: '05', label: 'Terminal' },
];

interface LabHeroProps {
  activeTool: LabToolId;
  showWorkstation: boolean;
  onSelectTool: (tool: LabToolId) => void;
  onToggleWorkstation: () => void;
}

export function LabHero({
  activeTool,
  showWorkstation,
  onSelectTool,
  onToggleWorkstation,
}: LabHeroProps) {
  return (
    <header className="flex flex-col gap-2 pb-1 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-0.5">
        <p className="tabular-nums-mono whitespace-nowrap text-[10px] tracking-[0.22em] text-[#F5EFE6]/65 uppercase">
          PESKY DUST · BESTSELLERS
        </p>
        <h1 className="font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#F5EFE6] sm:text-4xl lg:text-[2.6rem]">
          Under <span className="text-[#F08A42]">analysis.</span>
        </h1>
      </div>

      <div
        role="tablist"
        aria-label="Bestsellers analysis instruments"
        className="flex shrink-0 flex-wrap gap-1.5 lg:flex-nowrap"
      >
        <button
          type="button"
          onClick={onToggleWorkstation}
          aria-pressed={showWorkstation}
          className={`tabular-nums-mono inline-flex min-h-9 items-center rounded-pill border px-3 text-[10px] tracking-[0.13em] uppercase transition-colors ${
            showWorkstation
              ? 'border-transparent bg-[#F08A42] font-semibold text-[#1A110C]'
              : 'border-white/20 bg-white/[0.05] text-[#F5EFE6]/75 hover:border-[#F08A42] hover:text-[#F5EFE6]'
          }`}
        >
          Console
        </button>

        {LAB_TOOLS.map((item) => {
          const isSelected = !showWorkstation && item.id === activeTool;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectTool(item.id)}
              className={`tabular-nums-mono inline-flex min-h-9 items-center gap-1.5 rounded-pill border px-2.5 text-[10px] tracking-[0.12em] uppercase transition-colors sm:px-3 ${
                isSelected
                  ? 'border-transparent bg-[#F5EFE6] font-semibold text-[#1A110C]'
                  : 'border-white/20 bg-white/[0.05] text-[#F5EFE6]/75 hover:border-[#F08A42] hover:text-[#F5EFE6]'
              }`}
            >
              <span className={isSelected ? 'text-[#B45E21]' : 'text-[#F08A42]'}>{item.code}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
