import { describe, expect, it } from 'vitest';
import {
  CART_STORAGE_KEY,
  cartReducer,
  MAX_LINE_QUANTITY,
  readStoredCartLines,
  writeStoredCartLines,
  type CartState,
} from '../state/cartStore.tsx';

function createMemoryStorage(initial?: Record<string, string>): Storage {
  const map = new Map<string, string>(Object.entries(initial ?? {}));
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
}

describe('cartReducer & minimal pd_cart_v1 persistence (M1)', () => {
  const emptyState: CartState = { lines: [], lastAddedSku: null };

  it('adds items, merges duplicates, clamps max quantity, and ignores unknown SKUs', () => {
    let state = cartReducer(emptyState, { type: 'ADD_ITEM', sku: 'PD-FW-01', quantity: 1 });
    expect(state.lines).toEqual([{ sku: 'PD-FW-01', quantity: 1 }]);
    expect(state.lastAddedSku).toBe('PD-FW-01');

    state = cartReducer(state, { type: 'ADD_ITEM', sku: 'PD-FW-01', quantity: 2 });
    expect(state.lines).toEqual([{ sku: 'PD-FW-01', quantity: 3 }]);

    state = cartReducer(state, { type: 'ADD_ITEM', sku: 'PD-FW-01', quantity: 500 });
    expect(state.lines[0]?.quantity).toBe(MAX_LINE_QUANTITY);

    const unchanged = cartReducer(state, { type: 'ADD_ITEM', sku: 'UNKNOWN-99', quantity: 1 });
    expect(unchanged).toBe(state);
  });

  it('increments, decrements, sets quantity, removes lines, and clears cart cleanly', () => {
    let state = cartReducer(emptyState, { type: 'ADD_ITEM', sku: 'PD-AS-01', quantity: 2 });
    state = cartReducer(state, { type: 'ADD_ITEM', sku: 'PD-ST-01', quantity: 1 });

    state = cartReducer(state, { type: 'INCREMENT_ITEM', sku: 'PD-AS-01' });
    expect(state.lines.find((line) => line.sku === 'PD-AS-01')?.quantity).toBe(3);

    state = cartReducer(state, { type: 'SET_QUANTITY', sku: 'PD-AS-01', quantity: 1 });
    expect(state.lines.find((line) => line.sku === 'PD-AS-01')?.quantity).toBe(1);

    state = cartReducer(state, { type: 'DECREMENT_ITEM', sku: 'PD-AS-01' });
    expect(state.lines.find((line) => line.sku === 'PD-AS-01')).toBeUndefined();
    expect(state.lines).toHaveLength(1);

    state = cartReducer(state, { type: 'SET_QUANTITY', sku: 'PD-ST-01', quantity: 0 });
    expect(state.lines).toHaveLength(0);

    state = cartReducer(state, { type: 'ADD_ITEM', sku: 'PD-PT-01', quantity: 2 });
    state = cartReducer(state, { type: 'REMOVE_ITEM', sku: 'PD-PT-01' });
    expect(state.lines).toHaveLength(0);

    state = cartReducer(state, { type: 'ADD_ITEM', sku: 'PD-SC-01', quantity: 4 });
    state = cartReducer(state, { type: 'CLEAR_CART' });
    expect(state).toEqual(emptyState);
  });

  it('persists only minimal SKU and quantity under pd_cart_v1 and recovers from malformed storage', () => {
    const storage = createMemoryStorage();
    writeStoredCartLines([{ sku: 'PD-KT-01', quantity: 2 }], storage);

    const raw = storage.getItem(CART_STORAGE_KEY);
    expect(raw).toBe('{"v":1,"items":[{"sku":"PD-KT-01","quantity":2}]}');
    expect(readStoredCartLines(storage)).toEqual([{ sku: 'PD-KT-01', quantity: 2 }]);

    writeStoredCartLines([], storage);
    expect(storage.getItem(CART_STORAGE_KEY)).toBeNull();

    const corrupted = createMemoryStorage({ [CART_STORAGE_KEY]: '{not-valid-json' });
    expect(readStoredCartLines(corrupted)).toEqual([]);

    const mixed = createMemoryStorage({
      [CART_STORAGE_KEY]: JSON.stringify({
        v: 1,
        items: [
          { sku: 'PD-FL-01', quantity: 1 },
          { sku: 'PD-FL-01', quantity: 2 },
          { sku: 'FAKE-SKU', quantity: 3 },
          { sku: 'PD-TS-01', quantity: -4 },
        ],
      }),
    });
    expect(readStoredCartLines(mixed)).toEqual([{ sku: 'PD-FL-01', quantity: 3 }]);

    const brokenStorage = {
      ...createMemoryStorage(),
      getItem() {
        throw new Error('SecurityError');
      },
      setItem() {
        throw new Error('QuotaExceededError');
      },
    } as Storage;

    expect(readStoredCartLines(brokenStorage)).toEqual([]);
    expect(() =>
      writeStoredCartLines([{ sku: 'PD-FW-01', quantity: 1 }], brokenStorage),
    ).not.toThrow();
  });
});
