import { createFileRoute } from "@tanstack/react-router";
import Login from "../../modules/auth/login/login";

export const Route = createFileRoute("/_auth/login")({
  component: () => (
    <div className="text-white">
      <Login />
    </div>
  ),
});
