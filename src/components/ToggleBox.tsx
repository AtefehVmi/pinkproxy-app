import cn from "@/utils/cn";
import React from "react";

interface ToggleBoxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
}

const ToggleBox: React.FC<ToggleBoxProps> = ({ checked, onChange }) => {
  return (
    <>
      <label className="inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          value=""
          checked={checked}
          onChange={(e) => onChange && onChange(e.target.checked)}
          className="sr-only peer"
          disabled={!onChange}
        />
        <div
          className={cn(
            "peer peer-focus:outline-none peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white",
            "after:absolute after:top-1 after:start-1 after:bg-white after:h-3.5 after:w-3.5",
            "relative w-[46px] h-[22px] bg-tertiary rounded after:content-[''] after:rounded-sm after:transition-all peer-checked:bg-primary"
          )}
        ></div>
      </label>
    </>
  );
};

export default ToggleBox;
