import { useNavigate } from "@tanstack/react-router";

export function useLogout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("CARWASH_TOKEN");
    navigate({ to: "/login" });
  };

  return { logout };
}
