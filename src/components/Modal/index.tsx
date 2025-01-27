import ModalContent from "./ModalContent";
import ModalTrigger from "./ModalTrigger";

import ModalContext from "@/contexts/ModalContext";
import { ModalOptions, useModal } from "@/hooks/useModal";

const Modal = ({
  children,
  ...options
}: {
  children: React.ReactNode;
} & ModalOptions) => {
  const modal = useModal(options);
  return (
    <ModalContext.Provider value={modal}>{children}</ModalContext.Provider>
  );
};

Modal.Trigger = ModalTrigger;
Modal.Content = ModalContent;

export default Modal;
