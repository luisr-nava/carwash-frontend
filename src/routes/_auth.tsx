import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";
import AuthLayout from "../layout/AuthLayout";

const isAuthed = () => !!localStorage.getItem("CARWASH_TOKEN");

export const Route = createFileRoute("/_auth")({
  beforeLoad: () => {
    if (isAuthed()) throw redirect({ to: "/dashboard" });
  },
  component: () => (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  ),
});
