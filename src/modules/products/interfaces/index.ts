import type { ShopMini } from "@/core/interfaces";

export interface Product {
  id: string;
  shop: ShopMini;
  name: string;
  description: string;
  price: number;
  createdAt: string;
  updatedAt: string;
  shop_id: string;
}

export interface ProductsMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductsResponse {
  items: Product[];
  meta: ProductsMeta;
}

export interface ParamsProduct {
  search?: string;
  limit?: number;
  page?: number;
  dateFrom?: string;
  dateTo?: string;
}

export interface CreateProductDto
  extends Pick<Product, "name" | "description" | "price"> {}

export interface UpdateProductDto
  extends Pick<Product, "description" | "price"> {}
