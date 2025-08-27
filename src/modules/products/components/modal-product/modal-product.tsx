import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  Input,
  Textarea,
  ModalFooter,
  Button,
} from "@heroui/react";
import { productsStore } from "../../store/index.store";

export default function ModalProduct() {
  const { openModal, setOpenModal } = productsStore();

  return (
    <Modal
      isOpen={openModal}
      size="lg"
      onClose={() => setOpenModal(false)}
      backdrop="blur"
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex justify-center text-2xl">
              Crear Producto
            </ModalHeader>
            <ModalBody>
              <Input
                placeholder="Ej: Jabón Líquido"
                label="Nombre del producto"
                labelPlacement="outside"
                type="text"
                isRequired
                classNames={{
                  label: "!mb-3 !ml-1",
                }}
              />
              <Input
                placeholder="Ej: 100"
                label="Precio del producto"
                labelPlacement="outside"
                type="number"
                isRequired
                classNames={{
                  label: "!mb-3 !ml-1",
                }}
              />
              <Textarea
                isRequired
                className=""
                label="Descripción del producto"
                labelPlacement="outside"
                placeholder="Ej: Jabón para manos"
                classNames={{
                  label: "!mb-3 !ml-1",
                }}
              />
            </ModalBody>
            <ModalFooter>
              <Button color="danger" onPress={onClose}>
                Cancelar
              </Button>
              <Button color="secondary" onPress={onClose}>
                Crear
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
