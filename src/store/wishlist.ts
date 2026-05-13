"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface WishItem {
  productId: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  categoryLabel: string;
}

interface WishlistState {
  items: WishItem[];
  hydrated: boolean;
  toggle: (item: WishItem) => void;
  remove: (productId: number) => void;
  has: (productId: number) => boolean;
  clear: () => void;
  setHydrated: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      hydrated: false,
      toggle: (item) =>
        set((s) => {
          const exists = s.items.some((i) => i.productId === item.productId);
          return {
            items: exists
              ? s.items.filter((i) => i.productId !== item.productId)
              : [...s.items, item],
          };
        }),
      remove: (productId) =>
        set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),
      has: (productId) => get().items.some((i) => i.productId === productId),
      clear: () => set({ items: [] }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "wp-wishlist",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);

export const useWishlistCount = () => useWishlist((s) => s.items.length);
