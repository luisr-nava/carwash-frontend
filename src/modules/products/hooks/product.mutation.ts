import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query";
import type {
  CreateProductDto,
  Product,
  UpdateProductDto,
} from "../interfaces";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "../services/product.services";
import { addToast } from "@heroui/react";
import React from "react";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

export const useCreateProductMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (formValues: CreateProductDto) => createProduct(formValues),
    onSuccess: (created) => {
      queryClient.setQueryData<Product[]>(["products"], (prev) =>
        prev ? [created, ...prev] : [created],
      );
      queryClient.invalidateQueries({ queryKey: ["products"] });

      addToast({
        title: "Producto creado",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "No se pudo crear el producto";
      addToast({
        title: "Error al crear",
        description: String(msg),
        icon: React.createElement(XCircleIcon, {
          className: "size-6 text-red-500",
        }),
      });
      console.error("Create product error:", err);
    },
  });
};

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProductDto }) =>
      updateProduct(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData<Product[]>(["products"], (prev) =>
        prev ? prev.map((p) => (p.id === updated.id ? updated : p)) : [updated],
      );
      queryClient.invalidateQueries({ queryKey: ["products"] });
      addToast({
        title: "Producto actualizado",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "No se pudo actualizar el producto";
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

export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      addToast({
        title: "Producto eliminado",
        icon: React.createElement(CheckCircleIcon, {
          className: "size-6 text-green-500",
        }),
      });
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "No se pudo eliminar el producto";
      addToast({
        title: "Error al eliminar",
        description: String(msg),
        icon: React.createElement(XCircleIcon, {
          className: "size-6 text-red-500",
        }),
      });
      console.error("Delete product error:", err);
    },
  });
};
