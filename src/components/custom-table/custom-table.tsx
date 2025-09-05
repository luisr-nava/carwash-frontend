import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/react";
import type { ReactNode } from "react";
import type { Key } from "@react-types/shared";
import type { TableProps } from "@heroui/react"; // 👈 clave

type ColumnDef<CK extends string> = {
  name: string;
  uid: CK;
  sortable?: boolean;
};

type ColorTable =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

type ExtraProps<T extends object, CK extends string> = {
  columns: ReadonlyArray<ColumnDef<CK>>;
  items: ReadonlyArray<T>;
  renderCell: (item: T, columnKey: CK) => ReactNode;
  getRowKey: (item: T) => Key;
  onRowsPerPageChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;

  emptyContent?: ReactNode;
  color?: ColorTable;
};

type CustomTableProps<T extends object, CK extends string> = ExtraProps<T, CK> &
  Omit<TableProps<T>, "children" | "items" | "aria-label" | "columns">;

export default function CustomTable<T extends object, CK extends string>({
  // tus props
  columns,
  items,
  renderCell,
  getRowKey,
  onRowsPerPageChange,
  emptyContent = "No items found",
  color = "default",
  ...tableProps
}: CustomTableProps<T, CK>) {
  return (
    <Table
      {...tableProps}
      isHeaderSticky
      aria-label="Tabla de Productos"
      topContentPlacement="outside"
      bottomContentPlacement="outside"
      total={100}
      color={color}
    >
      <TableHeader columns={Array.from(columns)}>
        {(column) => (
          <TableColumn
            key={column.uid}
            align={column.uid === ("actions" as CK) ? "center" : "start"}
            allowsSorting={column.sortable}
          >
            {column.name}
          </TableColumn>
        )}
      </TableHeader>

      <TableBody emptyContent={emptyContent} items={items}>
        {(item) => (
          <TableRow key={getRowKey(item)}>
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey as CK)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
