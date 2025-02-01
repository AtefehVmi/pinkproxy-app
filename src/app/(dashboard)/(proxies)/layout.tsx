import React from "react";
import NavTabs from "@/components/NavTabs";

const options = [
  { label: "Overview", value: "/rotating-residential/overview" },
  { label: "Generator", value: "/rotating-residential/generator" },
  { label: "Plans", value: "/rotating-residential/plans" },
  { label: "Documentation", value: "/rotating-residential/documentation" },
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
