import { Button, Form, Input } from "@heroui/react";
import { Controller } from "react-hook-form";
import { useRegister } from "../../hooks/use-register";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { GoogleAuthButton } from "../../../../../components";

export default function RegisterForm() {
  const {
    control,
    handleSubmit,
    errors,
    isPending,
    handleRegister,
    toggleVisibility,
    isVisible,
  } = useRegister();
  return (
    <Form
      className="mt-5 flex w-full max-w-xs flex-col gap-5 md:max-w-xl"
      onSubmit={handleSubmit(handleRegister)}
    >
      <div className="gap-6 md:flex md:w-full">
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
          name="name"
          control={control}
          rules={{
            required: "Completa este campo",
            minLength: {
              value: 3,
              message: "Debe tener al menos 3 caracteres",
            },
            pattern: {
              value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/,
              message: "Solo se permiten letras y espacios",
            },
          }}
          render={({ field }) => (
            <Input
              {...field}
              isRequired
              isInvalid={!!errors.name}
              errorMessage={errors.name?.message}
              label="Nombre"
              labelPlacement="outside"
              placeholder="Ingresa tu nombre o el nombre del negocio"
              type="text"
            />
          )}
        />
      </div>
      <div className="gap-6 md:flex md:w-full">
        <Controller
          name="password"
          control={control}
          rules={{
            required: "Completa este campo",
            minLength: {
              value: 8,
              message: "Debe tener al menos 8 caracteres",
            },
            pattern: {
              value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
              message: "Debe incluir mayúscula, minúscula y número",
            },
          }}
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

        <Controller
          name="passwordConfirm"
          control={control}
          rules={{
            required: "Completa este campo",
            validate: (value, formValues) =>
              value === formValues.password || "Las contraseñas no coinciden",
          }}
          render={({ field }) => (
            <Input
              {...field}
              isRequired
              isInvalid={!!errors.passwordConfirm}
              errorMessage={errors.passwordConfirm?.message}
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
              label="Confirmar Password"
              placeholder="Confirma tu password"
              type={isVisible ? "text" : "password"}
              labelPlacement="outside"
            />
          )}
        />
      </div>
      <div className="grid w-full md:justify-center">
        <Button
          color="secondary"
          type="submit"
          disabled={isPending}
          className="mt-5 w-full text-xl font-bold"
        >
          Registrarse
        </Button>
        <GoogleAuthButton mode="register" />
      </div>
    </Form>
  );
}
