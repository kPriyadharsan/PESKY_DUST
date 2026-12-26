import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CATEGORIES, PRODUCT_FAMILIES } from '../data/catalog.ts';
import { FILM_ESSAYS, type FilmEssay } from '../data/films.ts';
import { SPECIMEN_PLATES, type SpecimenPlateData } from '../data/plates.ts';
import {
  DEFAULT_BEST_SELLER_SKUS,
  DEFAULT_BRAND_COPY,
  DEFAULT_CONTACT_COPY,
  type BrandCopySettings,
  type ContactCopySettings,
} from '../data/siteDefaults.ts';
import type { CategoryDefinition, ProductFamily } from '../data/types.ts';

export const CMS_STORAGE_KEY = 'pd_cms_v1';

export interface CmsSnapshot {
  v: 1;
  brand: BrandCopySettings;
  products: ProductFamily[];
  bestSellerSkus: string[];
  plates: SpecimenPlateData[];
  films: FilmEssay[];
  contact: ContactCopySettings;
}

export function createDefaultCmsSnapshot(): CmsSnapshot {
  return {
    v: 1,
    brand: { ...DEFAULT_BRAND_COPY },
    products: PRODUCT_FAMILIES.map((family) => ({
      ...family,
      attributeChips: [...family.attributeChips],
      specs: family.specs.map((spec) => ({ ...spec })),
      careNotes: [...family.careNotes],
      variants: family.variants.map((variant) => ({
        ...variant,
        images: { ...variant.images },
        theme: { ...variant.theme },
        isBestSeller: DEFAULT_BEST_SELLER_SKUS.includes(variant.sku),
      })),
    })),
    bestSellerSkus: [...DEFAULT_BEST_SELLER_SKUS],
    plates: SPECIMEN_PLATES.map((plate) => ({
      ...plate,
      narrative: [...plate.narrative],
      annotations: plate.annotations.map((ann) => ({ ...ann })),
    })),
    films: FILM_ESSAYS.map((essay) => ({
      ...essay,
      frames: [
        {
          ...essay.frames[0],
          motionScale: [...essay.frames[0].motionScale] as [number, number],
          motionPanX: [...essay.frames[0].motionPanX] as [number, number],
        },
        {
          ...essay.frames[1],
          motionScale: [...essay.frames[1].motionScale] as [number, number],
          motionPanX: [...essay.frames[1].motionPanX] as [number, number],
        },
      ] as [FilmEssay['frames'][0], FilmEssay['frames'][1]],
    })),
    contact: {
      ...DEFAULT_CONTACT_COPY,
      intents: DEFAULT_CONTACT_COPY.intents.map((intent) => ({ ...intent })),
    },
  };
}

function getSafeStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

export function validateCmsSnapshot(raw: unknown): CmsSnapshot | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const obj = raw as Partial<CmsSnapshot>;
  if (
    obj.v !== 1 ||
    !obj.brand ||
    typeof obj.brand.name !== 'string' ||
    !Array.isArray(obj.products) ||
    obj.products.length === 0 ||
    !Array.isArray(obj.plates) ||
    !Array.isArray(obj.films) ||
    !obj.contact ||
    !Array.isArray(obj.contact.intents)
  ) {
    return null;
  }

  const allSkus = new Set<string>();
  for (const family of obj.products) {
    if (!family || typeof family.slug !== 'string' || !Array.isArray(family.variants)) {
      return null;
    }
    for (const v of family.variants) {
      if (v && typeof v.sku === 'string') {
        allSkus.add(v.sku);
      }
    }
  }

  const validBestSellers = Array.isArray(obj.bestSellerSkus)
    ? obj.bestSellerSkus.filter((sku): sku is string => typeof sku === 'string' && allSkus.has(sku))
    : [];

  return {
    v: 1,
    brand: obj.brand,
    products: obj.products,
    bestSellerSkus: validBestSellers,
    plates: obj.plates,
    films: obj.films,
    contact: obj.contact,
  };
}

function readStoredCms(): CmsSnapshot {
  const storage = getSafeStorage();
  if (!storage) {
    return createDefaultCmsSnapshot();
  }
  try {
    const raw = storage.getItem(CMS_STORAGE_KEY);
    if (!raw) {
      return createDefaultCmsSnapshot();
    }
    const parsed: unknown = JSON.parse(raw);
    return validateCmsSnapshot(parsed) ?? createDefaultCmsSnapshot();
  } catch {
    return createDefaultCmsSnapshot();
  }
}

