import { createContext } from "react";

import { type useModal } from "@/hooks/useModal";

type ContextType =
  | (ReturnType<typeof useModal> & {
      setLabelId: React.Dispatch<React.SetStateAction<string | undefined>>;
      setDescriptionId: React.Dispatch<
        React.SetStateAction<string | undefined>
      >;
    })
  | null;

const ModalContext = createContext<ContextType>(null);

export default ModalContext;
