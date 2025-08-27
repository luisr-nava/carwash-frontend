import { useMemo, useCallback } from "react";
import { useProductsQuery } from "./products.queries";
import type { Product } from "../interfaces";
import { productsStore } from "../store/index.store";
type RowKey = React.Key;
export type SelectionKeys = "all" | Set<RowKey>;

const useProductHook = () => {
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
  } = productsStore();

  const norm = (s: unknown) => String(s ?? "").toLowerCase();

  const { data, isFetching, error, refetch } = useProductsQuery({
    search,
    limit: rowsPerPage,
    page,
    dateFrom: dateFrom ?? "",
    dateTo: dateTo ?? "",
  });

  const items = data.items;

  const hasSearchFilter = Boolean(search);

  const filteredItems = useMemo(() => {
    let list = items;
    if (hasSearchFilter) {
      list = items.filter((p) => norm(p.name).includes(norm(search)));
    }
    return list;
  }, [items, search, hasSearchFilter]);

  const sortedItems = useMemo(() => {
    const { column, direction } = sortDescriptor;
    return [...filteredItems].sort((a: any, b: any) => {
      const first = a[column as keyof Product];
      const second = b[column as keyof Product];
      const cmp = first < second ? -1 : first > second ? 1 : 0;
      return direction === "descending" ? -cmp : cmp;
    });
  }, [filteredItems, sortDescriptor]);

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

  return {
    // data
    items: sortedItems,
    meta: data.meta,

    // estado tabla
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

    // flags
    isFetching,
    error,

    // handlers
    onRowsPerPageChange,
    onSearchChange,
    refetch,
  };
};

export default useProductHook;
