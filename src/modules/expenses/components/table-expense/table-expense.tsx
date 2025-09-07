import {
  Button,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  DropdownItem,
  Tooltip,
} from "@heroui/react";
import {
  EllipsisVerticalIcon,
  PencilSquareIcon,
  PowerIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import { CustomTable } from "@/components";
import type { Expense } from "../../interfaces";
import useExpenseHook from "../../hooks/expense.hook";

export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
}

type ColumnKey = "amount" | "description" | "is_canceled" | "actions";

export default function ExpenseTable() {
  const {
    items,
    selectedKeys,
    setSelectedKeys,
    sortDescriptor,
    setSortDescriptor,
    onRowsPerPageChange,
    handleToggleStatus,
    openEditModal,
  } = useExpenseHook();

  const renderCell = (expense: Expense, columnKey: ColumnKey) => {
    switch (columnKey) {
      case "amount":
        return (
          <div className="flex justify-center">
            <p className="font-medium">${expense.amount}</p>
          </div>
        );
      case "description":
        return expense.description ? (
          <div className="flex justify-center">
            <p className="text-default-400 line-clamp-1 text-xs">
              {expense.description}
            </p>
          </div>
        ) : null;

      case "is_canceled":
        return expense.is_canceled ? (
          <div className="flex justify-center">
            <p className="inline-flex rounded-3xl border border-red-400 bg-red-300 px-2 text-center">
              Cancelado
            </p>
          </div>
        ) : (
          <div className="flex justify-center">
            <p className="inline-flex rounded-3xl border border-green-400 bg-green-300 px-2 text-center">
              Activo
            </p>
          </div>
        );

      case "actions":
        return (
          <div className="flex items-center justify-center gap-6">
            <Tooltip color="secondary" content="Editar gasto">
              <button
                className="text-secondary cursor-pointer text-lg active:opacity-50"
                onClick={() => openEditModal(expense)}
              >
                <PencilSquareIcon className="size-5" />
              </button>
            </Tooltip>
            <Tooltip
              color={expense.is_canceled ? "success" : "danger"}
              content={
                expense.is_canceled ? "Marcar activo" : "Marcar cancelado"
              }
            >
              <button
                className={
                  (expense.is_canceled ? "text-success" : "text-danger") +
                  " cursor-pointer text-lg active:opacity-50"
                }
                onClick={() =>
                  handleToggleStatus(expense.id, expense.is_canceled)
                }
              >
                <PowerIcon className="size-5" />
              </button>
            </Tooltip>
            {/* 
            <Tooltip color="danger" content="Cancelar gasto">
              <button
                className="text-danger cursor-pointer text-lg active:opacity-50"
                onClick={() => handleDeleteExpense(expense.id)}
              >
                <TrashIcon className="size-5" />
              </button>
            </Tooltip> */}
          </div>
        );
      default:
        return (items as any)[columnKey];
    }
  };
  const columns: { name: string; uid: ColumnKey; sortable?: boolean }[] = [
    { name: "Descripción", uid: "description", sortable: true },
    { name: "Precio", uid: "amount", sortable: true },
    { name: "Estado", uid: "is_canceled", sortable: true },
    { name: "Acciones", uid: "actions" },
  ];
  return (
    <CustomTable<Expense, ColumnKey>
      items={items}
      columns={columns}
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
      onSelectionChange={setSelectedKeys}
      onSortChange={setSortDescriptor}
    />
  );
}
