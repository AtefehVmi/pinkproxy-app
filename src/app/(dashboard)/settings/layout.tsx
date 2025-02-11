import NavTabs from "@/components/NavTabs";
import React from "react";

const options = [
  { label: "General", value: "general" },
  { label: "Security", value: "security" },
  { label: "Notifications", value: "notifications" },
  { label: "Auto renewal", value: "auto-renewal" },
  { label: "API", value: "api" },
  { label: "Documentation", value: "documentation" },
];

const SettingsLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <NavTabs options={options} />
      <div className="mt-5 lg:mt-7">{children}</div>
    </>
  );
};

export default SettingsLayout;
