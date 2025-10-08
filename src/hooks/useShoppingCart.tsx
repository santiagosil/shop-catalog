import {useMemo} from "react";

import {useCartStore} from "../stores/cart.store";

export const useShoppingCart = (productId: number) => {
  const productsCart = useCartStore((store) => store.products);
  const incrementProduct = useCartStore((store) => store.incrementProduct);
  const decrementProduct = useCartStore((store) => store.decrementProduct);
  const setQuantity = useCartStore((store) => store.setQuantity);
  const removeProduct = useCartStore((store) => store.removeProduct);
  const countInCart = useMemo(
    () => productsCart.find((p) => p.id === productId)?.quantity ?? 0,
    [productsCart, productId],
  );

  return {
    productsCart,
    incrementProduct,
    decrementProduct,
    setQuantity,
    countInCart,
    removeProduct,
  };
};
