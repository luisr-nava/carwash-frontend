import type { StateCreator } from "zustand";
import type { ProductsEntity } from "../types/product.entity";
import type { Product } from "../../interfaces";
type ModalType = "create" | "update";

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
    total: 0,
    modalType: "create",
    editingProduct: null,

    setSearch: (v) => set({ search: v, page: 1 }),
    clearSearch: () => set({ search: "", page: 1 }),
    setRowsPerPage: (n) => set({ rowsPerPage: n, page: 1 }),
    setPage: (p) => set({ page: p }),
    setDateFrom: (d) => set({ dateFrom: d }),
    setDateTo: (d) => set({ dateTo: d }),
    setSelectedKeys: (k) => set({ selectedKeys: k }),
    setSortDescriptor: (sd) => set({ sortDescriptor: sd }),
    setTotal: (t) => set({ total: t }),

    onClear: () => set({ search: "", page: 1 }),
    setOpenModal: (v) => set({ openModal: v }),
    

    openCreateModal: () =>
      set({ openModal: true, modalType: "create", editingProduct: null }),

    openEditModal: (product: Product) =>
      set({ openModal: true, modalType: "update", editingProduct: product }),

    closeModal: () =>
      set({ openModal: false, modalType: "create", editingProduct: null }),
  };
};
