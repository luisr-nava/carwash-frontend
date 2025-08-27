import { createFileRoute } from "@tanstack/react-router";
import Register from "../../modules/auth/register/register";

export const Route = createFileRoute("/_auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="text-white">
      <Register />
    </div>
  );
}
