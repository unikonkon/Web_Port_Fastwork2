'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { productById, type Product } from '@/data/products';

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartApi {
  lines: CartLine[];
  count: number;
  subtotal: number;
  /** Bumps on every add, so listeners (cart button, 3D scene) can react once. */
  addSignal: { id: string; n: number };
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartCtx = createContext<CartApi | null>(null);
const storageKey = 'miti-cart-v1';
const maxQty = 20;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  const [addSignal, setAddSignal] = useState({ id: '', n: 0 });

  // Read the stored cart after mount (no window during SSR).
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, number>;
        const clean: Record<string, number> = {};
        for (const [id, q] of Object.entries(parsed)) {
          if (productById(id) && Number.isFinite(q) && q > 0) clean[id] = Math.min(maxQty, Math.floor(q));
        }
        setItems(clean);
      }
    } catch {
      /* private mode or corrupt value: start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      /* storage full or blocked: cart still works for this visit */
    }
  }, [items, ready]);

  const add = useCallback((id: string, qty = 1) => {
    setItems((prev) => ({ ...prev, [id]: Math.min(maxQty, (prev[id] ?? 0) + qty) }));
    setAddSignal((s) => ({ id, n: s.n + 1 }));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(maxQty, Math.floor(qty));
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => setQty(id, 0), [setQty]);
  const clear = useCallback(() => setItems({}), []);

  const api = useMemo<CartApi>(() => {
    const lines: CartLine[] = [];
    for (const [id, qty] of Object.entries(items)) {
      const product = productById(id);
      if (product) lines.push({ product, qty });
    }
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
      addSignal,
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, addSignal, add, setQty, remove, clear]);

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}

export const cartMaxQty = maxQty;
