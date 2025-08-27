import { useGetUser } from "@/core/hooks/useGetUser";
import { Card } from "./components";

export default function Dashboard() {
  const {
    data: { stats, latest },
  } = useGetUser();
  const todayBalance = stats.today.salesTotal - stats.today.expensesTotal;
  const monthBalance = stats.month.salesTotal - stats.month.expensesTotal;

  return (
    <div className="grid space-y-7">
      <div>
        <h2 className="mb-4 text-2xl font-bold text-white">Hoy</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          <Card title="Ventas" amount={stats.today.salesTotal} />
          <Card title="Gastos" amount={stats.today.expensesTotal} />
          <Card
            title="Ventas Canceladas"
            amount={stats.today.canceledSalesTotal}
          />
          <Card
            title="Gastos Cancelados"
            amount={stats.today.canceledExpensesTotal}
          />
          <Card title="Balance" amount={todayBalance} />
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-bold text-white">Este Mes</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
          <Card title="Ventas" amount={stats.month.salesTotal} />
          <Card title="Gastos" amount={stats.month.expensesTotal} />
          <Card
            title="Ventas Canceladas"
            amount={stats.month.canceledSalesTotal}
          />
          <Card
            title="Gastos Cancelados"
            amount={stats.month.canceledExpensesTotal}
          />
          <Card title="Balance" amount={monthBalance} />
        </div>
      </div>

      <div className="mt-10 rounded-lg bg-gray-500/10 p-6 shadow-lg">
        <h2 className="mb-4 text-2xl font-bold text-white">
          Últimos Movimientos
        </h2>
        <ul className="space-y-3 text-gray-300 text-xl">
          {latest.sales.map((s) => (
            <li
              key={s.id}
              className={`rounded-md p-3 ${
                s.is_canceled
                  ? "bg-red-500/10 text-red-400"
                  : "bg-green-500/10 text-green-400"
              }`}
            >
              Venta: $ {s.amount} - {new Date(s.sale_date).toLocaleDateString()}
            </li>
          ))}
          {latest.expenses.map((e) => (
            <li
              key={e.id}
              className="rounded-md bg-yellow-500/10 p-3 text-yellow-400"
            >
              Gasto: $ {e.amount} - {e.description}
            </li>
          ))}
          {latest.products.map((p) => (
            <li
              key={p.id}
              className="rounded-md bg-blue-500/10 p-3 text-blue-400"
            >
              Producto: {p.name} - $ {p.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
