import {ShoppingCart} from "lucide-react";
import {NavLink} from "react-router";

import {useCartStore} from "../stores/cart.store";

export const Header = () => {
  const products = useCartStore((store) => store.products);

  return (
    <header className="py-2 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-black/80">ShopCatalog</h1>
        <NavLink
          className="relative flex size-8 cursor-pointer items-center rounded-lg px-1 transition-colors hover:bg-gray-200 active:bg-gray-200"
          to={"/cart"}
        >
          <ShoppingCart className="size-5 text-gray-500" fill="currentColor" />
          <div className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-xs text-white">
            {products.length}
          </div>
        </NavLink>
      </div>
    </header>
  );
};
