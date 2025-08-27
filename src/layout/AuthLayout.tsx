import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "../components";
interface AuthLayoutProps {
  children: ReactNode;
}
export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="h-screen bg-slate-900">
      <div className="grid">
        <Link to="." className="my-5 ml-5">
          <Logo />
        </Link>
        <div className="mx-auto">{children}</div>
      </div>
    </div>
  );
}
