import {useCartStore} from "../../stores/cart.store";

import {ProductShoppingCart} from "./ProductShoppingCart";

export const ShoppingCart = () => {
  const cartProducts = useCartStore((store) => store.products);
  const products = useCartStore((store) => store.products);

  return (
    <section className="">
      <header className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">Shopping Cart</h3>
        <span className="text-sm text-gray-500">{cartProducts.length} items</span>
      </header>
      <div className="grid">
        {products.map((product) => (
          <ProductShoppingCart key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
