import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Pagination,
  Select,
  SelectItem,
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

  // paginación que controlás vos
  // page: number;
  // total: number;
  // setPage: React.Dispatch<React.SetStateAction<number>>;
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
  // page,
  // total: pages,
  // setPage,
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
      // bottomContent={
      //   <div className="flex w-full">
      //     <div className="grid w-1/2 justify-end">
      //       <Pagination
      //         isCompact
      //         showControls
      //         showShadow
      //         color="default"
      //         classNames={{
      //           item: "cursor-pointer",
      //           next: "cursor-pointer",
      //           prev: "cursor-pointer",
      //         }}
      //         page={page}
      //         total={pages}
      //         onChange={setPage}
      //       />
      //     </div>
      //     <div className="grid w-1/2 justify-end">
      //       <Select
      //         onChange={onRowsPerPageChange}
      //         className="w-20"
      //         disableSelectorIconRotation
      //         defaultSelectedKeys={["5"]}
      //         color="default"
      //         classNames={{
      //           popoverContent: "bg-neutral-900 text-neutral-100 ",
      //           listbox: "bg-transparent",
      //         }}
      //       >
      //         <SelectItem key="5" color="default">
      //           5
      //         </SelectItem>
      //         <SelectItem key="10" color="default">
      //           10
      //         </SelectItem>
      //         <SelectItem key="15" color="default">
      //           15
      //         </SelectItem>
      //       </Select>
      //     </div>
      //   </div>
      // }
      bottomContentPlacement="outside"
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
