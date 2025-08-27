import type { SortDescriptor } from "@heroui/react";

export type RowKey = React.Key;
export type SelectionKeys = "all" | Set<RowKey>;

export interface ProductsEntity {
  search: string;
  rowsPerPage: number;
  page: number;
  dateFrom?: string;
  dateTo?: string;
  selectedKeys: SelectionKeys;
  sortDescriptor: SortDescriptor;
  openModal: boolean;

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
}
