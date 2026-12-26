import { useState } from 'react';
import { getContrastRatio } from '../../lib/contrast.ts';

interface MaterialSwatch {
  name: string;
  hex: string;
}

const HIDE_SWATCHES: readonly MaterialSwatch[] = [
  { name: 'Smoked Umber', hex: '#4E3A2F' },
  { name: 'Oxblood', hex: '#622B31' },
  { name: 'Raw Parchment', hex: '#E8DFD1' },
  { name: 'Slate Cobalt', hex: '#334A6B' },
  { name: 'Moss Calf', hex: '#3F5447' },
  { name: 'Graphite', hex: '#3B3E45' },
];

const EDGE_SWATCHES: readonly MaterialSwatch[] = [
  { name: 'Obsidian Ink', hex: '#161719' },
  { name: 'Limestone', hex: '#F0EDE6' },
  { name: 'Saddle Walnut', hex: '#8F5D37' },
  { name: 'Signal Amber', hex: '#D97E3A' },
  { name: 'Raw Chalk', hex: '#E5E5DF' },
];

const HARDWARE_SWATCHES: readonly MaterialSwatch[] = [
  { name: 'Brushed Brass', hex: '#B8935E' },
  { name: 'Matte Gunmetal', hex: '#4A4E57' },
  { name: 'Satin Steel', hex: '#CFD4DC' },
  { name: 'Black PVD', hex: '#1D2026' },
];

function getWcagGrade(ratio: number): { label: string; passing: boolean } {
  if (ratio >= 7) {
    return { label: 'AAA', passing: true };
  }
  if (ratio >= 4.5) {
    return { label: 'AA Normal', passing: true };
  }
  if (ratio >= 3) {
    return { label: 'AA Large', passing: true };
  }
  return { label: 'Low Contrast', passing: false };
}

