import ExpensesView from "@/modules/expenses/expenses-view";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/expenses")({
  component: RouteComponent,
});

function RouteComponent() {
  return <ExpensesView />;
}
