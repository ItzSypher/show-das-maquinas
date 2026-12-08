import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { cartAdd, cartCreate, cartExists, cartRemove, cartUpdate, type StoreProduct } from "@/lib/shopify";

export interface CartItem {
  lineId: string;
  product: StoreProduct;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  isLoading: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  addItem: (product: StoreProduct, quantity: number) => Promise<boolean>;
  updateQuantity: (variantId: string, quantity: number) => Promise<void>;
  removeItem: (variantId: string) => Promise<void>;
  clear: () => void;
  sync: () => Promise<void>;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      isLoading: false,
      open: false,
      setOpen: (open) => set({ open }),
      clear: () => set({ items: [], cartId: null, checkoutUrl: null }),

      addItem: async (product, quantity) => {
        if (!useCart.persist?.hasHydrated()) await useCart.persist?.rehydrate();
        const { cartId, items } = get();
        const existing = items.find((i) => i.product.variantId === product.variantId);
        set({ isLoading: true });
        try {
          if (!cartId) {
            const r = await cartCreate(product.variantId, quantity);
            if (!r) return false;
            set({ cartId: r.cartId, checkoutUrl: r.checkoutUrl, items: [{ lineId: r.lineId, product, quantity }] });
            return true;
          }
          if (existing) {
            const q = existing.quantity + quantity;
            const r = await cartUpdate(cartId, existing.lineId, q);
            if (r.gone) {
              get().clear();
              return get().addItem(product, quantity);
            }
            if (!r.ok) return false;
            set({ items: get().items.map((i) => (i.product.variantId === product.variantId ? { ...i, quantity: q } : i)) });
            return true;
          }
          const r = await cartAdd(cartId, product.variantId, quantity);
          if (!r.ok) {
            if (r.gone) {
              get().clear();
              return get().addItem(product, quantity);
            }
            return false;
          }
          set({ items: [...get().items, { lineId: r.lineId, product, quantity }] });
          return true;
        } catch (e) {
          console.error(e);
          return false;
        } finally {
          set({ isLoading: false });
        }
      },

      updateQuantity: async (variantId, quantity) => {
        if (quantity <= 0) return get().removeItem(variantId);
        const { cartId, items } = get();
        const item = items.find((i) => i.product.variantId === variantId);
        if (!cartId || !item) return;
        set({ isLoading: true });
        try {
          const r = await cartUpdate(cartId, item.lineId, quantity);
          if (r.gone) get().clear();
          else if (r.ok) set({ items: get().items.map((i) => (i.product.variantId === variantId ? { ...i, quantity } : i)) });
        } catch (e) {
          console.error(e);
        } finally {
          set({ isLoading: false });
        }
      },

      removeItem: async (variantId) => {
        const { cartId, items } = get();
        const item = items.find((i) => i.product.variantId === variantId);
        if (!cartId || !item) return;
        set({ isLoading: true });
        try {
          const r = await cartRemove(cartId, item.lineId);
          if (r.gone) get().clear();
          else if (r.ok) {
            const next = get().items.filter((i) => i.product.variantId !== variantId);
            if (next.length === 0) get().clear();
            else set({ items: next });
          }
        } catch (e) {
          console.error(e);
        } finally {
          set({ isLoading: false });
        }
      },

      sync: async () => {
        const { cartId } = get();
        if (!cartId) return;
        try {
          if (!(await cartExists(cartId))) get().clear();
        } catch (e) {
          console.error(e);
        }
      },
    }),
    {
      name: "sdm-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({ items: s.items, cartId: s.cartId, checkoutUrl: s.checkoutUrl }),
    },
  ),
);

export function startCartSync(): () => void {
  void Promise.resolve(useCart.persist?.rehydrate()).then(() => useCart.getState().sync());
  const onVis = () => {
    if (document.visibilityState === "visible") void useCart.getState().sync();
  };
  document.addEventListener("visibilitychange", onVis);
  return () => document.removeEventListener("visibilitychange", onVis);
}
