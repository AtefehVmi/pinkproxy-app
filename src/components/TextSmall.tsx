import cn from "@/utils/cn";
import React, { ReactNode } from "react";

const TextSmall = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <p className={cn("text-base leading-4 font-medium", className)}>
      {children}
    </p>
  );
};

export default TextSmall;
