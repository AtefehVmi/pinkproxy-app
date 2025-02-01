import React from "react";
import NavTabs from "@/components/NavTabs";

const options = [
  { label: "Overview", value: "overview" },
  { label: "Generator", value: "generator" },
  { label: "Plans", value: "plans" },
  { label: "Documentation", value: "documentation" },
];

const ProxiesLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {

  return (
    <>
      <NavTabs options={options} />
      <div className="mt-7">{children}</div>
    </>
  );
};

export default ProxiesLayout;
