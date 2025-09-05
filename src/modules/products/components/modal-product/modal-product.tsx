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
import { productsStore } from "../../store/index.store";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
} from "../../hooks";
import { Controller, useForm } from "react-hook-form";
interface FormData {
  name: string;
  price: number;
  description: string;
}
export default function ModalProduct() {
  const { openModal, modalType, editingProduct, closeModal } = productsStore();
  const { mutate: createProduct, isPending } = useCreateProductMutation();
  const { mutate: updateProduct, isPending: isUpdating } =
    useUpdateProductMutation();
  const isUpdate = modalType === "update";
  const product = editingProduct;

  const initialValues: FormData =
    isUpdate && product
      ? {
          name: product.name ?? "",
          price: Number(product.price ?? 0),
          description: product.description ?? "",
        }
      : { name: "", price: 0, description: "" };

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
    if (isUpdate && product) {
      updateProduct({ id: product.id, data: values });
    } else createProduct(values);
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
                Crear Producto
              </ModalHeader>
              <ModalBody className="w-full gap-5">
                <Controller
                  name="name"
                  control={control}
                  rules={{ required: "Completa este campo" }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Ej: Jabón Líquido"
                      label="Nombre del producto"
                      labelPlacement="outside"
                      type="text"
                      isRequired
                      isInvalid={!!errors.name}
                      errorMessage={errors.name?.message}
                      classNames={{ label: "!mb-3 !ml-1" }}
                    />
                  )}
                />
                <Controller
                  name="price"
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
                      label="Precio del producto"
                      labelPlacement="outside"
                      type="number"
                      isRequired
                      isInvalid={!!errors.price}
                      errorMessage={errors.price?.message}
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
                      label="Descripción del producto"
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
                <Button color="secondary" type="submit" isLoading={isPending}>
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
