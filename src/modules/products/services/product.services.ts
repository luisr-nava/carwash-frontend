import api from "@/config/axios";
import type { ParamsProduct, ProductsResponse } from "../interfaces";
import { cleanParams } from "@/helpers";

export const fetchProducts = async (
  params: ParamsProduct,
): Promise<ProductsResponse> => {
  const path = `/products`;
  const resp = await api.get(path, { params: cleanParams(params) });
  if (!resp) throw new Error("Failed to fetch products");
  return resp.data;
};
