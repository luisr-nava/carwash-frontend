import type { SortDescriptor } from "@heroui/react";
import type { Expense } from "../../interfaces";

export type RowKey = React.Key;
export type SelectionKeys = "all" | Set<RowKey>;
type ModalType = "create" | "update";

export interface ExpensesEntity {
  search: string;
  rowsPerPage: number;
  page: number;
  dateFrom?: string;
  dateTo?: string;
  selectedKeys: SelectionKeys;
  sortDescriptor: SortDescriptor;
  openModal: boolean;
  total: number;
  modalType: ModalType;
  editingExpense: Expense | null;

  setTotal: (t: number) => void;
  setSearch: (v: string) => void;
  clearSearch: () => void;
  setRowsPerPage: (n: number) => void;
  setPage: (p: number) => void;
  setDateFrom: (d?: string) => void;
  setDateTo: (d?: string) => void;
  setSelectedKeys: (k: SelectionKeys) => void;
  setSortDescriptor: (sd: SortDescriptor) => void;
  onClear: () => void;
  setOpenModal: (open: boolean) => void;
  openCreateModal: () => void;
  openEditModal: (expense: Expense) => void;
  closeModal: () => void;
}
