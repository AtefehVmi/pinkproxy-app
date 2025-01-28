"use client";

import React from "react";
import SidebarContent from "./SidebarContent";
import cn from "@/utils/cn";

const DesktopSidebar = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn("max-w-[20rem] w-full overflow-hidden bg-white", className)}
    >
      <SidebarContent />
    </div>
  );
};

export default DesktopSidebar;
