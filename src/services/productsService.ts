import {ProductSchema} from "../interfaces/product.interface";

export const getAllProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();

  return ProductSchema.array().parse(data);
};

export const getProductById = async (id: number) => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  const data = await response.json();

  return ProductSchema.parse(data);
};
