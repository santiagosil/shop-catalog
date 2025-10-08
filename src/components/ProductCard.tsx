import {Plus} from "lucide-react";
import {NavLink} from "react-router";

import {Product} from "../interfaces/product.interface";
import {useCartStore} from "../stores/cart.store";

import {Button} from "./ui/Button";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({product}: ProductCardProps) => {
  const addProduct = useCartStore((state) => state.incrementProduct);

  return (
    <article className="flex flex-col justify-between gap-2 rounded-lg p-2 shadow-lg">
      <img
        alt={product.title}
        className="mx-auto my-auto w-2/3 object-cover"
        height={300}
        src={product.image}
        width={200}
      />
      <div className="flex flex-col gap-2 p-2">
        <NavLink
          className="text-sm font-semibold text-balance hover:underline active:text-blue-600"
          to={`/product/${product.id}`}
        >
          {product.title}
        </NavLink>
        <p className="over line-clamp-2 text-xs text-gray-600">{product.description}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xl font-bold">${product.price}</span>
          <Button variant="primary" onClick={() => addProduct(product)}>
            <Plus /> <span>Add</span>
          </Button>
        </div>
      </div>
    </article>
  );
};
