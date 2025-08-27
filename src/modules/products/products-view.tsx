import { ModalProduct, TableProduct, TopContent } from "./components";

export default function ProductsView() {
  return (
    <>
      <div className="grid gap-5">
        <TopContent />
        <TableProduct />
      </div>
      <ModalProduct />
    </>
  );
}
