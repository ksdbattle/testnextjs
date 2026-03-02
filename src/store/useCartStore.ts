// src/store/useCartStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // 【新加】引入持久化插件

interface CartState {
  items: any[];
  isCartOpen: boolean;
  addToCart: (product: any) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, delta: number) => void;
  toggleCart: () => void;
  clearCart: () => void;
}

// 【修改点】create 后面多了个括号包裹 persist
export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isCartOpen: false,

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

      addToCart: (product) => set((state) => {
        const existing = state.items.find(i => i.id === product.id);
        if (existing) {
          return {
            items: state.items.map(i => i.id === product.id 
              ? { ...i, quantity: (i.quantity || 1) + 1 } : i),
            isCartOpen: true 
          };
        }
        return { items: [...state.items, { ...product, quantity: 1 }], isCartOpen: true };
      }),

      removeFromCart: (id) => set((state) => ({
        items: state.items.filter(i => i.id !== id)
      })),

      updateQuantity: (id, delta) => set((state) => ({
        items: state.items.map(i => 
          i.id === id ? { ...i, quantity: Math.max(1, (i.quantity || 1) + delta) } : i
        )
      })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage', // 【新加】在 localStorage 里的 key 名字
    }
  )
);