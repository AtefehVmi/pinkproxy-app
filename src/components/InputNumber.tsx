"use client";

import React, { Ref, useRef } from "react";
import { useCombinedRefs } from "@/hooks/useCombinedRefs";
import InputText from "@/components/InputText";
import * as Utils from "@/utils/string";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  numberWithCommas?: boolean;
  error?: boolean;
  fullWidth?: boolean;
  // variant: "outline";
  // colorVariant: "primary" | "secondary";
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string;
  allocateSpaceForDescription?: boolean;
  followingText?: string;
  value?: number | null;
  onChange?: (_: { event: (React.ChangeEvent<HTMLInputElement> | React.MouseEvent<SVGSVGElement>) | React.KeyboardEvent<HTMLInputElement>, value: number | null }) => void;
};


export type InputNumberProps = CustomProps & Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>

const InputNumber = (props: InputNumberProps) => {
  const {
    ref,
    className,
    fullWidth,
    error,
    // variant,
    // colorVariant,
    label,
    description,
    allocateSpaceForDescription = false,
    followingText,
    value,
    onChange,
    onKeyDown,
    numberWithCommas,
    startAdornment,
    endAdornment,
    ...rest
  } = props;

  const inputRef = useRef<HTMLInputElement>(null);
  const combinedRef = useCombinedRefs(inputRef, ref);

  const getNumberPart = (inputValue: string) => {
    const withoutFollowingText = followingText ? inputValue.replace(` ${followingText}`, '') : inputValue;
    const withoutCommas = Utils.numberWithoutCommas(withoutFollowingText);
    const numberPart = withoutCommas.match(/[\d.]+|\D+/g)?.[0];
    return numberPart ?? '';
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const result = Utils.parseInteger(getNumberPart(event.target.value));
    onChange?.({ event, value: result });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const inputValue = inputRef.current?.value;
      const selectionStart = inputRef.current?.selectionStart;
      const selectionEnd = inputRef.current?.selectionEnd;
      if (inputValue && selectionStart !== null && selectionEnd !== null) {
        let afterBackSpace = '';
        if (selectionStart === selectionEnd) {
          const numberPart = getNumberPart(inputValue);
          afterBackSpace = numberPart.slice(0, -1);
        } else {
          afterBackSpace = inputValue.slice(0, selectionStart) + inputValue.slice(selectionEnd);
          afterBackSpace = getNumberPart(afterBackSpace);
        }

        const result = Utils.parseInteger(afterBackSpace);
        onChange?.({ event, value: result });
      }
    }

    onKeyDown?.(event);
  };


  let inputValue = '';

  if (value) {
    const numberValue = numberWithCommas ? Utils.numberWithCommas(value) : value;
    inputValue = followingText ? `${numberValue} ${followingText}` : `${numberValue}`;
  };


  return (
    <InputText
      ref={combinedRef}
      className={className}
      fullWidth={fullWidth}
      error={error}
      label={label}
      description={description}
      allocateSpaceForDescription={allocateSpaceForDescription}
      value={inputValue}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      startAdornment={startAdornment}
      endAdornment={endAdornment}
      {...rest}
    />
  );
};

export default InputNumber;