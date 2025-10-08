import {Product} from "../interfaces/product.interface";
import {useProductsStore} from "../stores/products.store";

import {ProductCard} from "./ProductCard";
import {Pagination} from "./ui/Pagination";

interface ProductListProps {
  products: Product[];
}

export const ProductList = ({products}: ProductListProps) => {
  const currentPage = useProductsStore((state) => state.currentPage);
  const totalPages = useProductsStore((state) => state.totalPages);
  const setPage = useProductsStore((state) => state.setPage);

  return (
    <section className="mb-4 grid grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      <Pagination
        className="col-span-full"
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </section>
  );
};
