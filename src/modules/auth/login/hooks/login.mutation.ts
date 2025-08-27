import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import api from "../../../../config/axios";
import { addToast } from "@heroui/react";
import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
export interface LoginValues {
  email: string;
  password: string;
}
export const useLoginMutation = () => {
  const exp = Date.now() + 4 * 60 * 60 * 1000;
  const navigate = useNavigate();
  return useMutation({
    mutationFn: async (formValues: LoginValues) => {
      return api.post("/auth/login", formValues);
    },
    onSuccess: ({ data }) => {
      localStorage.setItem("CARWASH_TOKEN", data.token);
      localStorage.setItem("CARWASH_TOKEN_EXP", String(exp));

      navigate({ to: "/dashboard", replace: true });
      addToast({
        title: "Bienvenido al carwash",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
  });
};
