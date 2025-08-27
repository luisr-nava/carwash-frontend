import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import AppLayout from "../layout/AppLayout";

const isAuthed = () => {
  const token = localStorage.getItem("CARWASH_TOKEN");
  const exp = localStorage.getItem("CARWASH_TOKEN_EXP");

  if (!token || !exp) return false;

  const now = Date.now();
  
  if (now > Number(exp)) {
    localStorage.removeItem("CARWASH_TOKEN");
    localStorage.removeItem("CARWASH_TOKEN_EXP");
    return false;
  }

  return true;
};
export const Route = createFileRoute("/_app")({
  beforeLoad: () => {
    if (!isAuthed()) throw redirect({ to: "/login" });
    
  },

  component: () => (
    <AppLayout>
      <Outlet />
    </AppLayout>
  ),
});
