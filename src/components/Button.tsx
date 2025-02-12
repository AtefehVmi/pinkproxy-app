import Link, { LinkProps } from "next/link";
import React from "react";
import Loader from "./Loader";
import { UrlObject } from "url";
import cn from "@/utils/cn";

type Url = string | UrlObject;

type CustomProps = {
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "outlined";
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  Icon?: React.ElementType;
  children?: React.ReactNode;
};

// Define the props for the anchor tag
type AnchorProps = CustomProps & Omit<LinkProps, keyof CustomProps | "href">;

// Define the props for the button tag
type ButtonProps = CustomProps &
  Omit<React.ComponentProps<"button">, keyof CustomProps>;

// Define the conditional props type
type PropsType =
  | ({ href: Url } & AnchorProps) // If href is provided, only AnchorProps are allowed
  | ({ href?: undefined } & ButtonProps); // If href is undefined, only ButtonProps are allowed

const Button = ({
  href,
  variant = "primary",
  className,
  Icon,
  children,
  loading,
  disabled,
  ...props
}: PropsType) => {
  const baseStyle =
    "flex items-center justify-center gap-2.5 text-center rounded-[6px] px-[18px] text-[16px] lg:text-base leading-4 lg:leading-4 font-semibold disabled:cursor-not-allowed";

  const variantStyle = cn(
    variant === "primary" &&
      "bg-deepRed dark:bg-white text-white dark:text-dark-300 py-3 hover:opacity-80 disabled:opacity-80 border-[1px] border-borderColor",
    variant === "tertiary" &&
      "bg-tertiary dark:bg-dark-600 py-3 text-black dark:text-white hover:opacity-80 disabled:opacity-80",
    variant === "ghost" &&
      "bg-transparent py-[14px] text-deepRed dark:text-white border-[1px] border-borderColor dark:border-dark-500 hover:bg-grey/20 disabled:bg-grey/20",
    variant === "outlined" &&
      "bg-white py-[10px] text-primary border-[1px] border-primary hover:bg-grey/50 disabled:bg-grey/50"
  );

  const isDisabled = loading || disabled;

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyle, variantStyle, className)}
        {...(props as AnchorProps)}
      >
        {Icon && <Icon />}
        {children}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyle, variantStyle, className)}
      disabled={isDisabled}
      {...(props as ButtonProps)}
    >
      {Icon && <Icon />}
      {children}
      {loading && <Loader />}
    </button>
  );
};

export default Button;
