"use client";
import cn from "@/utils/cn";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import SIDEBAR_ITEMS from "./sidebarItems";
import Link from "next/link";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn(
        "px-5 bg-white w-full flex flex-col transition-all duration-300 py-5",
        collapsed ? "max-w-20" : "max-w-[320px]"
      )}
    >
      <ul className="flex-grow">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive =
            item.href.length > 1
              ? pathname.includes(item.href)
              : item.href === pathname;

          return (
            <li
              key={item.name}
              className={cn("hover:bg-active/50", isActive && "bg-active")}
            >
              <Link
                href={item.href}
                className={cn(
                  `flex items-center gap-4 rounded-lg px-5 py-4`,
                  isActive ? "text-black" : "text-grey"
                )}
              >
                <span className={cn(isActive ? "text-primary" : "text-grey")}>
                  <item.icon />
                </span>
                {!collapsed && <span>{item.name}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
