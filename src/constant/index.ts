import {
  BanknotesIcon,
  CubeIcon,
  CurrencyDollarIcon,
  HomeIcon,
  ReceiptPercentIcon,
} from "@heroicons/react/24/solid";
import type { NavItem } from "../components/sidebar/nav-link-item";

export const NAV_ITEMS: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: HomeIcon },
  { to: "/products", label: "Productos", icon: CubeIcon },
  { to: "/sales", label: "Ventas", icon: BanknotesIcon },
  { to: "/expenses", label: "Gastos", icon: ReceiptPercentIcon },
  { to: "/cashflow", label: "Cashflow", icon: CurrencyDollarIcon },
];
