import {ArrowLeft} from "lucide-react";
import {NavLink} from "react-router";

import {ShoppingCart} from "../components/cart/ShoppingCart";
import {CartPromoCode} from "../components/cart/CartPromoCode";
import {CartCheckout} from "../components/cart/CartCheckout";

export const CartPage = () => {
  return (
    <main className="container mx-auto my-6">
      <NavLink
        className="flex items-center gap-2 text-sm hover:underline active:text-blue-600"
        to="/"
      >
        <ArrowLeft />
        <span>Back to Products</span>
      </NavLink>
      <div className="my-4 flex flex-col gap-6 rounded-lg bg-white p-4 shadow-lg">
        <ShoppingCart />
        <CartPromoCode />
        <CartCheckout />
      </div>
    </main>
  );
};
