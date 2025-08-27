import { Link } from "@tanstack/react-router";
import type React from "react";
export type NavItem = {
  to: string;
  label: string;
  icon: React.ElementType;
};

type Props = NavItem & { onClick?: () => void };

export default function NavLinkItem({ to, label, icon: Icon, onClick }: Props) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: true }}
      activeProps={{ className: "bg-white/10 border-violet-600 text-white" }}
      className="flex items-center gap-3 rounded-xl border border-transparent px-3 py-2 text-sm font-bold text-white/80 hover:bg-white/5 md:text-xl"
      onClick={onClick}
    >
      <Icon className="size-5 text-white md:size-6" />
      <span>{label}</span>
    </Link>
  );
}
