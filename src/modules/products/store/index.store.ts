import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { ProductsEntity } from "./types/product.entity";
import { useProductSlice } from "./slices/product.slice";

export const productsStore = create<ProductsEntity>()(
  devtools(
    (...a) => {
      const initialState = {
        ...useProductSlice(...a),
      };
      return {
        ...initialState,
      };
    },
    { name: "Products Store" },
  ),
);
