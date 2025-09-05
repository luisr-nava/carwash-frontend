import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ParamsProduct, ProductsResponse } from "../interfaces";
import { fetchProducts } from "../services/product.services";

const EMPTY: ProductsResponse = {
  items: [],
  meta: { total: 0, page: 1, limit: 10, totalPages: 0 },
};
export const useProductsQuery = (params: ParamsProduct) => {
  const initialParams: ParamsProduct = {
    search: params.search ?? "",
    limit: params.limit ?? 10,
    page: params.page ?? 1,
    dateFrom: params.dateFrom ?? "",
    dateTo: params.dateTo ?? "",
  };

  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ["products", initialParams],
    queryFn: () => fetchProducts(initialParams),
    placeholderData: keepPreviousData,
  });

  return {
    data: data ?? EMPTY,
    isFetching,
    error,
    refetch,
  };
};
