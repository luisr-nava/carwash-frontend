import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  Expense,
  CreateExpenseDto,
  UpdateExpenseDto,
} from "../interfaces";
import { createExpense, updateExpense } from "../services/expense.services";
import { addToast } from "@heroui/react";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import React from "react";

export const useCreateExpenseMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formValues: CreateExpenseDto) => createExpense(formValues),
    onSuccess: (created) => {
      queryClient.setQueryData<Expense[]>(["expenses"], (prev) =>
        prev ? [...prev, created] : [created],
      );
      queryClient.invalidateQueries({ queryKey: ["expenses"] });

      addToast({
        title: "Gasto creado",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "No se pudo crear el gasto";

      addToast({
        title: "Error al crear",
        description: String(msg),
        icon: React.createElement(XCircleIcon, {
          className: "size-6 text-red-500",
        }),
      });
    },
  });
};

export const useUpdateExpenseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateExpenseDto }) =>
      updateExpense(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData<Expense[]>(["expenses"], (prev) =>
        prev ? prev.map((p) => (p.id === updated.id ? updated : p)) : [updated],
      );
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      addToast({
        title: "Gasto actualizado",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "No se pudo actualizar el gasto";
      addToast({
        title: "Error al actualizar",
        description: String(msg),
        icon: React.createElement(XCircleIcon, {
          className: "size-6 text-red-500",
        }),
      });
      console.error("Update product error:", err);
    },
  });
};

export const useToggleExpenseStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, current }: { id: string; current: boolean }) =>
      updateExpense(id, { is_canceled: !current }),
    onMutate: async ({ id, current }) => {
      await queryClient.cancelQueries({ queryKey: ["expenses"] });
      const prev = queryClient.getQueryData<Expense[]>(["expenses"]);

      const next = !current;
      queryClient.setQueryData<Expense[]>(
        ["expenses"],
        (old) =>
          old?.map((e) => (e.id === id ? { ...e, is_canceled: next } : e)) ??
          old,
      );

      return { prev };
    },
    onError: (_e, _v, ctx) =>
      ctx?.prev && queryClient.setQueryData(["expenses"], ctx.prev),

    onSuccess: (updated) => {
      queryClient.setQueryData<Expense[]>(["expenses"], (old) =>
        old ? old.map((e) => (e.id === updated.id ? updated : e)) : [updated],
      );
      addToast({
        title: "Estado del gasto cambiado",
      });
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["expenses"] }),
  });
};
