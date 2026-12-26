import { CATEGORIES, PRODUCT_FAMILIES } from './catalog.ts';
import type {
  CartItem,
  CategoryDefinition,
  CategoryFilter,
  CategoryId,
  ProductFamily,
  ProductVariant,
  ShowcaseEntry,
  StoredCartLine,
} from './types.ts';

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((category) => category.id));

export function isCategoryId(value: string | null | undefined): value is CategoryId {
  return typeof value === 'string' && VALID_CATEGORIES.has(value);
}

export function isCategoryFilter(value: string | null | undefined): value is CategoryFilter {
  return value === 'all' || isCategoryId(value);
}

export function getAllCategories(): readonly CategoryDefinition[] {
  return CATEGORIES;
}

export function getCategoryById(id: CategoryId): CategoryDefinition {
  const found = CATEGORIES.find((category) => category.id === id);
  if (!found) {
    throw new Error(`Unknown category id: ${id}`);
  }
  return found;
}

export function getAllFamilies(): readonly ProductFamily[] {
  return PRODUCT_FAMILIES;
}

export function getFamiliesByCategory(
  category: CategoryId,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): ProductFamily[] {
  return families.filter((family) => family.category === category);
}

export function getFamilyBySlug(
  slug: string,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): ProductFamily | undefined {
  return families.find((family) => family.slug === slug);
}

export function getAllShowcaseEntries(
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): ShowcaseEntry[] {
  const entries: ShowcaseEntry[] = [];
  let skuIndex = 0;

  for (const family of families) {
    for (const variant of family.variants) {
      entries.push({
        family,
        variant,
        skuIndex,
      });
      skuIndex += 1;
    }
  }

  return entries;
}

export function getShowcaseEntriesByFilter(
  filter: CategoryFilter,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): ShowcaseEntry[] {
  const all = getAllShowcaseEntries(families);
  if (filter === 'all') {
    return all;
  }
  return all.filter((entry) => entry.family.category === filter);
}

export function getVariantBySku(
  sku: string,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): { family: ProductFamily; variant: ProductVariant } | undefined {
  for (const family of families) {
    for (const variant of family.variants) {
      if (variant.sku === sku) {
        return { family, variant };
      }
    }
  }
  return undefined;
}

export interface ResolvedFamilyVariant {
  family: ProductFamily;
  variant: ProductVariant;
  isFallbackVariant: boolean;
}

export function resolveFamilyVariant(
  slug: string,
  requestedVariantId?: string | null,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): ResolvedFamilyVariant | undefined {
  const family = getFamilyBySlug(slug, families);
  if (!family || family.variants.length === 0) {
    return undefined;
  }

  if (requestedVariantId) {
    const exact = family.variants.find((variant) => variant.id === requestedVariantId);
    if (exact) {
      return { family, variant: exact, isFallbackVariant: false };
    }
  }

  const defaultVariant = family.variants[0];
  if (!defaultVariant) {
    return undefined;
  }

  return {
    family,
    variant: defaultVariant,
    isFallbackVariant: Boolean(requestedVariantId),
  };
}

export function getAdjacentVariantInFamily(
  family: ProductFamily,
  currentVariantId: string,
  direction: 1 | -1,
): ProductVariant {
  const total = family.variants.length;
  if (total === 0) {
    throw new Error(`Product family ${family.slug} has no variants.`);
  }
  const currentIndex = family.variants.findIndex((variant) => variant.id === currentVariantId);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;
  const nextIndex = (safeIndex + direction + total) % total;
  const nextVariant = family.variants[nextIndex];
  if (!nextVariant) {
    throw new Error(`Unable to resolve adjacent variant for ${family.slug}.`);
  }
  return nextVariant;
}

export interface FilterSummary {
  id: CategoryFilter;
  label: string;
  shortLabel: string;
  familyCount: number;
  skuCount: number;
}

export function getFilterSummaries(
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): FilterSummary[] {
  const allEntries = getAllShowcaseEntries(families);
  const summaries: FilterSummary[] = [
    {
      id: 'all',
      label: 'All Collection',
      shortLabel: 'All',
      familyCount: families.length,
      skuCount: allEntries.length,
    },
  ];

  for (const category of CATEGORIES) {
    const catFamilies = getFamiliesByCategory(category.id, families);
    const skuCount = catFamilies.reduce((sum, family) => sum + family.variants.length, 0);
    summaries.push({
      id: category.id,
      label: category.label,
      shortLabel: category.shortLabel,
      familyCount: catFamilies.length,
      skuCount,
    });
  }

  return summaries;
}

export function resolveStoredCartLine(
  line: StoredCartLine,
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): CartItem | null {
  if (
    !line ||
    typeof line.sku !== 'string' ||
    typeof line.quantity !== 'number' ||
    !Number.isInteger(line.quantity) ||
    line.quantity < 1
  ) {
    return null;
  }

  const found = getVariantBySku(line.sku, families);
  if (!found) {
    return null;
  }

  const { family, variant } = found;
  const quantity = Math.min(line.quantity, 99);

  return {
    sku: variant.sku,
    slug: family.slug,
    variantId: variant.id,
    name: family.name,
    overline: family.overline,
    editionLabel: variant.editionLabel,
    unitPriceCents: variant.priceCents,
    quantity,
    lineTotalCents: variant.priceCents * quantity,
    thumbnail: variant.images.front,
    thumbnailAlt: variant.images.frontAlt,
    swatchHex: variant.swatchHex,
    polarity: variant.theme.polarity,
  };
}

export function resolveCartItems(
  lines: readonly StoredCartLine[],
  families: readonly ProductFamily[] = PRODUCT_FAMILIES,
): CartItem[] {
  const resolved: CartItem[] = [];
  for (const line of lines) {
    const item = resolveStoredCartLine(line, families);
    if (item) {
      resolved.push(item);
    }
  }
  return resolved;
}

export function calculateSubtotalCents(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.lineTotalCents, 0);
}
