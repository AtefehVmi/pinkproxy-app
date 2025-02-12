import React, { useState } from "react";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ children, content }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      {isVisible && (
        <div className="absolute w-48 max-w-48 break-words break-all z-50 rounded-md bg-white border border-borderColor shadow-sm p-2 text-sm bottom-0 left-4 -translate-x-1/2 mb-5 overflow-auto">
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
