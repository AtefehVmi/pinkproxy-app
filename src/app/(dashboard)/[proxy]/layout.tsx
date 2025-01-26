import ProxyAccordion from "@/components/ProxyAccordion";
import React from "react";

const ProxyLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div>
      <div className="flex flex-col p-[30px]">
        <ProxyAccordion />
        <div className="mt-[30px]">{children}</div>
      </div>
    </div>
  );
};

export default ProxyLayout;
