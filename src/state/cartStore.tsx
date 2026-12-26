import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import {
  calculateSubtotalCents,
  getVariantBySku,
  resolveCartItems,
} from '../data/selectors.ts';
import type { CartItem, ProductFamily, StoredCartLine, StoredCartPayload } from '../data/types.ts';
import { useCms } from './cmsStore.tsx';

export const CART_STORAGE_KEY = 'pd_cart_v1';
export const MAX_LINE_QUANTITY = 99;
export const DEMO_FREE_SHIPPING_THRESHOLD_CENTS = 15000;

export interface CartState {
  lines: StoredCartLine[];
  lastAddedSku: string | null;
}

export type CartAction =
  | { type: 'ADD_ITEM'; sku: string; quantity?: number; catalog?: readonly ProductFamily[] }
  | { type: 'INCREMENT_ITEM'; sku: string }
  | { type: 'DECREMENT_ITEM'; sku: string }
  | { type: 'SET_QUANTITY'; sku: string; quantity: number; catalog?: readonly ProductFamily[] }
  | { type: 'REMOVE_ITEM'; sku: string }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE_CART'; lines: StoredCartLine[] };

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return 1;
  }
  return Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.trunc(quantity)));
}

export function sanitizeStoredLines(
  rawLines: unknown,
  catalog?: readonly ProductFamily[],
): StoredCartLine[] {
  if (!Array.isArray(rawLines)) {
    return [];
  }

  const merged = new Map<string, number>();

  for (const entry of rawLines) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const candidate = entry as Record<string, unknown>;
    const sku = candidate.sku;
    const quantity = candidate.quantity;

    if (
      typeof sku !== 'string' ||
      typeof quantity !== 'number' ||
      !Number.isFinite(quantity) ||
      Math.trunc(quantity) < 1
    ) {
      continue;
    }

    if (!getVariantBySku(sku, catalog)) {
      continue;
    }

    const nextQty = Math.min(
      MAX_LINE_QUANTITY,
      (merged.get(sku) ?? 0) + Math.trunc(quantity),
    );
    merged.set(sku, nextQty);
  }

  return Array.from(merged.entries()).map(([sku, quantity]) => ({ sku, quantity }));
}

function getSafeLocalStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readStoredCartLines(
  storage: Storage | null = getSafeLocalStorage(),
  catalog?: readonly ProductFamily[],
): StoredCartLine[] {
  if (!storage) {
    return [];
  }

  try {
    const raw = storage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return sanitizeStoredLines(parsed, catalog);
    }
    if (parsed && typeof parsed === 'object') {
      const payload = parsed as Partial<StoredCartPayload>;
      if (payload.v === 1 && Array.isArray(payload.items)) {
        return sanitizeStoredLines(payload.items, catalog);
      }
    }
    return [];
  } catch {
    return [];
  }
}

export function writeStoredCartLines(
  lines: readonly StoredCartLine[],
  storage: Storage | null = getSafeLocalStorage(),
): void {
  if (!storage) {
    return;
  }

  try {
    if (lines.length === 0) {
      storage.removeItem(CART_STORAGE_KEY);
      return;
    }
    const payload: StoredCartPayload = {
      v: 1,
      items: lines.map((line) => ({
        sku: line.sku,
        quantity: clampQuantity(line.quantity),
      })),
    };
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode security errors safely.
  }
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      if (!getVariantBySku(action.sku, action.catalog)) {
        return state;
      }
      const addQty = clampQuantity(action.quantity ?? 1);
      const existingIndex = state.lines.findIndex((line) => line.sku === action.sku);

      if (existingIndex === -1) {
        return {
          lines: [...state.lines, { sku: action.sku, quantity: addQty }],
          lastAddedSku: action.sku,
        };
      }

      const nextLines = state.lines.map((line, index) =>
        index === existingIndex
          ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, line.quantity + addQty) }
          : line,
      );

      return {
        lines: nextLines,
        lastAddedSku: action.sku,
      };
    }

    case 'INCREMENT_ITEM': {
      const exists = state.lines.some((line) => line.sku === action.sku);
      if (!exists) {
        return state;
      }
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.sku === action.sku
            ? { ...line, quantity: Math.min(MAX_LINE_QUANTITY, line.quantity + 1) }
            : line,
        ),
      };
    }

    case 'DECREMENT_ITEM': {
      const target = state.lines.find((line) => line.sku === action.sku);
      if (!target) {
        return state;
      }
      if (target.quantity <= 1) {
        return {
          ...state,
          lines: state.lines.filter((line) => line.sku !== action.sku),
        };
      }
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.sku === action.sku ? { ...line, quantity: line.quantity - 1 } : line,
        ),
      };
    }

    case 'SET_QUANTITY': {
      if (!Number.isFinite(action.quantity)) {
        return state;
      }
      const nextQuantity = Math.trunc(action.quantity);
      if (nextQuantity <= 0) {
        return {
          ...state,
          lines: state.lines.filter((line) => line.sku !== action.sku),
        };
      }
      if (!getVariantBySku(action.sku, action.catalog)) {
        return state;
      }
      const clamped = Math.min(MAX_LINE_QUANTITY, nextQuantity);
      const exists = state.lines.some((line) => line.sku === action.sku);
      if (!exists) {
        return {
          ...state,
          lines: [...state.lines, { sku: action.sku, quantity: clamped }],
        };
      }
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.sku === action.sku ? { ...line, quantity: clamped } : line,
        ),
      };
    }

    case 'REMOVE_ITEM': {
      const nextLines = state.lines.filter((line) => line.sku !== action.sku);
      if (nextLines.length === state.lines.length) {
        return state;
      }
      return {
        lines: nextLines,
        lastAddedSku: state.lastAddedSku === action.sku ? null : state.lastAddedSku,
      };
    }

    case 'CLEAR_CART': {
      return {
        lines: [],
        lastAddedSku: null,
      };
    }

    case 'HYDRATE_CART': {
      return {
        lines: sanitizeStoredLines(action.lines),
        lastAddedSku: null,
      };
    }
  }
}

