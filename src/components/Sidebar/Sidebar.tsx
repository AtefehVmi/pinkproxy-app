"use client";

import cn from "@/utils/cn";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import SIDEBAR_ITEMS from "./sidebarItems";
import Link from "next/link";
import ChevronIcon from "public/icons/chevron-down 1.svg";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleProductsMenu = () => {
    setIsProductsMenuOpen((open) => !open);
  };

  return (
    <div
      className={cn(
        "px-5 bg-white w-full h-[calc(100vh_-_77px)] flex flex-col transition-all duration-300 py-5",
        collapsed ? "max-w-20" : "max-w-[320px]"
      )}
    >
      <ul className="flex-grow">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive =
            item.href.length > 1
              ? pathname.includes(item.href)
              : item.href === pathname;

          const hasChildren = !!item.children;

          return (
            <li
              key={item.name}
              className={cn(
                !hasChildren && "hover:bg-active/50 rounded-lg",
                isActive && !hasChildren && "bg-active"
              )}
            >
              <div
                onClick={toggleProductsMenu}
                className={cn(
                  "flex items-center justify-between px-5 py-4 cursor-pointer",
                  hasChildren && "hover:bg-active/50"
                )}
              >
                <Link
                  href={item.href}
                  className={cn(
                    `flex items-center gap-4`,
                    isActive && !hasChildren ? "text-black" : "text-grey"
                  )}
                >
                  <span
                    className={cn(
                      isActive && !hasChildren ? "text-primary" : "text-grey"
                    )}
                  >
                    <item.icon />
                  </span>
                  {!collapsed && (
                    <span className="text-lg leading-[18px] font-medium">
                      {item.name}
                    </span>
                  )}
                </Link>

                {!collapsed && hasChildren && (
                  <ChevronIcon
                    className={cn(
                      "transition-transform duration-300",
                      isActive ? "text-primary" : "text-grey",
                      isProductsMenuOpen && "rotate-180"
                    )}
                  />
                )}
              </div>
              {/* Render children if the item has them */}
              {hasChildren && !collapsed && isProductsMenuOpen && (
                <ul className="transition-transform duration-300">
                  {item.children.map((child) => {
                    const isChildActive = pathname.includes(child.href);
                    return (
                      <li key={child.name}>
                        <Link
                          href={child.href}
                          className={cn(
                            "flex items-center pl-10 gap-[14px] py-[17px]",
                            isChildActive
                              ? "text-black bg-active"
                              : "text-grey hover:bg-active/50"
                          )}
                        >
                          <span
                            className={cn(
                              isChildActive ? "text-primary" : "text-grey"
                            )}
                          >
                            <child.icon />
                          </span>
                          <span className="text-lg leading-[18px] font-medium">
                            {child.name}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Sidebar;