function persistCms(snapshot: CmsSnapshot): void {
  const storage = getSafeStorage();
  if (!storage) {
    return;
  }
  try {
    storage.setItem(CMS_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors safely.
  }
}

export interface CmsContextValue {
  brand: BrandCopySettings;
  products: readonly ProductFamily[];
  categories: readonly CategoryDefinition[];
  bestSellerSkus: readonly string[];
  plates: readonly SpecimenPlateData[];
  films: readonly FilmEssay[];
  contact: ContactCopySettings;
  snapshot: CmsSnapshot;
  updateBrand: (next: BrandCopySettings) => void;
  updateContact: (next: ContactCopySettings) => void;
  upsertProduct: (family: ProductFamily, originalSlug?: string) => void;
  deleteProduct: (slug: string) => void;
  toggleBestSeller: (sku: string) => void;
  moveBestSeller: (sku: string, direction: -1 | 1) => void;
  upsertPlate: (plate: SpecimenPlateData, originalId?: string) => void;
  deletePlate: (id: string) => void;
  movePlate: (id: string, direction: -1 | 1) => void;
  upsertFilm: (essay: FilmEssay, originalId?: string) => void;
  deleteFilm: (id: string) => void;
  importSnapshotJson: (jsonText: string) => { ok: boolean; error?: string };
  resetAllDefaults: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<CmsSnapshot>(() => readStoredCms());

  useEffect(() => {
    persistCms(snapshot);
  }, [snapshot]);

  const categories = useMemo<CategoryDefinition[]>(() => {
    return CATEGORIES.map((cat) => {
      const fams = snapshot.products.filter((f) => f.category === cat.id);
      const skuCount = fams.reduce((acc, f) => acc + f.variants.length, 0);
      return {
        ...cat,
        familyCount: fams.length,
        skuCount,
      };
    });
  }, [snapshot.products]);

  const updateBrand = useCallback((next: BrandCopySettings) => {
    setSnapshot((prev) => ({ ...prev, brand: { ...next } }));
  }, []);

  const updateContact = useCallback((next: ContactCopySettings) => {
    setSnapshot((prev) => ({
      ...prev,
      contact: { ...next, intents: next.intents.map((i) => ({ ...i })) },
    }));
  }, []);

  const upsertProduct = useCallback((family: ProductFamily, originalSlug?: string) => {
    setSnapshot((prev) => {
      const targetSlug = originalSlug ?? family.slug;
      const idx = prev.products.findIndex((item) => item.slug === targetSlug);
      const nextProducts =
        idx === -1
          ? [...prev.products, family]
          : prev.products.map((item, i) => (i === idx ? family : item));

      const liveSkus = new Set(
        nextProducts.flatMap((p) => p.variants.map((v) => v.sku)),
      );
      const nextBest = prev.bestSellerSkus.filter((sku) => liveSkus.has(sku));
      for (const v of family.variants) {
        if (v.isBestSeller && !nextBest.includes(v.sku)) {
          nextBest.push(v.sku);
        } else if (v.isBestSeller === false) {
          const rmIdx = nextBest.indexOf(v.sku);
          if (rmIdx !== -1) {
            nextBest.splice(rmIdx, 1);
          }
        }
      }
      return { ...prev, products: nextProducts, bestSellerSkus: nextBest };
    });
  }, []);

  const deleteProduct = useCallback((slug: string) => {
    setSnapshot((prev) => {
      if (prev.products.length <= 1) {
        return prev;
      }
      const nextProducts = prev.products.filter((item) => item.slug !== slug);
      const liveSkus = new Set(nextProducts.flatMap((p) => p.variants.map((v) => v.sku)));
      return {
        ...prev,
        products: nextProducts,
        bestSellerSkus: prev.bestSellerSkus.filter((sku) => liveSkus.has(sku)),
      };
    });
  }, []);

  const toggleBestSeller = useCallback((sku: string) => {
    setSnapshot((prev) => {
      const exists = prev.bestSellerSkus.includes(sku);
      const nextBest = exists
        ? prev.bestSellerSkus.filter((s) => s !== sku)
        : [...prev.bestSellerSkus, sku];
      const nextProducts = prev.products.map((family) => ({
        ...family,
        variants: family.variants.map((variant) =>
          variant.sku === sku ? { ...variant, isBestSeller: !exists } : variant,
        ),
      }));
      return { ...prev, products: nextProducts, bestSellerSkus: nextBest };
    });
  }, []);

  const moveBestSeller = useCallback((sku: string, direction: -1 | 1) => {
    setSnapshot((prev) => {
      const idx = prev.bestSellerSkus.indexOf(sku);
      if (idx === -1) {
        return prev;
      }
      const nextIdx = idx + direction;
      if (nextIdx < 0 || nextIdx >= prev.bestSellerSkus.length) {
        return prev;
      }
      const nextBest = [...prev.bestSellerSkus];
      const [moved] = nextBest.splice(idx, 1);
      if (!moved) {
        return prev;
      }
      nextBest.splice(nextIdx, 0, moved);
      return { ...prev, bestSellerSkus: nextBest };
    });
  }, []);

  const upsertPlate = useCallback((plate: SpecimenPlateData, originalId?: string) => {
    setSnapshot((prev) => {
      const targetId = originalId ?? plate.id;
      const idx = prev.plates.findIndex((p) => p.id === targetId);
      const nextPlates =
        idx === -1
          ? [...prev.plates, plate]
          : prev.plates.map((p, i) => (i === idx ? plate : p));
      return { ...prev, plates: nextPlates };
    });
  }, []);

  const deletePlate = useCallback((id: string) => {
    setSnapshot((prev) => {
      if (prev.plates.length <= 1) {
        return prev;
      }
      return { ...prev, plates: prev.plates.filter((p) => p.id !== id) };
    });
  }, []);

  const movePlate = useCallback((id: string, direction: -1 | 1) => {
    setSnapshot((prev) => {
      const idx = prev.plates.findIndex((p) => p.id === id);
      const nextIdx = idx + direction;
      if (idx === -1 || nextIdx < 0 || nextIdx >= prev.plates.length) {
        return prev;
      }
      const nextPlates = [...prev.plates];
      const [moved] = nextPlates.splice(idx, 1);
      if (!moved) {
        return prev;
      }
      nextPlates.splice(nextIdx, 0, moved);
      return { ...prev, plates: nextPlates };
    });
  }, []);

  const upsertFilm = useCallback((essay: FilmEssay, originalId?: string) => {
    setSnapshot((prev) => {
      const targetId = originalId ?? essay.id;
      const idx = prev.films.findIndex((f) => f.id === targetId);
      const nextFilms =
        idx === -1
          ? [...prev.films, essay]
          : prev.films.map((f, i) => (i === idx ? essay : f));
      return { ...prev, films: nextFilms };
    });
  }, []);

  const deleteFilm = useCallback((id: string) => {
    setSnapshot((prev) => {
      if (prev.films.length <= 1) {
        return prev;
      }
      return { ...prev, films: prev.films.filter((f) => f.id !== id) };
    });
  }, []);

  const importSnapshotJson = useCallback((jsonText: string) => {
    try {
      const parsed: unknown = JSON.parse(jsonText);
      const validated = validateCmsSnapshot(parsed);
      if (!validated) {
        return { ok: false, error: 'JSON does not match the PESKY DUST v1 CMS schema.' };
      }
      setSnapshot(validated);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Invalid JSON syntax.' };
    }
  }, []);

  const resetAllDefaults = useCallback(() => {
    const fresh = createDefaultCmsSnapshot();
    const storage = getSafeStorage();
    if (storage) {
      try {
        storage.removeItem(CMS_STORAGE_KEY);
      } catch {
        // Safe ignore.
      }
    }
    setSnapshot(fresh);
  }, []);

  const value = useMemo<CmsContextValue>(
    () => ({
      brand: snapshot.brand,
      products: snapshot.products,
      categories,
      bestSellerSkus: snapshot.bestSellerSkus,
      plates: snapshot.plates,
      films: snapshot.films,
      contact: snapshot.contact,
      snapshot,
      updateBrand,
      updateContact,
      upsertProduct,
      deleteProduct,
      toggleBestSeller,
      moveBestSeller,
      upsertPlate,
      deletePlate,
      movePlate,
      upsertFilm,
      deleteFilm,
      importSnapshotJson,
      resetAllDefaults,
    }),
    [
      snapshot,
      categories,
      updateBrand,
      updateContact,
      upsertProduct,
      deleteProduct,
      toggleBestSeller,
      moveBestSeller,
      upsertPlate,
      deletePlate,
      movePlate,
      upsertFilm,
      deleteFilm,
      importSnapshotJson,
      resetAllDefaults,
    ],
  );

  return <CmsContext value={value}>{children}</CmsContext>;
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider.');
  }
  return ctx;
}
