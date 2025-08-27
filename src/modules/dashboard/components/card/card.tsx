interface CardProps {
  title: string;
  amount?: number;
}

const variantStyles = {
  default: "bg-primary-violet-300/25 border-primary-violet-900",
  success: "bg-green-500/10 border-green-600 text-green-400",
  danger: "bg-red-500/10 border-red-600 text-red-400",
  warning: "bg-yellow-500/10 border-yellow-600 text-yellow-400",
};

export default function Card({ amount = 0, title }: CardProps) {
  let variant: keyof typeof variantStyles = "default";

  switch (true) {
    case title.toLowerCase().includes("balance"):
      if (amount > 0) variant = "success";
      else if (amount < 0) variant = "danger";
      break;

    case title.toLowerCase().includes("venta"):
      if (title.toLowerCase().includes("cancel")) {
        variant = amount > 0 ? "warning" : "default";
      } else {
        variant = amount > 0 ? "success" : "default";
      }
      break;

    case title.toLowerCase().includes("gasto"):
      if (title.toLowerCase().includes("cancel")) {
        variant = amount > 0 ? "warning" : "default";
      } else {
        variant = amount > 0 ? "danger" : "default";
      }
      break;

    default:
      variant = "default";
  }
  return (
    <div
      className={`rounded-lg border p-5 text-center shadow-md ${variantStyles[variant]}`}
    >
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold">$ {amount}</p>
    </div>
  );
}
