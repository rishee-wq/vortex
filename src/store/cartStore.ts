import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Drink {
  id: string;
  name: string;
  flavor: string;
  tagline: string;
  price: number;
  size: string;
  caffeine: string;
  calories: string;
  color: string; // neon accent color
  gradient: string;
  description: string;
  ingredients: string[];
  images: string[];
  category: "original" | "zero" | "nitro" | "limited";
  rating: number;
  stock: number;
}

export interface CartItem extends Drink {
  cartItemId: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (drink: Drink) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, qty: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      addItem: (drink) => {
        const existing = get().items.find((i) => i.id === drink.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === drink.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
            isOpen: true,
          });
        } else {
          set({
            items: [...get().items, { ...drink, cartItemId: `${drink.id}-${Date.now()}`, quantity: 1 }],
            isOpen: true,
          });
        }
      },
      removeItem: (cartItemId) =>
        set({ items: get().items.filter((i) => i.cartItemId !== cartItemId) }),
      updateQuantity: (cartItemId, qty) => {
        if (qty <= 0) {
          set({ items: get().items.filter((i) => i.cartItemId !== cartItemId) });
        } else {
          set({
            items: get().items.map((i) =>
              i.cartItemId === cartItemId ? { ...i, quantity: qty } : i
            ),
          });
        }
      },
      clearCart: () => set({ items: [] }),
      getTotal: () => get().items.reduce((s, i) => s + i.price * i.quantity, 0),
      getCount: () => get().items.reduce((s, i) => s + i.quantity, 0),
    }),
    { name: "vortex-cart" }
  )
);
