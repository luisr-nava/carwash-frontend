import { ModalExpense, TableExpense, TopContent } from "./components";

export default function ExpensesView() {
  return (
    <>
      <div className="grid gap-5">
        <h2 className="text-4xl font-bold">Gastos</h2>
        <TopContent />
        <TableExpense />
        <ModalExpense />
      </div>
    </>
  );
}
