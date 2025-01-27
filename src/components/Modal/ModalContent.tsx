import { forwardRef } from "react";

import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useMergeRefs,
} from "@floating-ui/react";

import { useModalContext } from "@/hooks/useModalContext";
import cn from "@/utils/cn";

const ModalContent = forwardRef<
  HTMLDivElement,
  React.HTMLProps<HTMLDivElement> & {
    disableOverlay?: boolean;
    overlayClassName?: string;
  }
>(function DialogContent(props, propRef) {
  const { context: floatingContext, ...context } = useModalContext();
  const ref = useMergeRefs([context.refs.setFloating, propRef]);

  if (!floatingContext.open) return null;

  return (
    <FloatingPortal>
      <FloatingOverlay
        className={cn(
          props.disableOverlay ? undefined : "modal-overlay",
          props.overlayClassName
        )}
        lockScroll
      >
        <FloatingFocusManager context={floatingContext}>
          <div
            ref={ref}
            aria-labelledby={context.labelId}
            aria-describedby={context.descriptionId}
            {...context.getFloatingProps(props)}
          >
            {props.children}
          </div>
        </FloatingFocusManager>
      </FloatingOverlay>
    </FloatingPortal>
  );
});

export default ModalContent;
