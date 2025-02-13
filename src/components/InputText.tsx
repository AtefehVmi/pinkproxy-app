"use client";

import React, { Ref, useState } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import cn from "@/utils/cn";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  // success?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const InputText = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    // success,
    label,
    description,
    startAdornment,
    endAdornment,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  const classes = {
    root: cn(
      "w-[23.125rem] flex flex-col gap-2",
      fullWidth && "w-full",
      focus ? "text-black dark:text-white" : "text-grey",
      className
    ),
    label: cn(
      "text-sm font-medium"
      // error && "text-others-o10",
      // success && "text-others-o9"
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-deep dark:text-dark-800",
      // success && "text-others-o9",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex justify-center items-center py-5 rounded-[4px] border border-solid border-borderColor dark:border-dark-500"
      // focus && "border-white"
    ),
    input: cn(
      "px-3 w-full h-full absolute font-medium text-base rounded-sm  bg-transparent focus:outline-none",
      // disabled && "text-neutral-700",
      startAdornment && "pl-10",
      endAdornment && "pr-9"
    ),
    startAdornment: "absolute left-3",
    endAdornment: cn(
      "absolute right-2"
      // error && "text-others-o10",
      // success && "text-others-o9"
    ),
  };

  return (
    <Field className={classes.root}>
      {label && <Label className={classes.label}>{label}</Label>}
      <div className={classes.inputWrapper}>
        <span className={classes.startAdornment}>
          {startAdornment && startAdornment}
        </span>
        <Input
          type="text"
          className={classes.input}
          disabled={disabled}
          onFocus={handleFocusChange}
          onBlur={handleBlurChange}
          {...rest}
        />
        <span className={classes.endAdornment}>
          {endAdornment && endAdornment}
        </span>
      </div>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          {description ? description : "allocateSpaceForDescription"}
        </Description>
      )}
    </Field>
  );
};

export default InputText;
