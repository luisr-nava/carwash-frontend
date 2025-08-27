import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "./register.mutation";
type FormData = {
  email: string;
  password: string;
  name: string;
  passwordConfirm: string;
};

export const useRegister = () => {
  const { mutate, isPending } = useRegisterMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "test1@carwash.com",
      password: "supersecure123",
      name: "Test",
      passwordConfirm: "supersecure123",
    },
  });
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const handleRegister = (values: FormData) => {
    mutate(values);
  };

  return {
    control,
    handleSubmit,
    errors,
    reset,
    isPending,
    handleRegister,
    toggleVisibility,
    isVisible,
  };
};
