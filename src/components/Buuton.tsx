import cn from "@/utils/cn";
import React, { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "outlined";
  className?: string;
  icon?: ReactNode;
  children?: React.ReactNode;
  onClick?: () => void;
}

const Button = ({
  variant = "primary",
  className,
  icon,
  children,
  onClick,
  ...props
}: ButtonProps) => {
  const baseStyle = cn(
    "rounded-[6px] px-5 lg:px-[30px] text-[16px] lg:text-base leading-4 lg:leading-4 font-semibold",
    icon && "flex items-center justify-center gap-[10px]"
  );
  const variantStyle = cn(
    variant === "primary" &&
      "bg-buttonPrimary py-[14px] lg:py-5 w-1/2 sm:w-fit text-white hover:bg-buttonPrimary/80",
    variant === "secondary" &&
      "bg-white text-primary py-[14px] w-1/2 sm:w-fit lg:py-5 hover:bg-white/10 border-[1px] border-borderColor",
    variant === "tertiary" &&
      "bg-tertiary py-[14px] text-black hover:bg-tertiary/80",
    variant === "ghost" &&
      "bg-transparent py-5 text-white border-[1px] border-white hover:bg-white/20",
    variant === "outlined" &&
      "bg-transparent py-5 text-primary border-[1px] border-primary hover:bg-primary/10"
  );

  return (
    <button
      onClick={onClick}
      {...props}
      className={cn(baseStyle, variantStyle, className)}
    >
      {icon}
      {children}
    </button>
  );
};

export default Button;