export interface CartContextValue {
  lines: readonly StoredCartLine[];
  items: readonly CartItem[];
  totalQuantity: number;
  subtotalCents: number;
  freeShippingThresholdCents: number;
  freeShippingRemainingCents: number;
  freeShippingProgress: number;
  lastAddedSku: string | null;
  addItem: (sku: string, quantity?: number) => void;
  incrementItem: (sku: string) => void;
  decrementItem: (sku: string) => void;
  setQuantity: (sku: string, quantity: number) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export interface CartProviderProps {
  children: ReactNode;
  initialLines?: StoredCartLine[];
}

export function CartProvider({ children, initialLines }: CartProviderProps) {
  const { products } = useCms();
  const [state, dispatch] = useReducer(cartReducer, initialLines, (seed) => ({
    lines: seed ? sanitizeStoredLines(seed, products) : readStoredCartLines(undefined, products),
    lastAddedSku: null,
  }));

  useEffect(() => {
    writeStoredCartLines(state.lines);
  }, [state.lines]);

  const items = useMemo(() => resolveCartItems(state.lines, products), [state.lines, products]);
  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );
  const subtotalCents = useMemo(() => calculateSubtotalCents(items), [items]);
  const freeShippingRemainingCents = Math.max(
    0,
    DEMO_FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents,
  );
  const freeShippingProgress = Math.min(
    1,
    subtotalCents / DEMO_FREE_SHIPPING_THRESHOLD_CENTS,
  );

  const addItem = useCallback(
    (sku: string, quantity = 1) => {
      dispatch({ type: 'ADD_ITEM', sku, quantity, catalog: products });
    },
    [products],
  );

  const incrementItem = useCallback((sku: string) => {
    dispatch({ type: 'INCREMENT_ITEM', sku });
  }, []);

  const decrementItem = useCallback((sku: string) => {
    dispatch({ type: 'DECREMENT_ITEM', sku });
  }, []);

  const setQuantity = useCallback(
    (sku: string, quantity: number) => {
      dispatch({ type: 'SET_QUANTITY', sku, quantity, catalog: products });
    },
    [products],
  );

  const removeItem = useCallback((sku: string) => {
    dispatch({ type: 'REMOVE_ITEM', sku });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines: state.lines,
      items,
      totalQuantity,
      subtotalCents,
      freeShippingThresholdCents: DEMO_FREE_SHIPPING_THRESHOLD_CENTS,
      freeShippingRemainingCents,
      freeShippingProgress,
      lastAddedSku: state.lastAddedSku,
      addItem,
      incrementItem,
      decrementItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [
      state.lines,
      state.lastAddedSku,
      items,
      totalQuantity,
      subtotalCents,
      freeShippingRemainingCents,
      freeShippingProgress,
      addItem,
      incrementItem,
      decrementItem,
      setQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return context;
}
