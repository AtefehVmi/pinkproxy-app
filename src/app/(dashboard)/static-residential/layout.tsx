"use client";

import { usePathname } from "next/navigation";
import ProxyAccordion from "@/components/ProxyAccordion";
import React from "react";

const accordionItems = [
  { name: "Overview", href: "/rotating-residential/overview" },
  { name: "Generator", href: "/rotating-residential/generator" },
  { name: "Plans", href: "/rotating-residential/plans" },
  { name: "Documentation", href: "/rotating-residential/documentation" },
];

const ProxyLayout: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const pathname = usePathname();

  // Exclude ProxyLayout for `buy-more` route
  if (pathname?.includes("/buy-more")) {
    return <div className="my-[30px]">{children}</div>; // Render only children
  }

  return (
    <div>
      <div className="">
        <ProxyAccordion accordionItems={accordionItems} />
        <div className="mt-[30px]">{children}</div>
      </div>
    </div>
  );
};

export default ProxyLayout;
