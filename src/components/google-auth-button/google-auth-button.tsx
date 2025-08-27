import { Button } from "@heroui/react";
import { useEffect, useRef } from "react";
import api from "../../config/axios";
import { useNavigate } from "@tanstack/react-router";
const API_ORIGIN = new URL(import.meta.env.VITE_API_URL).origin;

function GoogleAuthButton({ mode }: { mode: "register" | "login" }) {
  // TODO: Refactor in tanstack and hook
  const popupRef = useRef<Window | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== API_ORIGIN) return;

      const data = event.data as {
        ok: boolean;
        token?: string;
        error?: string;
        code?: number;
        shop?: any;
      };
      if (data?.ok && data.token) {
        // const exp = Date.now() + 20 * 1000;
        const exp = Date.now() + 4 * 60 * 60 * 1000;
        localStorage.setItem("CARWASH_TOKEN", data.token);
        localStorage.setItem("CARWASH_TOKEN_EXP", String(exp));
        setTimeout(() => {
          navigate({ to: "/dashboard", replace: true });
        }, 0);
        return;
      }

      if (data && data.ok === false) {
        console.error("OAuth error:", data.code, data.error);
        return;
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate]);

  const handleGoogleAuth = async () => {
    const { data } = await api.get("/auth/google/url", { params: { mode } });
    const url: string = data.url;

    popupRef.current = window.open(
      url,
      "googleLogin",
      "width=500,height=600,menubar=no,location=no,resizable=no,scrollbars=yes,status=no",
    );
  };

  return (
    <Button
      type="button"
      color="secondary"
      variant="bordered"
      className="mt-3 w-full text-lg font-medium"
      startContent={
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 48 48"
        >
          <path
            fill="#FFC107"
            d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 
            0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 
            3.039l5.657-5.657C33.202 6.534 28.791 4 24 4 
            12.954 4 4 12.954 4 24s8.954 20 20 20 
            20-8.954 20-20c0-1.341-.138-2.651-.389-3.917z"
          />
          <path
            fill="#FF3D00"
            d="M6.306 14.691l6.571 4.819C14.655 16.108 18.961 14 
            24 14c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C33.202 
            6.534 28.791 4 24 4c-7.589 0-14.081 4.281-17.694 10.691z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c4.697 0 8.996-1.606 
            12.294-4.357l-5.686-4.713C28.518 36.676 26.345 
            37.5 24 37.5c-5.205 0-9.613-3.333-11.286-7.965l-6.57 
            5.064C8.863 40.203 15.914 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.611 20.083H42V20H24v8h11.303c-0.792 
            2.237-2.215 4.173-4.09 5.564l5.686 
            4.713C39.627 34.986 42 29.88 42 24c0-1.341-0.138-2.651-0.389-3.917z"
          />
        </svg>
      }
      onPress={handleGoogleAuth}
    >
      {mode === "register"
        ? "Registrarse con Google"
        : "Iniciar sesión con Google"}
    </Button>
  );
}

export default GoogleAuthButton;
