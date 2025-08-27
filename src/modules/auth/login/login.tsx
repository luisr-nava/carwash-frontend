import { Link } from "@tanstack/react-router";
import { LoginForm } from "./components";

export default function Login() {
  return (
    <div className="mb-6 space-y-2 text-center dark:text-white">
      <h2 className="text-3xl font-bold lg:text-4xl">Iniciá sesión</h2>
      <p className="text-muted-foreground lg:text-xl">
        Accedé a tu cuenta para empezar a gestionar tu negocio en CarWash.
      </p>
      <div className="flex justify-center">
        <LoginForm />
      </div>
      <div className="grid justify-center lg:text-xl">
        <p>
          ¿No tenés una cuenta?{" "}
          <Link to="/register" className="link-primary">
            Registrate
          </Link>
        </p>
        <p>
          ¿Olvidaste tu contraseña?{" "}
          <Link to="/forgot-password" className="link-primary">
            Recuperar contraseña
          </Link>
        </p>
      </div>
    </div>
  );
}
