import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";

import {ProductCart} from "../interfaces/productCart.interface";
import {Product} from "../interfaces/product.interface";

interface ProductsStore {
  products: ProductCart[];
  incrementProduct: (product: Product) => void;
  decrementProduct: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeProduct: (productId: number) => void;
}

export const useCartStore = create<ProductsStore>()(
  persist(
    (set) => ({
      products: [],
      incrementProduct: (product) =>
        set((state) => {
          const exists = state.products.find((p) => p.id === product.id);

          if (exists) {
            return {
              products: state.products.map((p) =>
                p.id === product.id ? {...p, quantity: p.quantity + 1} : p,
              ),
            };
          }

          return {products: [...state.products, {...product, quantity: 1}]};
        }),
      decrementProduct: (productId) =>
        set((state) => {
          const product = state.products.find((p) => p.id === productId);

          if (!product) return {products: state.products};
          if (product.quantity <= 1) {
            return {
              products: state.products.filter((p) => p.id !== productId),
            };
          }

          return {
            products: state.products.map((p) =>
              p.id === productId ? {...p, quantity: p.quantity - 1} : p,
            ),
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === productId ? {...p, quantity} : p)),
        })),
      removeProduct: (productId) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        })),
    }),
    {name: "cart-storage", storage: createJSONStorage(() => sessionStorage)},
  ),
);
