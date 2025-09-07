import { Pagination, Select, SelectItem } from "@heroui/react";
import { expensesStore } from "../../store/index.store";

export default function BottomContent() {
  const { page, setPage, total, rowsPerPage, setRowsPerPage } = expensesStore();

  const handleRowsPerPageSelection = (keys: "all" | Set<React.Key>) => {
    const value = String(Array.from(keys)[0] ?? "");
    if (!value) return;

    const n = Number(value);
    if (n === rowsPerPage) return;
    setRowsPerPage(n);
    setPage(1);
  };
  return (
    <div>
      <div className="flex w-full">
        <Pagination
          isCompact
          showControls
          showShadow
          color="default"
          className="mx-auto content-center"
          classNames={{
            item: "cursor-pointer",
            next: "cursor-pointer",
            prev: "cursor-pointer",
          }}
          page={page}
          total={total}
          onChange={setPage}
        />
        <Select
          aria-label="Filas por página"
          className="absolute right-10 w-20"
          disableSelectorIconRotation
          selectedKeys={[String(rowsPerPage)]}
          onSelectionChange={handleRowsPerPageSelection}
          selectionMode="single"
          disallowEmptySelection
          color="default"
          classNames={{
            popoverContent: "bg-neutral-900 text-neutral-100",
            listbox: "bg-transparent",
          }}
        >
          <SelectItem key="5">5</SelectItem>
          <SelectItem key="10">10</SelectItem>
          <SelectItem key="15">15</SelectItem>
        </Select>
      </div>
    </div>
  );
}
