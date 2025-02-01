"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useId } from "react";
import cn from "@/utils/cn";

type PropsType = {
  className?: string;
  options: Option<string>[];
}

const NavTabs = ({ options, className }: PropsType) => {
  const id = useId();
  const pathname = usePathname();

  return (
    <nav className={cn("overflow-x-scroll max-w-[90vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}>
      <ul className="flex flex-nowrap justify-start items-center gap-2">
        {options.map((item, i) => {
          const isActive = pathname.includes(item.value);
          return (
            <li key={`${id}-${i}`}>
              <Link
                href={item.value}
                className={cn(
                  "inline-block px-4 py-3 cursor-pointer rounded-[4px] text-base leading-4 font-semibold",
                  isActive ? "text-white bg-deepRed" : "bg-white text-grey"
                )}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
export default NavTabs;
