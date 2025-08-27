import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { Button, Form, Input } from "@heroui/react";
import { Controller } from "react-hook-form";
import { useLogin } from "../../hooks/use-login";
import { GoogleAuthButton } from "@/components";

export default function LoginForm() {
  const {
    control,
    handleSubmit,
    toggleVisibility,
    handleLogin,
    errors,
    isVisible,
    isPending,
  } = useLogin();

  return (
    <Form
      className="mt-5 flex w-full max-w-xs flex-col gap-5"
      onSubmit={handleSubmit(handleLogin)}
    >
      <Controller
        name="email"
        control={control}
        rules={{
          required: "Completa este campo",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Email inválido",
          },
        }}
        render={({ field }) => (
          <Input
            {...field}
            isRequired
            isInvalid={!!errors.email}
            errorMessage={errors.email?.message}
            label="Email"
            labelPlacement="outside"
            placeholder="Ingresa tu email"
            type="email"
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        rules={{ required: "Completa este campo" }}
        render={({ field }) => (
          <Input
            {...field}
            isRequired
            isInvalid={!!errors.password}
            errorMessage={errors.password?.message}
            className="max-w-xs"
            endContent={
              <button
                aria-label="toggle password visibility"
                className="outline-transparent focus:outline-solid"
                type="button"
                onClick={toggleVisibility}
              >
                {isVisible ? (
                  <EyeIcon className="text-primary-violet-500 h-6 w-6 cursor-pointer" />
                ) : (
                  <EyeSlashIcon className="text-primary-violet-600 h-6 w-6 cursor-pointer" />
                )}
              </button>
            }
            label="Password"
            placeholder="Ingresa tu password"
            type={isVisible ? "text" : "password"}
            labelPlacement="outside"
          />
        )}
      />

      <div className="grid w-full md:justify-center">
        {" "}
        <Button
          color="secondary"
          type="submit"
          disabled={isPending}
          className="mt-5 w-full text-xl font-bold"
        >
          Ingresar
        </Button>
        <GoogleAuthButton mode="login" />
      </div>
    </Form>
  );
}
