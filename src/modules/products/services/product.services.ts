import api from "@/config/axios";
import type {
  CreateProductDto,
  ParamsProduct,
  Product,
  ProductsResponse,
  UpdateProductDto,
} from "../interfaces";
import { cleanParams } from "@/helpers";

export const fetchProducts = async (
  params: ParamsProduct,
): Promise<ProductsResponse> => {
  const path = `/products`;
  const resp = await api.get(path, { params: cleanParams(params) });
  if (!resp) throw new Error("Failed to fetch products");
  return resp.data;
};

export const createProduct = async (
  data: CreateProductDto,
): Promise<Product> => {
  const path = `/products`;
  const resp = await api.post(path, data);
  if (!resp) throw new Error("Failed to create product");
  return resp.data;
};

export const deleteProduct = async (id: string): Promise<Product> => {
  const path = `/products/${id}`;
  const resp = await api.delete(path);
  if (!resp) throw new Error("Failed to delete product");
  return resp.data;
};

export const updateProduct = async (
  id: string,
  data: UpdateProductDto,
): Promise<Product> => {
  const path = `/products/${id}`;
  const resp = await api.patch(path, data);
  if (!resp) throw new Error("Failed to update product");
  return resp.data;
};
