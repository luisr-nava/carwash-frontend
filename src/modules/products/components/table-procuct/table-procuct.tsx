import {
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/solid";
import { CustomTable } from "@/components";
import useProductHook from "../../hooks/product.hook";
import type { Product } from "../../interfaces";

export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

type ColumnKey = "name" | "price" | "description" | "actions";

export default function ProductTable() {
  const {
    items,
    meta,
    selectedKeys,
    setSelectedKeys,
    sortDescriptor,
    setSortDescriptor,
    setPage,
    onRowsPerPageChange,
  } = useProductHook();

  const renderCell = (product: Product, columnKey: ColumnKey) => {
    switch (columnKey) {
      case "name":
        return (
          <div className="flex flex-col">
            <p className="font-medium">{product.name}</p>
          </div>
        );
      case "description":
        return product.description ? (
          <p className="text-default-400 line-clamp-1 text-xs">
            {product.description}
          </p>
        ) : null;

      case "price":
        return (
          <span className="tabular-nums">
            ${Number(product.price).toFixed(2)}
          </span>
        );

      case "actions":
        return (
          <div className="relative flex items-center justify-end gap-2">
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly size="sm" variant="light">
                  <EllipsisVerticalIcon className="size-4" />
                </Button>
              </DropdownTrigger>
              <DropdownMenu
                onAction={(key) => {
                  if (key === "edit") {
                    console.log("Editar", product.id);
                  }
                  if (key === "delete") {
                    console.log("Eliminar", product.id);
                  }
                }}
              >
                <DropdownItem key="edit">Editar</DropdownItem>
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  Eliminar
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        );
      default:
        return (product as any)[columnKey];
    }
  };

  return (
    <CustomTable<Product, ColumnKey>
      selectionMode="multiple"
      items={items}
      columns={[
        { name: "Nombre", uid: "name", sortable: true },
        { name: "Descripción", uid: "description", sortable: true },
        { name: "Precio", uid: "price", sortable: true },
        { name: "Acciones", uid: "actions" },
      ]}
      renderCell={(item, columnKey) => renderCell(item, columnKey as ColumnKey)}
      getRowKey={(item) => item.id}
      selectedKeys={
        new Set(
          Array.from(selectedKeys, (k) =>
            typeof k === "bigint" ? k.toString() : k,
          ),
        )
      }
      sortDescriptor={sortDescriptor}
      onRowsPerPageChange={onRowsPerPageChange}
      // page={meta.page}
      // total={meta.totalPages}
      // setPage={(value) =>
      //   setPage(typeof value === "function" ? value(0) : value)
      // }
      onSelectionChange={setSelectedKeys}
      onSortChange={setSortDescriptor}
    />
  );
}
