import {Lock, ShieldHalf} from "lucide-react";
import {useMemo} from "react";
import {useNavigate} from "react-router";

import {Button} from "../ui/Button";
import {useCartStore} from "../../stores/cart.store";

export const CartCheckout = () => {
  const navigate = useNavigate();
  const products = useCartStore((store) => store.products);
  const subtotal = useMemo(
    () => products.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [products],
  );
  const tax = useMemo(() => subtotal * 0.08, [subtotal]);

  return (
    <section className="flex w-full flex-col gap-2 [&_p]:flex [&_p]:items-center [&_p]:justify-between [&_p]:text-gray-500">
      <p>
        <span>Subtotal ({products.length} items)</span>
        <span>${subtotal.toFixed(2)}</span>
      </p>
      <p>
        <span>Shipping</span>
        <span>Free</span>
      </p>

      <p>
        <span>Tax</span>
        <span>${tax.toFixed(2)}</span>
      </p>
      <p className="border-t border-gray-200 pt-2 font-bold !text-black">
        <span>Total</span>
        <span>${(subtotal + tax).toFixed(2)}</span>
      </p>
      <div className="my-2 flex w-full gap-2">
        <Button className="w-full font-semibold">
          <Lock className="size-4" />
          <span>Proceed to Checkout</span>
        </Button>
        <Button className="w-full font-semibold" variant="secondary" onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </div>
      <p className="mx-auto mt-8 gap-2 text-sm text-gray-400">
        <ShieldHalf className="size-4" />
        <span>Secure Payment</span>
      </p>
    </section>
  );
};
