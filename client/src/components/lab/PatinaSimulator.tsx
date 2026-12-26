import { useState } from 'react';

interface PatinaPreset {
  name: string;
  rgbStart: readonly [number, number, number];
  rgbEnd: readonly [number, number, number];
  note: string;
}

const DEFAULT_PRESET: PatinaPreset = {
  name: 'Raw Parchment',
  rgbStart: [232, 223, 209],
  rgbEnd: [164, 114, 68],
  note: 'Undyed vegetable-tan warms noticeably toward amber honey under pocket heat and daylight.',
};

const PRESETS: readonly PatinaPreset[] = [
  DEFAULT_PRESET,
  {
    name: 'Saddle Tan',
    rgbStart: [143, 93, 55],
    rgbEnd: [84, 46, 24],
    note: 'Rich russet oils deepen toward dark chestnut along fold creases and stitched corners.',
  },
  {
    name: 'Smoked Umber',
    rgbStart: [78, 58, 47],
    rgbEnd: [42, 28, 22],
    note: 'Already dark hide develops subtle satin sheen rather than dramatic hue shifts.',
  },
];

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

export function PatinaSimulator() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [year, setYear] = useState(1.5);

  const preset = PRESETS[presetIndex] ?? DEFAULT_PRESET;
  const progress = Math.max(0, Math.min(1, year / 5));

  const r = lerpChannel(preset.rgbStart[0], preset.rgbEnd[0], progress);
  const g = lerpChannel(preset.rgbStart[1], preset.rgbEnd[1], progress);
  const b = lerpChannel(preset.rgbStart[2], preset.rgbEnd[2], progress);
  const currentRgb = `rgb(${r}, ${g}, ${b})`;
  const edgeBurnish = `rgb(${Math.max(12, r - 38)}, ${Math.max(10, g - 34)}, ${Math.max(8, b - 28)})`;
  const sheenOpacity = (0.06 + progress * 0.24).toFixed(2);

  return (
    <section
      id="tool-patina"
      aria-labelledby="tool-patina-heading"
      className="pd-admin-scroll max-h-[calc(100dvh-10.5rem)] scroll-mt-24 overflow-y-auto rounded-card border border-[var(--border-hairline)] bg-[#191c21]/90 p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="tabular-nums-mono text-[11px] tracking-[0.2em] text-brass uppercase">
            Instrument 03
          </p>
          <h2 id="tool-patina-heading" className="mt-1 font-display text-2xl font-bold text-fg-primary sm:text-3xl">
            Patina Timeline Simulator
          </h2>
        </div>
        <p className="tabular-nums-mono text-[11px] tracking-[0.14em] text-fg-muted uppercase">
          Year 0 → Year 5 (Illustrative)
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[#121418] p-4 sm:p-6 lg:col-span-5">
          <div
            data-testid="patina-swatch"
            className="relative flex h-32 w-full max-w-[260px] flex-col justify-between overflow-hidden rounded-2xl border-4 p-3.5 transition-colors duration-200 sm:h-44 sm:p-4"
            style={{
              backgroundColor: currentRgb,
              borderColor: edgeBurnish,
              boxShadow: `inset 0 18px 34px rgba(255,255,255,${sheenOpacity}), inset 0 -18px 30px rgba(0,0,0,0.28)`,
            }}
          >
            <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-white mix-blend-difference">
              <span>{preset.name}</span>
              <span className="tabular-nums-mono">YR {year.toFixed(1)}</span>
            </div>

            <div className="border-t border-dashed border-black/25 pt-2 text-[10px] tracking-[0.14em] uppercase text-white mix-blend-difference">
              Sheen Index {Math.round(progress * 100)}%
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((item, idx) => {
              const isSelected = idx === presetIndex;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setPresetIndex(idx)}
                  className={`inline-flex min-h-11 items-center rounded-pill border px-4 text-xs transition-colors ${
                    isSelected
                      ? 'border-transparent bg-fg-primary font-semibold text-[#161719]'
                      : 'border-[var(--border-pill)] bg-[#14161a] text-fg-secondary hover:border-fg-primary hover:text-fg-primary'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="patina-year-slider"
                className="tabular-nums-mono text-xs tracking-[0.16em] text-fg-secondary uppercase"
              >
                Estimated Rotation Age
              </label>
              <span
                data-testid="patina-year-readout"
                className="tabular-nums-mono text-lg font-semibold text-brass"
              >
                Year {year.toFixed(1)}
              </span>
            </div>

            <input
              id="patina-year-slider"
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={year}
              onChange={(event) => setYear(Number(event.target.value))}
              className="h-2 w-full cursor-pointer accent-[#B8935E]"
            />

            <div className="tabular-nums-mono flex justify-between text-[10px] tracking-[0.14em] text-fg-muted uppercase">
              <span>Year 0 (New)</span>
              <span>Year 2.5</span>
              <span>Year 5 (Seasoned)</span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-fg-secondary">{preset.note}</p>

          <p className="rounded-xl border border-[var(--border-hairline)] bg-[#14161a] px-4 py-3 text-xs leading-relaxed text-fg-muted">
            Disclaimer: Visual tone darkening and sheen progression shown above are illustrative
            frontend simulations, not laboratory UV-exposure or accelerated aging test data.
          </p>
        </div>
      </div>
    </section>
  );
}
