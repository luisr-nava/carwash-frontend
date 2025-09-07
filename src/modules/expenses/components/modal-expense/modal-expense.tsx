import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  Input,
  Textarea,
  ModalFooter,
  Button,
  Form,
} from "@heroui/react";

import { Controller, useForm } from "react-hook-form";
import { expensesStore } from "../../store/index.store";
import {
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
} from "../../hooks/expense.mutation";
interface FormData {
  amount: number;
  description: string;
  is_canceled: boolean;
}
export default function ModalExpense() {
  const { openModal, modalType, editingExpense, closeModal } = expensesStore();
  const { mutate: createExpense, isPending } = useCreateExpenseMutation();

  const { mutate: updateExpense, isPending: isUpdating } =
    useUpdateExpenseMutation();
  const isUpdate = modalType === "update";
  const expense = editingExpense;

  const initialValues: FormData =
    isUpdate && expense
      ? {
          amount: Number(expense.amount ?? 0),
          description: expense.description ?? "",
          is_canceled: false,
        }
      : { amount: 0, description: "", is_canceled: false };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: initialValues,
    values: initialValues,
  });

  const handleCreate = (values: FormData, onClose: () => void) => {
    if (isUpdate && expense) {
      updateExpense({ id: expense.id, data: values });
    } else createExpense(values);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    closeModal();
  };

  return (
    <Modal isOpen={openModal} size="lg" onClose={handleClose} backdrop="blur">
      <ModalContent>
        {(onClose) => (
          <>
            <Form
              className="!w-full"
              onSubmit={handleSubmit((values) => handleCreate(values, onClose))}
            >
              <ModalHeader className="flex justify-center text-2xl">
                Crear gasto
              </ModalHeader>
              <ModalBody className="w-full gap-5">
                {/* <Controller
                  name="name"
                  control={control}
                  rules={{ required: "Completa este campo" }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Ej: Jabón Líquido"
                      label="Nombre del expenseo"
                      labelPlacement="outside"
                      type="text"
                      isRequired
                      isInvalid={!!errors.name}
                      errorMessage={errors.name?.message}
                      classNames={{ label: "!mb-3 !ml-1" }}
                    />
                  )}
                /> */}
                <Controller
                  name="amount"
                  control={control}
                  rules={{ required: "Completa este campo" }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={
                        field.value === undefined || field.value === null
                          ? ""
                          : String(field.value)
                      }
                      placeholder="Ej: 100"
                      label="Precio del gasto"
                      labelPlacement="outside"
                      type="number"
                      isRequired
                      isInvalid={!!errors.amount}
                      errorMessage={errors.amount?.message}
                      onChange={(e) => {
                        const value = e.target.value;
                        field.onChange(value === "" ? "" : Number(value));
                      }}
                      classNames={{ label: "!mb-3 !ml-1" }}
                    />
                  )}
                />
                <Controller
                  name="description"
                  control={control}
                  rules={{ required: "Completa este campo" }}
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      isRequired
                      label="Descripción del gasto"
                      labelPlacement="outside"
                      placeholder="Ej: Jabón para manos"
                      isInvalid={!!errors.description}
                      errorMessage={errors.description?.message}
                      classNames={{ label: "!mb-3 !ml-1" }}
                    />
                  )}
                />
              </ModalBody>
              <ModalFooter className="w-full">
                <Button color="danger" onPress={onClose}>
                  Cancelar
                </Button>
                <Button
                  color="secondary"
                  type="submit"
                  isLoading={isPending || isUpdating}
                >
                  {isUpdate ? "Guardar cambios" : "Crear"}
                </Button>
              </ModalFooter>
            </Form>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
