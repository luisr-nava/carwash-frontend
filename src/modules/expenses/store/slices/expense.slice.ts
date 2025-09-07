import type { StateCreator } from "zustand";
import type { ExpensesEntity } from "../types/expense.entity";
import type { Expense } from "../../interfaces";

export const useExpenseSlice: StateCreator<
  ExpensesEntity,
  [["zustand/devtools", never]],
  [],
  ExpensesEntity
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
    editingExpense: null,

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
      set({ openModal: true, modalType: "create", editingExpense: null }),

    openEditModal: (expense: Expense) =>
      set({ openModal: true, modalType: "update", editingExpense: expense }),

    closeModal: () =>
      set({ openModal: false, modalType: "create", editingExpense: null }),
  };
};
