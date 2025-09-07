import React, { useCallback, useEffect, useMemo } from "react";
import { useExpensesQuery } from "./expense.queries";
import type { Expense } from "../interfaces";
import { expensesStore } from "../store/index.store";
import { useToggleExpenseStatus } from "./expense.mutation";

const useExpenseHook = () => {
  const {
    search,
    setSearch,
    rowsPerPage,
    setRowsPerPage,
    page,
    setPage,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    selectedKeys,
    setSelectedKeys,
    sortDescriptor,
    setSortDescriptor,
    setTotal,
    openEditModal,
  } = expensesStore();
  const norm = (s: unknown) => String(s ?? "").toLowerCase();

  const { data } = useExpensesQuery({
    search,
    limit: rowsPerPage,
    page,
    dateFrom,
    dateTo,
  });

  const items: Expense[] = data.items ?? [];

  const meta = data.meta ?? { total: 0, page: 1, limit: 10, totalPages: 0 };

  useEffect(() => {
    setTotal?.(meta.totalPages);
  }, [meta.totalPages, setTotal]);

  const hasSearchFilter = Boolean(search);

  const filteredExpenses = useMemo(() => {
    let list = items;
    if (hasSearchFilter) {
      list = items.filter((expense) =>
        norm(expense.description).includes(norm(search)),
      );
    }
    return list;
  }, [items, search, hasSearchFilter]);

  const sortedExpenses = useMemo(() => {
    const { column, direction } = sortDescriptor || {};
    const getval = (x: Expense) => {
      const v = x[column as keyof Expense];
      if (column === "price") return Number(v); // 👈 fuerza número
      if (column === "createdAt" || column === "updatedAt")
        return new Date(String(v)).getTime();
      return v as any;
    };

    return [...filteredExpenses].sort((a, b) => {
      const A = getval(a);
      const B = getval(b);
      const cmp = A < B ? -1 : A > B ? 1 : 0;
      return direction === "descending" ? -cmp : cmp;
    });
  }, [filteredExpenses, sortDescriptor]);

  const onRowsPerPageChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setRowsPerPage(Number(e.target.value));
      setPage(1);
    },
    [],
  );

  const onSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const { mutate: updateStatus } = useToggleExpenseStatus();
  const handleToggleStatus = (id: string, current: boolean) => {
    updateStatus({ id, current });
  };
  return {
    items: sortedExpenses,
    meta,
    selectedKeys,
    setSelectedKeys,
    sortDescriptor,
    setSortDescriptor,
    onRowsPerPageChange,
    handleToggleStatus,
    openEditModal,
  };
};

export default useExpenseHook;
