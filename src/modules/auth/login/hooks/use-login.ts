import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "./login.mutation";

type FormData = { email: string; password: string };
export const useLogin = () => {
  const { mutate, isPending } = useLoginMutation();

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
    },
  });
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleLogin = (values: FormData) => {
    mutate(values);
  };

  return {
    control,
    handleSubmit,
    reset,
    toggleVisibility,
    handleLogin,
    isVisible,
    errors,
    isPending,
  };
};
