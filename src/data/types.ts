export type CategoryId = 'leather' | 'carry' | 'objects';
export type CategoryFilter = 'all' | CategoryId;
export type ThemePolarity = 'dark' | 'light';

export interface CategoryDefinition {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  familyCount: number;
  skuCount: number;
}

export interface VariantTheme {
  bgCenter: string;
  bgEdge: string;
  polarity: ThemePolarity;
  accentCta: string;
  accentCtaInk: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImages {
  front: string;
  frontAlt: string;
  back?: string;
  backAlt?: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  editionLabel: string;
  swatchHex: string;
  priceCents: number;
  images: ProductImages;
  theme: VariantTheme;
  shortNote: string;
  inStockDemo: boolean;
  isBestSeller?: boolean;
}

export interface ProductFamily {
  slug: string;
  category: CategoryId;
  overline: string;
  name: string;
  watermark: string;
  tagline: string;
  description: string;
  attributeChips: readonly string[];
  dimensions: string;
  materialSummary: string;
  craftQuote: string;
  specs: readonly ProductSpec[];
  careNotes: readonly string[];
  shippingNote: string;
  variants: readonly ProductVariant[];
}

export interface ShowcaseEntry {
  family: ProductFamily;
  variant: ProductVariant;
  skuIndex: number;
}

export interface StoredCartLine {
  sku: string;
  quantity: number;
}

export interface StoredCartPayload {
  v: 1;
  items: StoredCartLine[];
}

export interface CartItem {
  sku: string;
  slug: string;
  variantId: string;
  name: string;
  overline: string;
  editionLabel: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
  thumbnail: string;
  thumbnailAlt: string;
  swatchHex: string;
  polarity: ThemePolarity;
}
