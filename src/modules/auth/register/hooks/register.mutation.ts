import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import api from "../../../../config/axios";

export interface RegisterValues {
  email: string;
  password: string;
  name: string;
}
export const useRegisterMutation = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (formValues: RegisterValues) => {
      return api.post("/auth/register", formValues);
    },
    onSuccess: () => {
      navigate({ to: "/login", replace: true });
    },
  });
};
