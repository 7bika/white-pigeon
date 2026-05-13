"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface CartItem {
  productId: number;
  variationId?: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  /** Hydrated flag — true once persist rehydrates from localStorage */
  hydrated: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  remove: (productId: number, variationId?: string) => void;
  setQuantity: (productId: number, qty: number, variationId?: string) => void;
  clear: () => void;
  setHydrated: () => void;
}

const sameLine = (a: CartItem, productId: number, variationId?: string) =>
  a.productId === productId && (a.variationId ?? "") === (variationId ?? "");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hydrated: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: (item) =>
        set((s) => {
          const idx = s.items.findIndex((i) =>
            sameLine(i, item.productId, item.variationId),
          );
          const qty = item.quantity ?? 1;
          if (idx >= 0) {
            const next = [...s.items];
            next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
            return { items: next, isOpen: true };
          }
          return {
            items: [...s.items, { ...item, quantity: qty } as CartItem],
            isOpen: true,
          };
        }),
      remove: (productId, variationId) =>
        set((s) => ({
          items: s.items.filter((i) => !sameLine(i, productId, variationId)),
        })),
      setQuantity: (productId, qty, variationId) =>
        set((s) => ({
          items: s.items
            .map((i) =>
              sameLine(i, productId, variationId) ? { ...i, quantity: qty } : i,
            )
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "wp-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);

// Selectors
export const useCartCount = () =>
  useCart((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
export const useCartTotal = () =>
  useCart((s) => s.items.reduce((sum, i) => sum + i.price * i.quantity, 0));
