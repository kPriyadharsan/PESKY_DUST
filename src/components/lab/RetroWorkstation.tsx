import { motion } from 'motion/react';

interface RetroWorkstationProps {
  onPowerOn: () => void;
}

/**
 * Original architectural line/shaded illustration of a classic beige studio CRT workstation.
 * Clicking the power button or screen boots the live Bestsellers analysis console.
 */
export function RetroWorkstation({ onPowerOn }: RetroWorkstationProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={onPowerOn}
        aria-label="Power on Bestsellers analysis terminal"
        className="group relative flex cursor-pointer flex-col items-center rounded-3xl p-2 focus-visible:outline-2"
      >
        <svg
          viewBox="0 0 420 290"
          className="h-auto w-full max-w-[330px] drop-shadow-[0_28px_46px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-[var(--pd-ease-editorial)] group-hover:-translate-y-1 sm:max-w-[390px] lg:max-w-[420px]"
          aria-hidden="true"
        >
          {/* Ambient warm floor pool */}
          <ellipse cx="210" cy="264" rx="168" ry="18" fill="rgba(240,138,66,0.12)" />

          {/* Floppy disk resting beside chassis */}
          <g transform="translate(56 206) rotate(-14)">
            <rect width="58" height="54" rx="4" fill="#6F737A" />
            <rect x="8" y="4" width="38" height="22" rx="2" fill="#ECE6DC" />
            <rect x="12" y="9" width="30" height="4" rx="1" fill="#F08A42" />
            <rect x="16" y="34" width="26" height="20" rx="2" fill="#C7C9CE" />
          </g>

          {/* Main CRT monitor chassis — warm isometric cream */}
          <path
            d="M126 42 Q126 24 146 24 L274 24 Q294 24 294 42 L294 196 Q294 210 280 212 L140 212 Q126 210 126 196 Z"
            fill="#EAE3D7"
          />
          <path
            d="M276 24 L294 42 L294 196 L280 212 L276 206 Z"
            fill="#CFC6B8"
          />
          {/* Top vents */}
          {[150, 166, 182, 198, 214, 230, 246, 262].map((vx) => (
            <rect key={vx} x={vx} y="31" width="6" height="12" rx="2" fill="#C5BCB0" />
          ))}

          {/* Recessed CRT screen bezel */}
          <rect x="148" y="56" width="124" height="92" rx="10" fill="#B8B0A3" />
          <rect x="155" y="63" width="110" height="78" rx="6" fill="#101215" />

          {/* Subtle green/amber boot glyph on CRT */}
          <text
            x="210"
            y="99"
            textAnchor="middle"
            fill="#F08A42"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            letterSpacing="2"
          >
            PD-LAB 1.0
          </text>
          <text
            x="210"
            y="115"
            textAnchor="middle"
            fill="#8ED4A1"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8.5"
            opacity="0.85"
          >
            CLICK TO BOOT _
          </text>

          {/* Diskette slot */}
          <rect x="184" y="164" width="68" height="7" rx="3" fill="#231D19" />
          {/* Tiny sticky note */}
          <rect x="148" y="176" width="32" height="24" rx="1" fill="#F2D874" transform="rotate(-4 164 188)" />
          <line x1="154" y1="184" x2="173" y2="183" stroke="#9B8642" strokeWidth="1.5" />
          <line x1="154" y1="190" x2="170" y2="189" stroke="#9B8642" strokeWidth="1.5" />

          {/* Chassis base plinth */}
          <rect x="116" y="210" width="188" height="14" rx="5" fill="#DFD7CA" />

          {/* Glowing Power LED */}
          <motion.circle
            cx="256"
            cy="189"
            r="3.6"
            fill="#F08A42"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Power switch button */}
          <rect x="266" y="182" width="12" height="14" rx="2.5" fill="#D5CCC0" stroke="#9E9487" strokeWidth="1" />

          {/* Minimal label */}
          <text
            x="148"
            y="170"
            fill="#6C6257"
            fontFamily="JetBrains Mono, monospace"
            fontSize="7"
            letterSpacing="1.6"
          >
            PESKY
          </text>

          {/* Compact mechanical keyboard */}
          <path d="M108 238 L292 238 L306 270 L94 270 Z" fill="#E8E1D5" />
          <path d="M94 270 L306 270 L306 277 Q306 280 301 280 L99 280 Q94 280 94 277 Z" fill="#BFB6A8" />
          {[0, 1, 2].map((row) => (
            <rect
              key={row}
              x={112 - row * 5}
              y={243 + row * 8}
              width={176 + row * 10}
              height="5"
              rx="1.5"
              fill="#D0C7BA"
            />
          ))}

          {/* Mouse & curved cable */}
          <path d="M294 218 C345 218, 344 252, 336 258" fill="none" stroke="#DDD6C9" strokeWidth="2.5" />
          <rect x="324" y="256" width="26" height="20" rx="8" fill="#EAE3D7" />
        </svg>

        <span className="tabular-nums-mono mt-1 inline-flex min-h-10 items-center gap-2 rounded-pill border border-[#F08A42]/45 bg-[#2A1C15]/85 px-5 text-[11px] font-medium tracking-[0.16em] text-[#F5EFE6] uppercase transition-colors group-hover:border-[#F08A42] group-hover:bg-[#F08A42] group-hover:text-[#1A110C]">
          <span>Power On Console</span>
        </span>
      </button>
    </div>
  );
}
