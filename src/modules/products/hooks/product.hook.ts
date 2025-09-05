import { useMemo, useCallback, useEffect } from "react";
import { useProductsQuery } from "./products.queries";
import type { Product } from "../interfaces";
import { productsStore } from "../store/index.store";
import { useDeleteProductMutation } from "./product.mutation";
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
    setTotal,
    openEditModal,
  } = productsStore();

  const norm = (s: unknown) => String(s ?? "").toLowerCase();

  const { data, isFetching, error, refetch } = useProductsQuery({
    search,
    limit: rowsPerPage,
    page: Math.max(0, page - 1),
    dateFrom: dateFrom ?? "",
    dateTo: dateTo ?? "",
  });

  const items: Product[] = data?.items ?? [];
  const meta = data?.meta ?? { total: 0, page, limit: rowsPerPage, pages: 0 };

  useEffect(() => {
    setTotal?.(meta.totalPages);
  }, [meta.totalPages, setTotal]);

  const hasSearchFilter = Boolean(search);

  const filteredItems = useMemo(() => {
    let list = items;
    if (hasSearchFilter) {
      list = items.filter((p) => norm(p.name).includes(norm(search)));
    }
    return list;
  }, [items, search, hasSearchFilter]);

  const sortedItems = useMemo(() => {
    const { column, direction } = sortDescriptor || {};
    if (!column) return filteredItems;

    const getVal = (x: Product) => {
      const v = x[column as keyof Product];
      if (column === "price") return Number(v); // 👈 fuerza número
      if (column === "createdAt" || column === "updatedAt")
        return new Date(String(v)).getTime();
      return v as any;
    };

    return [...filteredItems].sort((a, b) => {
      const A = getVal(a);
      const B = getVal(b);
      const cmp = A < B ? -1 : A > B ? 1 : 0;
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

  const { mutate: deleteProduct } = useDeleteProductMutation();

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
  };
  return {
    // data
    items: sortedItems,
    meta,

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
    handleDeleteProduct,
    openEditModal,
  };
};

export default useProductHook;
