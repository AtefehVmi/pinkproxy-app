"use client";

import React, { useId } from "react";
import { Field, Label } from '@headlessui/react'
import cn from "@/utils/cn";

export type TabMenuProps<A, B> = {
  className?: string;
  label?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  variant: "fill";
  colorVariant: "primary";
  options: Option<A, B>[];
  value: A;
  onChange: ({ value, option }: { value: A, option: Option<A, B> }) => void;
};

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint
const TabMenu = <A extends string | number, B extends any>(props: TabMenuProps<A, B>) => {
  const {
    className,
    fullWidth,
    label,
    options,
    variant,
    colorVariant,
    value,
    onChange
  } = props;

  const id = useId();

  const classes = {
    root: cn("flex flex-col justify-start items-start gap-3", fullWidth && "w-full", className),
    label: "font-medium text-sm text-grey",
    list: "w-full flex justify-center items-stretch gap-2",
    listItem: "w-full flex gap-2 justify-center items-center rounded-md py-2 font-semibold text-base text-deepRed border border-solid border-borderColor",
    activeItem: "text-white bg-deepRed border-none"
  };

  if (colorVariant === "primary") {
    switch (variant) {
      case "fill":

        break;
      default:
    }
  }

  return (
    <Field className={classes.root}>
      {label && <Label className={classes.label}>{label}</Label>}
      <ul className={classes.list}>
        {options.map((item, i) => {
          const isActive = item.value === value;
          return (
            <li className="w-full" key={`${id}-${i}`}>
              <button
                type="button"
                className={cn(classes.listItem, isActive && classes.activeItem)}
                onClick={() => onChange({ value: item.value, option: item })}>
                {item.icon && item.icon}
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </Field>
  );
};

export default TabMenu;
