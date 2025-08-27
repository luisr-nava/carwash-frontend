import type { ShopMini } from "@/core/interfaces";

export interface Product {
  id: string;
  shop: ShopMini;
  name: string;
  description: string;
  price: string;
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
