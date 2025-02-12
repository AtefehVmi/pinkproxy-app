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
        <div className="relative w-[46px] h-[22px] bg-tertiary peer-focus:outline-none rounded peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:start-1 after: bg-white after:rounded-sm after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-primary"></div>
      </label>
    </>
  );
};

export default ToggleBox;
