"use client";

import React from "react";
import SidebarContent from "./SidebarContent";
import cn from "@/utils/cn";

const DesktopSidebar = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "max-w-[20rem] w-full overflow-hidden bg-white dark:bg-dark-300",
        className
      )}
    >
      <div className="max-h-[calc(100vh_-_77px)] h-screen">
        <SidebarContent />
      </div>
    </div>
  );
};

export default DesktopSidebar;
