import {Filter} from "lucide-react";
import {useEffect, useReducer} from "react";

import {SearchInput} from "../components/ui/SearchInput";
import {Select} from "../components/ui/Select";
import {useProductsStore} from "../stores/products.store";
import {ProductList} from "../components/ProductList";
import {Button} from "../components/ui/Button";
import {FilterProps} from "../interfaces/filterProps.interface";
import {getAllProducts} from "../services/productsService";

export default function CatalogPage() {
  const pagedProducts = useProductsStore((state) => state.pagedProducts);
  const setPage = useProductsStore((state) => state.setPage);
  const setFilters = useProductsStore((state) => state.setFilters);
  const setProducts = useProductsStore((state) => state.setProducts);
  const [filters, dispatch] = useReducer(
    (state: FilterProps, action: Partial<FilterProps>) => ({...state, ...action}),
    {
      search: "",
      category: "",
    },
  );

  useEffect(() => {
    getAllProducts().then((products) => {
      setProducts(products);
      setPage(1);
    });
  }, []);

  return (
    <main className="container mx-auto pb-2">
      <nav className="my-6 flex gap-4">
        <SearchInput
          className="w-full"
          value={filters.search}
          onChange={(e) => dispatch({search: e.target.value})}
        />
        <Select value={filters.category} onChange={(e) => dispatch({category: e.target.value})} />
        <Button
          variant="secondary"
          onClick={() => {
            setFilters(filters);
            setPage(1);
          }}
        >
          <Filter className="size-4" />
          <span>Filters</span>
        </Button>
      </nav>
      <ProductList products={pagedProducts} />
    </main>
  );
}
