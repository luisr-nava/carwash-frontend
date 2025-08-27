import { Pagination, Select, SelectItem } from "@heroui/react";

export default function BottomContent() {
  return (
    <div>
      <div className="flex w-full">
        <div className="grid w-1/2 justify-end">
          <Pagination
            isCompact
            showControls
            showShadow
            color="default"
            classNames={{
              item: "cursor-pointer",
              next: "cursor-pointer",
              prev: "cursor-pointer",
            }}
            page={page}
            total={pages}
            onChange={setPage}
          />
        </div>
        <div className="grid w-1/2 justify-end">
          <Select
            onChange={onRowsPerPageChange}
            className="w-20"
            disableSelectorIconRotation
            defaultSelectedKeys={["5"]}
            color="default"
            classNames={{
              popoverContent: "bg-neutral-900 text-neutral-100 ",
              listbox: "bg-transparent",
            }}
          >
            <SelectItem key="5" color="default">
              5
            </SelectItem>
            <SelectItem key="10" color="default">
              10
            </SelectItem>
            <SelectItem key="15" color="default">
              15
            </SelectItem>
          </Select>
        </div>
      </div>
    </div>
  );
}
