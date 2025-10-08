import {ArrowLeft} from "lucide-react";
import {NavLink, useParams} from "react-router";
import {useEffect, useState} from "react";

import {ProductDetail} from "../components/ProductDetail";
import {Product} from "../interfaces/product.interface";
import {getProductById} from "../services/productsService";

export const ProductDetailsPage = () => {
  const {productId} = useParams();
  const [product, setProduct] = useState<Product | undefined>();

  useEffect(() => {
    if (productId) {
      getProductById(Number(productId)).then((p) => setProduct(p));
    }
  }, [productId]);

  return (
    <main className="container mx-auto my-6">
      <NavLink
        className="flex items-center gap-2 text-sm hover:underline active:text-blue-600"
        to="/"
      >
        <ArrowLeft />
        <span>Back to Products</span>
      </NavLink>
      {product && <ProductDetail product={product} />}
    </main>
  );
};
