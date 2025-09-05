import { ModalProduct, TableProduct, TopContent } from "./components";
import { BottomContent } from "./components/bottom-content";

export default function ProductsView() {
  return (
    <>
      <div className="grid gap-5">
        <h2 className="text-4xl font-bold">Productos</h2>
        <TopContent />
        <TableProduct />
        <BottomContent />
      </div>
      <ModalProduct />
    </>
  );
}
