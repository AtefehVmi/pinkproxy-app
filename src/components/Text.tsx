import cn from "@/utils/cn";
import React, { ReactNode } from "react";

const Text = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "text-sm leading-[19.6px] text-grey dark:text-dark-700",
        className
      )}
    >
      {children}
    </p>
  );
};

export default Text;
