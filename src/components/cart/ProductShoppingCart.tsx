import {Trash} from "lucide-react";

import {ProductCart} from "../../interfaces/productCart.interface";
import {ControlsCount} from "../ui/ControlsCount";
import {useShoppingCart} from "../../hooks/useShoppingCart";

interface ProductShoppingCartProps {
  product: ProductCart;
}

export const ProductShoppingCart = ({product}: ProductShoppingCartProps) => {
  const {incrementProduct, decrementProduct, setQuantity, removeProduct, countInCart} =
    useShoppingCart(product.id);

  return (
    <article className="flex items-center p-4 shadow-lg">
      <img alt={product.title} className="object-cover" src={product.image} width={64} />
      <div className="mx-4">
        <h3 className="font-bold">{product.title}</h3>
        <p className="line-clamp-1">{product.description}</p>
        <p className="flex items-center gap-2">
          <span className="font-medium text-blue-500">In Stock</span>
          <button
            className="flex cursor-pointer items-center gap-1 font-medium text-red-500 hover:underline"
            onClick={() => removeProduct(product.id)}
          >
            <Trash className="size-4" /> <span>Remove</span>
          </button>
        </p>
      </div>
      <div className="flex h-fit min-w-48 justify-between">
        <ControlsCount
          value={countInCart}
          onDecrement={() => decrementProduct(product.id)}
          onIncrement={() => incrementProduct(product)}
          onSetValue={(value) => setQuantity(product.id, value)}
        />
        <div className="flex flex-col text-right">
          <span className="h-fit font-semibold">
            ${(product.price * product.quantity).toFixed(2)}
          </span>
          <span className="text-xs font-medium text-gray-400">${product.price} each</span>
        </div>
      </div>
    </article>
  );
};
