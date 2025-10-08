import {ShoppingCart} from "lucide-react";

import {Product} from "../interfaces/product.interface";
import {useShoppingCart} from "../hooks/useShoppingCart";

import {Button} from "./ui/Button";
import {Rating} from "./ui/Rating";
import {ControlsCount} from "./ui/ControlsCount";

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail = ({product}: ProductDetailProps) => {
  const {incrementProduct, decrementProduct, setQuantity, countInCart} = useShoppingCart(
    product.id,
  );

  return (
    <section className="grid w-full grid-cols-2 gap-4">
      <img alt={product.title} className="m-auto w-2/3" src={product.image} />

      <article className="flex flex-col gap-2">
        <span className="text-sm text-gray-500">{product.category}</span>
        <h1 className="text-xl font-bold text-balance">{product.title}</h1>
        <Rating count={product.rating.count} rating={product.rating.rate} />
        <p className="my-2 text-2xl font-bold">${product.price}</p>
        <p className="font-semibold">Description</p>
        <p className="text-pretty">{product.description}</p>
        <div className="mt-2 flex gap-2">
          <ControlsCount
            value={countInCart}
            onDecrement={() => decrementProduct(product.id)}
            onIncrement={() => incrementProduct(product)}
            onSetValue={(value) => setQuantity(product.id, value)}
          />
          <Button className="w-full" variant="primary">
            <ShoppingCart className="size-4" fill="currentColor" />
            <span>Add to cart</span>
          </Button>
        </div>
      </article>
    </section>
  );
};
