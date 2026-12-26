import { describe, expect, it } from 'vitest';
import {
  calculateSubtotalCents,
  getAdjacentVariantInFamily,
  getAllCategories,
  getAllFamilies,
  getAllShowcaseEntries,
  getFamiliesByCategory,
  getFilterSummaries,
  getShowcaseEntriesByFilter,
  getVariantBySku,
  resolveCartItems,
  resolveFamilyVariant,
} from '../data/selectors.ts';
import { getContrastRatio } from '../lib/contrast.ts';

describe('PESKY DUST catalog invariants (M1)', () => {
  it('enforces exact 3-category, 8-family, 12-SKU counts and per-category breakdown', () => {
    const categories = getAllCategories();
    const families = getAllFamilies();
    const entries = getAllShowcaseEntries();

    expect(categories).toHaveLength(3);
    expect(families).toHaveLength(8);
    expect(entries).toHaveLength(12);

    const leatherFamilies = getFamiliesByCategory('leather');
    const carryFamilies = getFamiliesByCategory('carry');
    const objectFamilies = getFamiliesByCategory('objects');

    expect(leatherFamilies).toHaveLength(3);
    expect(carryFamilies).toHaveLength(3);
    expect(objectFamilies).toHaveLength(2);

    expect(getShowcaseEntriesByFilter('leather')).toHaveLength(5);
    expect(getShowcaseEntriesByFilter('carry')).toHaveLength(4);
    expect(getShowcaseEntriesByFilter('objects')).toHaveLength(3);

    for (const category of categories) {
      const actualFamilies = getFamiliesByCategory(category.id);
      const actualSkus = getShowcaseEntriesByFilter(category.id);
      expect(category.familyCount).toBe(actualFamilies.length);
      expect(category.skuCount).toBe(actualSkus.length);
    }
  });

  it('enforces 8 dark-polarity and 4 light-polarity variants with WCAG AA contrast', () => {
    const entries = getAllShowcaseEntries();
    const darkEntries = entries.filter((entry) => entry.variant.theme.polarity === 'dark');
    const lightEntries = entries.filter((entry) => entry.variant.theme.polarity === 'light');

    expect(darkEntries).toHaveLength(8);
    expect(lightEntries).toHaveLength(4);

    for (const { variant } of entries) {
      const primaryInk = variant.theme.polarity === 'dark' ? '#F7F6F2' : '#161719';
      const bgContrast = getContrastRatio(primaryInk, variant.theme.bgEdge);
      const centerContrast = getContrastRatio(primaryInk, variant.theme.bgCenter);
      const ctaContrast = getContrastRatio(
        variant.theme.accentCtaInk,
        variant.theme.accentCta,
      );

      expect(bgContrast).toBeGreaterThanOrEqual(4.5);
      expect(centerContrast).toBeGreaterThanOrEqual(4.5);
      expect(ctaContrast).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('ensures unique slugs, SKUs, and positive integer-cent prices across all items', () => {
    const families = getAllFamilies();
    const entries = getAllShowcaseEntries();

    const slugs = new Set(families.map((family) => family.slug));
    const skus = new Set(entries.map((entry) => entry.variant.sku));

    expect(slugs.size).toBe(8);
    expect(skus.size).toBe(12);

    for (const { variant } of entries) {
      expect(Number.isInteger(variant.priceCents)).toBe(true);
      expect(variant.priceCents).toBeGreaterThan(0);
    }
  });

  it('resolves family variants, adjacent variants, filter summaries, and stored cart lines', () => {
    const exact = resolveFamilyVariant('arc-sleeve', 'cobalt');
    expect(exact?.variant.sku).toBe('PD-AS-02');
    expect(exact?.isFallbackVariant).toBe(false);

    const fallback = resolveFamilyVariant('arc-sleeve', 'nonexistent-color');
    expect(fallback?.variant.sku).toBe('PD-AS-01');
    expect(fallback?.isFallbackVariant).toBe(true);

    expect(resolveFamilyVariant('unknown-slug')).toBeUndefined();

    if (exact) {
      const next = getAdjacentVariantInFamily(exact.family, 'cobalt', 1);
      expect(next.id).toBe('parchment');
    }

    const summaries = getFilterSummaries();
    expect(summaries.map((item) => `${item.id}:${item.familyCount}/${item.skuCount}`)).toEqual([
      'all:8/12',
      'leather:3/5',
      'carry:3/4',
      'objects:2/3',
    ]);

    expect(getVariantBySku('PD-TS-01')?.family.slug).toBe('transit-sling');

    const resolvedCart = resolveCartItems([
      { sku: 'PD-FW-01', quantity: 2 },
      { sku: 'INVALID-SKU', quantity: 1 },
    ]);
    expect(resolvedCart).toHaveLength(1);
    expect(resolvedCart[0]?.lineTotalCents).toBe(33000);
    expect(calculateSubtotalCents(resolvedCart)).toBe(33000);
  });
});
