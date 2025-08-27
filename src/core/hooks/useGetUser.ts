// hooks/useGetUser.ts
import { useQuery } from "@tanstack/react-query";
import type { ShopDashboard } from "../interfaces";
import { getShopUser } from "../auth/get-user";

export function useGetUser() {
  const {
    data,
    isFetching: isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () => getShopUser(),
  });

  // Defaults para evitar undefined en el front
  const defaultValues: ShopDashboard = {
    shop: { id: "", name: "", email: "" },
    stats: {
      today: {
        salesTotal: 0,
        canceledSalesTotal: 0,
        expensesTotal: 0,
        canceledExpensesTotal: 0,
      },
      month: {
        salesTotal: 0,
        canceledSalesTotal: 0,
        expensesTotal: 0,
        canceledExpensesTotal: 0,
      },
      productsCount: 0,
    },
    cashflowToday: null,
    latest: {
      products: [],
      sales: [],
      expenses: [],
    },
  };

  return {
    data: data || defaultValues,
    isLoading,
    error,
    refetch,
  };
}
