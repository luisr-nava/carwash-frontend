import { useState, type ReactNode } from "react";
import { Spinner } from "@heroui/react";
import { useGetUser } from "@/core/hooks/useGetUser";
import { Sidebar, TopbarMobile } from "@/components";
import { NAV_ITEMS } from "@/constant";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { isLoading } = useGetUser();
  const [open, setOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-900">
        <Spinner color="secondary" />
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-slate-900 text-white">
      <div className="flex h-full">
        <Sidebar open={open} onClose={() => setOpen(false)} items={NAV_ITEMS} />
        <main className="ml-0 h-full flex-1 overflow-hidden">
          <TopbarMobile onToggle={() => setOpen((o) => !o)} />
          <div className="h-[calc(100%-3.5rem)] overflow-auto p-4 md:h-[calc(100%-4rem)] md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
