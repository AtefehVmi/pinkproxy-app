import React from "react";
import Loader from "./Loader";
import cn from "@/utils/cn";

type CustomProps = {
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "outlined";
  className?: string;
  loading?: boolean;
  Icon?: React.ElementType;
  children?: React.ReactNode;
  onClick?: () => void;
};

type PropsType = CustomProps &
  Omit<React.ComponentProps<"button">, keyof CustomProps>;

const Button = ({
  variant = "primary",
  className,
  Icon,
  children,
  loading,
  onClick,
  ...props
}: PropsType) => {
  const baseStyle = cn(
    "rounded-[6px] px-5 lg:px-[30px] text-[16px] lg:text-base leading-4 lg:leading-4 font-semibold",
    Icon && "flex items-center gap-[10px]"
  );
  const variantStyle = cn(
    variant === "primary" &&
    "bg-deepRed text-white py-[14px] lg:py-5 hover:bg-deepRed/80 border-[1px] border-borderColor",
    variant === "tertiary" &&
    "bg-tertiary py-[14px] text-black hover:bg-tertiary/80",
    variant === "ghost" &&
    "bg-transparent py-[14px] text-deepRed border-[1px] border-borderColor hover:bg-grey/20",
    variant === "outlined" &&
    "bg-white py-[10px] text-primary border-[1px] border-primary hover:bg-grey/50"
  );

  return (
    <button
      onClick={onClick}
      {...props}
      className={cn(baseStyle, variantStyle, className)}
    >
      {Icon && <Icon />}
      {children}
      {loading && <Loader />}
    </button>
  );
};

export default Button;
