import {create} from "zustand";

import {products} from "../mocks/products";
import {Product} from "../interfaces/product.interface";
import {FilterProps} from "../interfaces/filterProps.interface";

interface ProductsStore {
  products: Product[];
  filteredProducts: Product[];
  pagedProducts: Product[];

  currentPage: number;
  totalPages: number;
  setProducts: (products: Product[]) => void;
  setPage: (page: number) => void;
  setFilters: (filters: FilterProps) => void;
  getCategories: () => string[];
}

export const useProductsStore = create<ProductsStore>()((set, get) => ({
  products,
  filteredProducts: [],
  pagedProducts: [],

  currentPage: 1,
  totalPages: 5,
  setProducts: (products: Product[]) =>
    set({
      products,
      filteredProducts: products,
      totalPages: Math.ceil(products.length / 4),
      currentPage: 1,
    }),

  setPage: (page: number) => {
    if (page < 1 || page > 5) return;
    set({currentPage: page});
    set({pagedProducts: get().filteredProducts.slice((page - 1) * 4, page * 4)});
  },

  setFilters: (filters: FilterProps) => {
    const filtered = get().products.filter((product) => {
      return (
        product.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.category ? product.category === filters.category : true)
      );
    });

    set({filteredProducts: filtered, currentPage: 1, totalPages: Math.ceil(filtered.length / 4)});
  },

  getCategories: () => {
    const categories = products.map((product) => product.category);

    return Array.from(new Set(categories));
  },
}));