export function ColorwayMixer() {
  const [hideHex, setHideHex] = useState(HIDE_SWATCHES[0]?.hex ?? '#4E3A2F');
  const [edgeHex, setEdgeHex] = useState(EDGE_SWATCHES[1]?.hex ?? '#F0EDE6');
  const [hardwareHex, setHardwareHex] = useState(HARDWARE_SWATCHES[0]?.hex ?? '#B8935E');

  const edgeVsHide = getContrastRatio(edgeHex, hideHex);
  const hardwareVsHide = getContrastRatio(hardwareHex, hideHex);
  const edgeGrade = getWcagGrade(edgeVsHide);
  const hwGrade = getWcagGrade(hardwareVsHide);

  return (
    <section
      id="tool-mixer"
      aria-labelledby="tool-mixer-heading"
      className="pd-admin-scroll max-h-[calc(100dvh-10.5rem)] scroll-mt-24 overflow-y-auto rounded-card border border-[var(--border-hairline)] bg-[#191c21]/90 p-4 sm:p-6"
    >
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-1 sm:mb-3">
        <div>
          <p className="tabular-nums-mono hidden text-[10px] tracking-[0.2em] text-brass uppercase sm:block">
            Instrument 02
          </p>
          <h2 id="tool-mixer-heading" className="font-display text-lg font-bold text-fg-primary sm:mt-0.5 sm:text-2xl">
            Colorway Contrast Mixer
          </h2>
        </div>
        <p className="tabular-nums-mono hidden text-[10px] tracking-[0.14em] text-fg-muted uppercase sm:block">
          Live WCAG 2.1 Ratio
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12">
        {/* Original vector leather specimen preview */}
        <div className="grid grid-cols-[120px_1fr] items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[#121418] p-2.5 sm:flex sm:flex-col sm:justify-center sm:p-4 lg:col-span-5">
          <svg
            viewBox="0 0 360 220"
            className="w-full max-w-[120px] sm:max-w-[235px]"
            role="img"
            aria-label={`Leather specimen preview with hide ${hideHex}, edge paint ${edgeHex}, and hardware ${hardwareHex}`}
          >
            {/* Base wallet/sleeve body */}
            <rect x="28" y="32" width="304" height="156" rx="18" fill={hideHex} />
            {/* Painted border edge highlight */}
            <rect
              x="28"
              y="32"
              width="304"
              height="156"
              rx="18"
              fill="none"
              stroke={edgeHex}
              strokeWidth="4"
            />
            {/* Radius extraction notch */}
            <path
              d="M 140 32 C 152 68, 208 68, 220 32"
              fill="#121418"
              stroke={edgeHex}
              strokeWidth="3"
            />
            {/* Saddle stitch track */}
            <rect
              x="44"
              y="48"
              width="272"
              height="124"
              rx="12"
              fill="none"
              stroke={edgeHex}
              strokeWidth="1.8"
              strokeDasharray="6 5"
              opacity="0.88"
            />
            {/* Machined Chicago screw hardware stud */}
            <circle cx="82" cy="146" r="14" fill={hardwareHex} stroke="#121418" strokeWidth="1.5" />
            <line x1="72" y1="146" x2="92" y2="146" stroke="#121418" strokeWidth="2.5" strokeLinecap="round" />
            {/* Minimal mono spec stamp */}
            <text
              x="298"
              y="151"
              textAnchor="end"
              fill={edgeHex}
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              letterSpacing="2"
            >
              SPECIMEN
            </text>
          </svg>

          <div className="grid w-full grid-cols-2 gap-2 sm:mt-3 sm:gap-2.5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[#191c22] p-2 sm:p-2.5">
              <p className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase sm:text-[10px] sm:tracking-[0.14em]">
                Edge vs Hide
              </p>
              <p
                data-testid="mixer-edge-ratio"
                className="tabular-nums-mono mt-0.5 text-sm font-semibold text-fg-primary sm:text-lg"
              >
                {edgeVsHide.toFixed(2)}:1
              </p>
              <p className={`text-[9px] font-medium sm:text-[10px] ${edgeGrade.passing ? 'text-emerald-300' : 'text-amber-300'}`}>
                {edgeGrade.label}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[#191c22] p-2 sm:p-2.5">
              <p className="tabular-nums-mono text-[9px] tracking-[0.12em] text-fg-muted uppercase sm:text-[10px] sm:tracking-[0.14em]">
                HW vs Hide
              </p>
              <p
                data-testid="mixer-hw-ratio"
                className="tabular-nums-mono mt-0.5 text-sm font-semibold text-fg-primary sm:text-lg"
              >
                {hardwareVsHide.toFixed(2)}:1
              </p>
              <p className={`text-[9px] font-medium sm:text-[10px] ${hwGrade.passing ? 'text-emerald-300' : 'text-amber-300'}`}>
                {hwGrade.label}
              </p>
            </div>
          </div>
        </div>

        {/* Swatch & native color controls */}
        <div className="space-y-2 sm:space-y-3 lg:col-span-7">
          <SwatchGroup
            label="Hide Surface"
            selectedHex={hideHex}
            swatches={HIDE_SWATCHES}
            onSelect={setHideHex}
            inputId="mixer-hide-color"
          />
          <SwatchGroup
            label="Edge Paint & Thread"
            selectedHex={edgeHex}
            swatches={EDGE_SWATCHES}
            onSelect={setEdgeHex}
            inputId="mixer-edge-color"
          />
          <SwatchGroup
            label="Hardware Finish"
            selectedHex={hardwareHex}
            swatches={HARDWARE_SWATCHES}
            onSelect={setHardwareHex}
            inputId="mixer-hardware-color"
          />
        </div>
      </div>
    </section>
  );
}

interface SwatchGroupProps {
  label: string;
  selectedHex: string;
  swatches: readonly MaterialSwatch[];
  onSelect: (hex: string) => void;
  inputId: string;
}

function SwatchGroup({ label, selectedHex, swatches, onSelect, inputId }: SwatchGroupProps) {
  return (
    <fieldset className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <legend className="tabular-nums-mono text-[10px] tracking-[0.16em] text-fg-secondary uppercase">
          {label}
        </legend>
        <label htmlFor={inputId} className="inline-flex cursor-pointer items-center gap-2">
          <span className="tabular-nums-mono text-[10px] text-fg-muted uppercase">
            {selectedHex}
          </span>
          <input
            id={inputId}
            type="color"
            value={selectedHex}
            onChange={(event) => onSelect(event.target.value.toUpperCase())}
            className="h-6 w-6 cursor-pointer rounded border border-[var(--border-pill)] bg-transparent"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-1 sm:gap-1.5">
        {swatches.map((swatch) => {
          const isSelected = swatch.hex.toUpperCase() === selectedHex.toUpperCase();
          return (
            <button
              key={swatch.name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(swatch.hex)}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-pill border px-3 text-[11px] transition-colors sm:min-h-10 sm:px-3.5 sm:text-xs ${
                isSelected
                  ? 'border-brass bg-white/10 font-medium text-fg-primary'
                  : 'border-[var(--border-pill)] bg-[#14161a] text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full border border-white/25"
                style={{ backgroundColor: swatch.hex }}
              />
              <span>{swatch.name}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
