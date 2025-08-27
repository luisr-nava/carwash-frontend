import type { StateCreator } from "zustand";
import type { ProductsEntity } from "../types/product.entity";

export const useProductSlice: StateCreator<
  ProductsEntity,
  [["zustand/devtools", never]],
  [],
  ProductsEntity
> = (set) => {
  return {
    search: "",
    rowsPerPage: 5,
    page: 1,
    dateFrom: "",
    dateTo: "",
    selectedKeys: new Set<React.Key>(),
    sortDescriptor: { column: "name", direction: "ascending" },
    openModal: false,

    setSearch: (v) => set({ search: v, page: 1 }),
    clearSearch: () => set({ search: "", page: 1 }),
    setRowsPerPage: (n) => set({ rowsPerPage: n, page: 1 }),
    setPage: (p) => set({ page: p }),
    setDateFrom: (d) => set({ dateFrom: d }),
    setDateTo: (d) => set({ dateTo: d }),
    setSelectedKeys: (k) => set({ selectedKeys: k }),
    setSortDescriptor: (sd) => set({ sortDescriptor: sd }),

    onClear: () => set({ search: "", page: 1 }),
    setOpenModal: (v) => set({ openModal: v }),
  };
};
