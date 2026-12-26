export interface FilmFrame {
  image: string;
  alt: string;
  caption: string;
  technicalNote: string;
  motionScale: readonly [number, number];
  motionPanX: readonly [number, number];
}

export interface FilmEssay {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  frameDurationMs: number;
  accentHex: string;
  frames: readonly [FilmFrame, FilmFrame];
}

export const FILM_ESSAYS: readonly FilmEssay[] = [
  {
    id: 'tolerance-edge',
    code: 'REEL 01',
    title: 'Tolerance & Edge',
    subtitle: 'Two studies in planar leather geometry and zero-bulk stacking.',
    durationLabel: '00:12',
    frameDurationMs: 6000,
    accentHex: '#B8935E',
    frames: [
      {
        image: '/images/films/film-01-frame-a.webp',
        alt: 'Arc Card Sleeve in Raw Parchment showing the centered radius extraction cutout',
        caption: 'A shallow radius notch removes grip friction without weakening the upper lip.',
        technicalNote: 'ARC CARD SLEEVE · 4 MM SLIMLINE · CALFSKIN',
        motionScale: [1.0, 1.07],
        motionPanX: [-1.2, 1.2],
      },
      {
        image: '/images/films/film-01-frame-b.webp',
        alt: 'Fold Bi-Wallet opened flat to reveal six symmetrical skived card pockets',
        caption: 'Skived T-slots stagger bulk across the fold so the spine closes quietly flat.',
        technicalNote: 'FOLD BI-WALLET · 3.38 MM STITCH PITCH',
        motionScale: [1.06, 1.0],
        motionPanX: [1.0, -1.0],
      },
    ],
  },
  {
    id: 'hardware-transit',
    code: 'REEL 02',
    title: 'Hardware in Transit',
    subtitle: 'Structured technical weaves and machined brass fasteners under motion.',
    durationLabel: '00:12',
    frameDurationMs: 6000,
    accentHex: '#6D7D72',
    frames: [
      {
        image: '/images/films/film-02-frame-a.webp',
        alt: 'Transit Sling in matte Graphite carbonate nylon showing magnetic strap hardware',
        caption: '840D carbonate-coated nylon holds a crisp shell silhouette even while unzipped.',
        technicalNote: 'TRANSIT SLING · 2.8 L · PFC-FREE DWR',
        motionScale: [1.0, 1.06],
        motionPanX: [1.4, -0.8],
      },
      {
        image: '/images/films/film-02-frame-b.webp',
        alt: 'Macro study of the satin CNC solid brass spring gate on Key Tether 02',
        caption: 'Bead-blasted C36000 brass closes with a tactile detent you can verify by feel.',
        technicalNote: 'KEY TETHER 02 · SOLID BRASS · 42 G',
        motionScale: [1.08, 1.01],
        motionPanX: [-1.0, 1.0],
      },
    ],
  },
  {
    id: 'quiet-patina',
    code: 'REEL 03',
    title: 'Quiet Patina',
    subtitle: 'How undyed parchment and drum-dyed oxblood settle under ambient light.',
    durationLabel: '00:12',
    frameDurationMs: 6000,
    accentHex: '#8F5D37',
    frames: [
      {
        image: '/images/films/film-03-frame-a.webp',
        alt: 'Rear seamless leather plane of the Arc Card Sleeve in Raw Parchment',
        caption: 'Undyed parchment records sunlight and pocket warmth evenly across smooth grain.',
        technicalNote: 'RAW PARCHMENT · UNDYED VEGETABLE-TAN',
        motionScale: [1.01, 1.07],
        motionPanX: [-1.5, 1.0],
      },
      {
        image: '/images/films/film-03-frame-b.webp',
        alt: 'Fold Bi-Wallet in deep Oxblood leather showing dark carnauba edge burnishing',
        caption: 'Pigmented oxblood hides soften into warm burgundy highlights along the spine.',
        technicalNote: 'OXBLOOD EDITION · CARNAUBA WAX EDGE',
        motionScale: [1.06, 1.0],
        motionPanX: [1.2, -1.2],
      },
    ],
  },
] as const;
