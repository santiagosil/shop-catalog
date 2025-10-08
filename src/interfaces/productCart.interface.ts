import {z} from "zod";

import {ProductSchema} from "./product.interface";

export const productCartSchema = ProductSchema.extend({
  quantity: z.number().min(1).default(1),
});

export type ProductCart = z.infer<typeof productCartSchema>;
