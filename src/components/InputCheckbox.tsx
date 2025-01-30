"use client";

import React from "react";
import { Field, Checkbox, Description, Label } from "@headlessui/react";
import CheckIcon from "public/icons/check.svg";
import cn from "@/utils/cn";

type CustomProps = {
  error?: boolean;
  fullWidth?: boolean;
  label?: string;
  description?: string | React.ReactNode;
  onChange?: (value: boolean) => void;
};

export type InputCheckboxProps = CustomProps & Omit<React.ComponentProps<"input">, keyof CustomProps>;

const InputCheckbox = (props: InputCheckboxProps) => {
  const {
    className,
    fullWidth,
    error,
    label,
    description,
    ...rest
  } = props;

  const classes = {
    root: cn(
      "flex justify-center item-center gap-2 text-grey",
      fullWidth && "w-full",
      className
    ),
    label: cn(
      "text-sm font-medium"
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-deepRed",
      description ? "visible" : "invisible"
    )
  };

  return (
    <Field className={classes.root}>
      <Checkbox
        className="flex justify-center items-center group size-5 border data-[checked]:bg-primary"
        {...rest}
      >
        <CheckIcon />
      </Checkbox>
      {label && <Label className={classes.label}>{label}</Label>}
      <Description className={classes.description}>{description}</Description>
    </Field>
  );
};

export default InputCheckbox;
