import { cloneElement, forwardRef, isValidElement } from "react";

import { useMergeRefs } from "@floating-ui/react";

import { useModalContext } from "@/hooks/useModalContext";

export interface ModalTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
}

const ModalTrigger = forwardRef<
  HTMLElement,
  React.HTMLProps<HTMLElement> & ModalTriggerProps
>(function DialogTrigger({ children, asChild = false, ...props }, propRef) {
  const context = useModalContext();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const childrenRef = (children as any).ref;
  const ref = useMergeRefs([context.refs.setReference, propRef, childrenRef]);

  // `asChild` allows the user to pass any element as the anchor
  if (asChild && isValidElement(children)) {
    return cloneElement(
      children,
      context.getReferenceProps({
        ref,
        ...props,
        // ...children.props,
        // "data-state": context.open ? "open" : "closed",
      })
    );
  }

  return (
    <button
      ref={ref}
      // The user can style the trigger based on the state
      data-state={context.open ? "open" : "closed"}
      {...context.getReferenceProps(props)}
    >
      {children}
    </button>
  );
});

export default ModalTrigger;
