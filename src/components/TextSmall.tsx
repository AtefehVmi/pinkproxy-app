import cn from "@/utils/cn";
import React, { ReactNode } from "react";

const TextSmall = ({
  children,
  className,
  responsive = false,
}: {
  children: ReactNode;
  className?: string;
  responsive?: boolean;
}) => {
  return (
    <p
      className={cn(
        "text-base leading-4 font-medium",
        responsive && "text-sm lg:text-base",
        className
      )}
    >
      {children}
    </p>
  );
};

export default TextSmall;
