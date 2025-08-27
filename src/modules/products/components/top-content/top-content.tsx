import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/solid";
import { Button, Input } from "@heroui/react";
import { productsStore } from "../../store/index.store";

export default function TopContent() {
  const { onClear, search, setSearch, setOpenModal } = productsStore();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <Input
          isClearable
          className="w-full sm:max-w-[44%]"
          placeholder="Busca por nombre"
          startContent={<MagnifyingGlassIcon className="size-4" />}
          value={search}
          onClear={onClear}
          onValueChange={setSearch}
        />
        <div className="flex gap-3">
          <Button
            color="secondary"
            endContent={<PlusIcon className="size-4" />}
            onClick={() => setOpenModal(true)}
          >
            Crear
          </Button>
        </div>
      </div>
    </div>
  );
}
