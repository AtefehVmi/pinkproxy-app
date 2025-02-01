import NavTabs from "@/components/NavTabs";
import React from "react";

const options = [
  { label: "General", value: "/settings/general" },
  { label: "Security", value: "/settings/security" },
  { label: "Notifications", value: "/settings/notifications" },
  { label: "Auto renewal", value: "/settings/auto-renewal" },
  { label: "API", value: "/settings/api" },
  { label: "Documentation", value: "/settings/documentation" },
];

const SettingsLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <>
      <NavTabs options={options} />
      <div className="mt-7">{children}</div>
    </>
  );
};

export default SettingsLayout;
