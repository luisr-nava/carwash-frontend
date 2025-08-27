import { Link } from "@tanstack/react-router";
import { RegisterForm } from "./components/register-form";

export default function Register() {
  return (
    <div className="mb-6 space-y-2 text-center dark:text-white">
      <h2 className="text-3xl font-bold lg:text-4xl">Crear tu cuenta</h2>
      <p className="text-muted-foreground lg:text-xl">
        Comenzá gratis en minutos. Sin tarjeta de crédito, sin complicaciones.
      </p>
      <div className="flex justify-center">
        <RegisterForm />
      </div>
      <div className="grid justify-center lg:text-xl">
        <p>
          ¿Tienes una cuenta?{" "}
          <Link to="/login" className="link-primary">
            Iniciar sesión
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
