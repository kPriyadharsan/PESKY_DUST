export interface SpecimenAnnotation {
  label: string;
  value: string;
}

export interface SpecimenPlateData {
  id: string;
  code: string;
  chapter: string;
  title: string;
  subtitle: string;
  narrative: readonly string[];
  image: string;
  imageAlt: string;
  accentHex: string;
  annotations: readonly SpecimenAnnotation[];
  coordinate: string;
}

export const SPECIMEN_PLATES: readonly SpecimenPlateData[] = [
  {
    id: 'origin',
    code: 'PLATE 01',
    chapter: 'Origin',
    title: 'Proportion Before Ornament',
    subtitle: 'Architectural geometry applied to objects held every day.',
    narrative: [
      'PESKY DUST began as a study in restraint: removing exterior stamps, contrast linings, and decorative bulk until only balance, weight, and clean edge transitions remain.',
      'Each object is drawn around a tactile coordinate—how a card clears a notch with one thumb, how a desk tray resists shifting when keys land, how a collar rib holds its line through years of wear.',
    ],
    image: '/images/about/plate-01-origin.webp',
    imageAlt:
      'Diptych studio specimen comparing the upper molded basin and debossed micro-suede underside of the Plinth Desk Tray in Moss Calf',
    accentHex: '#3F5447',
    annotations: [
      { label: 'Core Principle', value: 'Zero exterior logos' },
      { label: 'Tolerance Focus', value: '±0.4 mm skived seam allowance' },
      { label: 'Catalog Scope', value: '8 families · 12 curated editions' },
    ],
    coordinate: 'SPEC 01 / 04 · FORM',
  },
  {
    id: 'material',
    code: 'PLATE 02',
    chapter: 'Material',
    title: 'Honest Surfaces & Dry Texture',
    subtitle: 'Full-grain hides, unbleached cotton, and tumbled solid brass.',
    narrative: [
      'We pair drum-dyed vegetable-tanned leathers with mineral-matte textiles and unlacquered metals. Nothing is sprayed with plastic correction coats designed to hide grain variation.',
      'Light-polarity editions—Raw Parchment, Chalk, Sandstone, and Bone—exist deliberately alongside deep umbers and slates so every material palette can be read clearly under ambient studio light.',
    ],
    image: '/images/about/plate-02-material.webp',
    imageAlt:
      'Diptych specimen pairing pale Raw Parchment calfskin beside deep Smoked Umber full-grain bridle leather',
    accentHex: '#B8935E',
    annotations: [
      { label: 'Primary Hides', value: 'Vegetable-tanned shoulder & calf' },
      { label: 'Heavy Textiles', value: '840D carbonate nylon · 310 GSM jersey' },
      { label: 'Metal Alloy', value: 'C36000 bead-blasted solid brass' },
    ],
    coordinate: 'SPEC 02 / 04 · HIDE & MILL',
  },
  {
    id: 'construction',
    code: 'PLATE 03',
    chapter: 'Construction',
    title: 'Skived Planes & Locked Tension',
    subtitle: 'Where strength hides inside the millimeter margins.',
    narrative: [
      'Slim profiles fail when thickness stacks indiscriminately. Pocket edges on the Fold Bi-Wallet are feathered progressively along each seam so six cards and unfolded notes sit flat at 11 mm.',
      'Every high-load joint receives braided waxed linen thread at a tight 3.38 mm pitch, sealed along raw borders with multi-coat hand-sanded beeswax and tragacanth burnishing.',
    ],
    image: '/images/about/plate-03-construction.webp',
    imageAlt:
      'Interior architectural view of the opened Fold Bi-Wallet highlighting symmetrical skived card slots and waxed linen stitching',
    accentHex: '#4E3A2F',
    annotations: [
      { label: 'Stitch Pitch', value: '3.38 mm waxed braided linen (0.45 mm)' },
      { label: 'Fold Profile', value: '11 mm closed · skived T-slots' },
      { label: 'Edge Protocol', value: '4-coat sanded & waxed burnish' },
    ],
    coordinate: 'SPEC 03 / 04 · JOINERY',
  },
  {
    id: 'longevity',
    code: 'PLATE 04',
    chapter: 'Longevity',
    title: 'Built to Record Quiet Wear',
    subtitle: 'Objects meant to soften, darken, and stay in rotation.',
    narrative: [
      'Rather than resisting time, unlacquered hardware and vegetable-tanned grain shift gradually toward deeper honey, chestnut, and antique bronze tones shaped by daily contact.',
      'Care stays intentionally simple: wipe away surface dust with dry cotton, condition leather sparingly once or twice a year, and check threaded fasteners before long travel.',
    ],
    image: '/images/about/plate-04-longevity.webp',
    imageAlt:
      'Diptych study of Key Tether 02 satin brass hardware beside the Fold Bi-Wallet in deep Oxblood leather',
    accentHex: '#8F5D37',
    annotations: [
      { label: 'Hardware Service', value: 'Threaded Chicago screw post' },
      { label: 'Surface Aging', value: 'Natural oxidation & UV darkening' },
      { label: 'Notice', value: 'Fictional portfolio brand archive' },
    ],
    coordinate: 'SPEC 04 / 04 · PATINA',
  },
] as const;
