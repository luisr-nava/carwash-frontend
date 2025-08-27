import {
  ArrowRightEndOnRectangleIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import type { NavItem } from "./nav-link-item";
import { Logo } from "../logo";
import NavLinkItem from "./nav-link-item";
import { useLogout } from "@/core/hooks/useLogout";
import { Button } from "@heroui/react";

type Props = {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
};

export default function Sidebar({ open, onClose, items }: Props) {
  const { logout } = useLogout();
  return (
    <>
      {open && (
        <button
          aria-label="Cerrar menú"
          onClick={onClose}
          className="fixed inset-0 z-10 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={[
          "fixed z-20 h-full w-72 shrink-0 items-center border-r border-white/10 bg-slate-950/60 backdrop-blur md:w-64",
          "md:static md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0",
          "transition-transform duration-200",
        ].join(" ")}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 text-lg font-bold">
            <Logo />
            <h3 className="text-2xl">CarWash</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-white/5 md:hidden"
            aria-label="Cerrar menú"
          >
            <XMarkIcon className="size-5" />
          </button>
        </div>

        <nav className="mt-2 space-y-1 px-2 md:space-y-6">
          {items.map((it) => (
            <NavLinkItem key={it.to} {...it} onClick={onClose} />
          ))}
        </nav>

        <div className="mt-auto grid gap-5 px-3 py-4 text-xs text-white/50">
          <div className="rounded-lg border border-white/10 p-3">
            <div className="font-medium text-white/80">Estado</div>
            <div className="mt-1 text-white/60">Sesión activa</div>
          </div>
          <Button onPress={logout} color="danger" variant="ghost">
            <ArrowRightEndOnRectangleIcon className="size-5" />
            <span>Cerrar sesión</span>
          </Button>
        </div>
      </aside>
    </>
  );
}
