import { Bars3Icon } from "@heroicons/react/24/solid";

export default function TopbarMobile({ onToggle }: { onToggle: () => void }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 md:hidden">
      <button
        aria-label="Abrir menú"
        onClick={onToggle}
        className="rounded-lg border border-white/10 p-2 hover:bg-white/5"
      >
        <Bars3Icon className="size-5" />
      </button>
      <span className="font-semibold">CarWash</span>
    </div>
  );
}
