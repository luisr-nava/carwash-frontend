import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ParamsExpense } from "../interfaces";
import { fetchExpenses } from "../services/expense.services";

const EMPTY = {
  items: [],
  meta: { total: 0, page: 1, limit: 10, totalPages: 0 },
};

export const useExpensesQuery = (params: ParamsExpense) => {
  const initialParams: ParamsExpense = {
    search: params.search ?? "",
    limit: params.limit ?? 10,
    page: params.page ?? 1,
    dateFrom: params.dateFrom ?? "",
    dateTo: params.dateTo ?? "",
  };

  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ["expenses", initialParams],
    queryFn: () => fetchExpenses(initialParams),
    placeholderData: keepPreviousData,
  });

  return {
    data: data ?? EMPTY,
    isFetching,
    error,
    refetch,
  };
};
