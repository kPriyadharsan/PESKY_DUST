import { motion, useReducedMotion } from 'motion/react';

interface RetroWorkstationProps {
  onPowerOn: () => void;
}

/**
 * Original large-scale 3/4 isometric beige studio CRT workstation SVG.
 * Zero external assets or brand copying — built exclusively for PESKY DUST.
 */
export function RetroWorkstation({ onPowerOn }: RetroWorkstationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onPowerOn}
      aria-label="Power on Bestsellers analysis terminal"
      className="group relative mx-auto flex w-full max-w-[min(490px,62dvh)] cursor-pointer flex-col items-center rounded-3xl focus-visible:outline-2 lg:max-w-[min(560px,66dvh)]"
    >
      <svg
        viewBox="0 0 600 410"
        className="h-auto w-full drop-shadow-[0_34px_52px_rgba(0,0,0,0.52)] transition-transform duration-300 ease-[var(--pd-ease-editorial)] group-hover:-translate-y-1.5"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pd-crt-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F0E7" />
            <stop offset="100%" stopColor="#DFD7C8" />
          </linearGradient>
          <linearGradient id="pd-crt-front" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EDE6DA" />
            <stop offset="100%" stopColor="#D6CEC0" />
          </linearGradient>
          <linearGradient id="pd-crt-side" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CFC6B7" />
            <stop offset="100%" stopColor="#B8AFA0" />
          </linearGradient>
          <linearGradient id="pd-screen-glare" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#26282E" />
            <stop offset="45%" stopColor="#0D0F12" />
            <stop offset="100%" stopColor="#050608" />
          </linearGradient>
        </defs>

        {/* Ground contact glow */}
        <ellipse cx="305" cy="368" rx="225" ry="26" fill="rgba(0,0,0,0.34)" />

        {/* Floppy diskette lying flat left of keyboard */}
        <g transform="translate(120 264) skewX(-28) scale(1 0.56)">
          <rect width="74" height="68" rx="4" fill="#6E7480" />
          <rect x="10" y="6" width="48" height="28" rx="2" fill="#ECE6DC" />
          <rect x="15" y="13" width="38" height="5" rx="1" fill="#F08A42" />
          <rect x="20" y="42" width="34" height="26" rx="2" fill="#C4C9D1" />
          <rect x="38" y="46" width="9" height="16" rx="1" fill="#5A606A" />
        </g>

        {/* Monitor isometric top roof */}
        <path
          d="M214 58 Q214 40 236 36 L328 18 Q352 14 374 28 L428 56 Q442 66 426 78 L366 96 L220 74 Z"
          fill="url(#pd-crt-top)"
        />
        {/* Cooling vents across top slope */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
          <line
            key={idx}
            x1={250 + idx * 17}
            y1={42 - idx * 1.4}
            x2={278 + idx * 17}
            y2={56 - idx * 1.2}
            stroke="#C7BEAE"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        ))}

        {/* Monitor right depth side panel */}
        <path
          d="M366 92 Q378 86 382 76 L432 58 Q442 58 442 74 L434 252 Q432 266 420 272 L364 302 L360 284 Z"
          fill="url(#pd-crt-side)"
        />
        {/* Recessed handle shadow on side */}
        <path
          d="M386 112 L424 98"
          stroke="#9E9586"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Monitor main front face (tilted slightly in 3/4 view) */}
        <path
          d="M208 66 Q210 52 228 54 L360 76 Q378 80 376 98 L366 286 Q364 304 344 300 L218 274 Q202 270 202 252 Z"
          fill="url(#pd-crt-front)"
        />

        {/* Recessed bezel frame */}
        <path
          d="M222 88 Q223 78 235 80 L346 98 Q357 100 356 112 L350 208 Q349 218 338 216 L228 196 Q218 194 218 184 Z"
          fill="#C2B9A9"
        />
        {/* Deep curved CRT glass screen */}
        <path
          d="M228 95 Q229 87 238 89 L340 105 Q349 107 348 116 L343 200 Q342 208 333 206 L234 189 Q226 187 226 179 Z"
          fill="url(#pd-screen-glare)"
        />
        {/* Subtle CRT glass reflection arc */}
        <path
          d="M234 96 Q285 98 338 112 L334 134 Q282 122 232 118 Z"
          fill="rgba(255,255,255,0.035)"
        />
        {/* Faint phosphor prompt on CRT */}
        <text
          x="286"
          y="148"
          textAnchor="middle"
          fill="#F59247"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          letterSpacing="2"
          opacity="0.72"
          transform="rotate(9.5 286 148)"
        >
          PD-LAB
        </text>
        <text
          x="285"
          y="165"
          textAnchor="middle"
          fill="#9CE0AF"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          opacity="0.58"
          transform="rotate(9.5 285 165)"
        >
          BOOT _
        </text>

        {/* Horizontal floppy slot */}
        <path
          d="M262 222 L334 235 L333 246 L261 233 Z"
          fill="#1B1612"
        />

        {/* Yellow sticky note stuck to lower-left bezel */}
        <g transform="translate(228 242) rotate(9)">
          <rect width="34" height="27" rx="1.5" fill="#F2D874" />
          <line x1="6" y1="9" x2="27" y2="9" stroke="#8C7834" strokeWidth="1.6" />
          <line x1="6" y1="15" x2="22" y2="15" stroke="#8C7834" strokeWidth="1.5" opacity="0.8" />
        </g>

        {/* Crisp PESKY stamp above sticky note */}
        <text
          x="228"
          y="232"
          fill="#6C6255"
          fontFamily="Space Grotesk, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="2.2"
          transform="rotate(9.5 228 232)"
        >
          PESKY
        </text>

        {/* Pulsing amber LED indicator */}
        <motion.circle
          cx="326"
          cy="266"
          r="4.2"
          fill="#F59247"
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Tactile square power button */}
        <path
          d="M337 258 L352 261 L351 276 L336 273 Z"
          fill="#DED6C8"
          stroke="#9B9183"
          strokeWidth="1.1"
        />

        {/* Base plinth underneath CRT */}
        <path
          d="M196 270 L348 302 Q362 305 376 298 L430 272 L430 284 L366 318 Q352 324 334 319 L194 286 Q188 282 190 274 Z"
          fill="#CFC7B8"
        />
        <path
          d="M196 266 L348 298 L368 290 L216 258 Z"
          fill="#ECE6DA"
        />

        {/* Curved mouse cable exiting right side */}
        <path
          d="M398 298 C446 312, 434 356, 396 364"
          fill="none"
          stroke="#DDD6C9"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Isometric cream mouse */}
        <g transform="translate(362 346) rotate(-14)">
          <rect width="38" height="28" rx="11" fill="#ECE6DA" />
          <path d="M1 14 L37 14 Q36 26 24 27 L14 27 Q2 26 1 14 Z" fill="#CFC6B7" opacity="0.5" />
          <line x1="12" y1="6" x2="12" y2="14" stroke="#B7AEA0" strokeWidth="1" />
        </g>

        {/* Isometric mechanical keyboard floating cleanly forward-left */}
        <path
          d="M138 302 L322 338 L302 368 L114 328 Z"
          fill="#F0EAE0"
        />
        <path
          d="M114 328 L302 368 L302 378 L114 338 Z"
          fill="#C2B9A9"
        />
        <path
          d="M302 368 L322 338 L322 347 L302 378 Z"
          fill="#ADA394"
        />
        {/* Individual subtle keycap rows */}
        {[0, 1, 2, 3].map((row) => {
          const rx = 140 - row * 5.8;
          const ry = 307 + row * 7.2;
          return (
            <g key={row}>
              {Array.from({ length: 12 }).map((_, col) => (
                <path
                  key={col}
                  d={`M ${rx + col * 14.2} ${ry + col * 2.7} l 11 2.1 l -2.6 4.2 l -11 -2.1 Z`}
                  fill="#FDFBF7"
                  stroke="#CEC5B6"
                  strokeWidth="0.6"
                />
              ))}
            </g>
          );
        })}
      </svg>
    </button>
  );
}
