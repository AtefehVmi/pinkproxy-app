"use client";

import React, { useId } from "react";
import { Field, Label } from "@headlessui/react";
import cn from "@/utils/cn";

export type TabMenuProps<A, B> = {
  className?: string;
  label?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  variant: "fill";
  colorVariant: "primary" | "tertiary";
  options: Option<A, B>[];
  value: A;
  onChange: ({ value, option }: { value: A; option: Option<A, B> }) => void;
};

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint
const TabMenu = <A extends string | number, B extends any>(
  props: TabMenuProps<A, B>
) => {
  const {
    className,
    fullWidth,
    label,
    options,
    variant,
    colorVariant,
    value,
    onChange,
  } = props;

  const id = useId();

  const classes = {
    root: cn(
      "flex flex-col justify-start items-start gap-2 dark:bg-dark-300",
      fullWidth && "w-full",
      className
    ),
    label: "font-medium text-sm text-grey dark:text-dark-700",
    list: "overflow-x-auto [scrollbar-width:none] md:beautifulScrollbar p-2 w-full flex justify-start items-stretch gap-2 rounded-md",
    listItem:
      "whitespace-nowrap w-full flex gap-2 justify-center items-center rounded-md p-2 font-semibold text-base border border-solid",
    activeItem: "",
  };

  if (colorVariant === "primary") {
    switch (variant) {
      case "fill":
        classes.listItem = cn(
          classes.listItem,
          "text-deepRed dark:text-white border-borderColor dark:border-dark-500"
        );
        classes.activeItem = cn(
          classes.activeItem,
          "text-white dark:text-dark-300 bg-deepRed dark:bg-dark-800"
        );
        break;
      default:
    }
  } else if (colorVariant === "tertiary") {
    switch (variant) {
      case "fill":
        classes.list = cn(classes.list, "bg-active dark:bg-dark-400");
        classes.listItem = cn(
          classes.listItem,
          "text-grey dark:text-dark-700 border-transparent"
        );
        classes.activeItem = cn(
          classes.activeItem,
          "text-black dark:text-black bg-white border-borderColor"
        );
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
                onClick={() => onChange({ value: item.value, option: item })}
              >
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
