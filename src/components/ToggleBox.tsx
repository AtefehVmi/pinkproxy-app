import cn from "@/utils/cn";
import React from "react";

interface ToggleBoxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
}

const ToggleBox: React.FC<ToggleBoxProps> = ({ checked, onChange }) => {
  return (
    <label className="inline-flex items-center cursor-pointer relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={!onChange}
      />
      <div
        className={cn(
          "relative w-[46px] h-[22px] bg-tertiary rounded transition-all",
          "after:absolute after:top-1 after:left-1 after:bg-white after:h-3.5 after:w-3.5 after:rounded-sm after:transition-all",
          checked ? "bg-primary after:translate-x-[24px]" : "bg-tertiary"
        )}
      ></div>
    </label>
  );
};

export default ToggleBox;
