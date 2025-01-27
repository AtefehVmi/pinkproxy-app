"use client"

import React from "react";
import SidebarContent from "./SidebarContent";
import cn from "@/utils/cn";

const DesktopSidebar = ({ className }: { className?: string }) => {
  return (
    <div className={cn("min-w-[20rem] overflow-hidden bg-white", className)}>
      <SidebarContent />
    </div>
  );
};

export default DesktopSidebar;
