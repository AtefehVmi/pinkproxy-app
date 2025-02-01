"use client";

import ProxyAccordion from "@/components/ProxyAccordion";
import React from "react";

const accordionItems = [
  { name: "General", href: "/settings/general" },
  { name: "Security", href: "/settings/security" },
  { name: "Notifications", href: "/settings/notifications" },
  { name: "Auto renewal", href: "/settings/auto-renewal" },
  { name: "API", href: "/settings/api" },
  { name: "Documentation", href: "/settings/documentation" },
];

const SettingsLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div>
      <div className="">
        <ProxyAccordion accordionItems={accordionItems} />
        <div className="mt-[30px]">{children}</div>
      </div>
    </div>
  );
};

export default SettingsLayout;
