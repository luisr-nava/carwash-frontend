import React, { useMemo } from "react";
import { useExpensesQuery } from "./expense.queriea";
import type { Expense } from "../interfaces";

const useExpenseHook = () => {
  const { data } = useExpensesQuery({ page: 1, limit: 10, search: "" });
  const items: Expense[] = data.items ?? [];
  const meta = data.meta ?? { total: 0, page: 1, limit: 10, totalPages: 0 };

  const sortedExpenses = useMemo(() => {
    // const con
  }, []);
  return {
    items: sortedExpenses,
    meta,
  };
};

export default useExpenseHook;
