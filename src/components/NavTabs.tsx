"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useId } from "react";
import extractParamsFromPathname from "@/utils/extractParamsFromPathname";
import cn from "@/utils/cn";

type PropsType = {
  className?: string;
  options?: Option<string>[];
};

const tabOptions = {
  default: [
    { label: "Overview", value: "overview" },
    { label: "Generator", value: "generator" },
    { label: "Plans", value: "plans" },
  ],
  staticPages: [
    { label: "Overview", value: "overview" },
    { label: "Plans", value: "plans" },
  ],
};

const staticRoutes = ["static-residential", "lte", "datacenter"];

const NavTabs = ({ className, options }: PropsType) => {
  const id = useId();
  const pathname = usePathname();
  const params = extractParamsFromPathname<{ base: string; tab: string }>(
    pathname,
    "/:base/:tab"
  );

  let defaultOptions = options;

  if (!defaultOptions || !options?.length) {
    defaultOptions = staticRoutes.some((route) => pathname.includes(route))
      ? tabOptions.staticPages
      : tabOptions.default;
  }

  return (
    <nav className={cn("overflow-x-auto [scrollbar-width:none]", className)}>
      <ul className="max-w-[80vw] lg:max-w-880 flex flex-nowrap whitespace-nowrap justify-start items-center gap-2">
        {defaultOptions.map((item, i) => {
          const itemPathname = `/${params?.base}/${item.value}`;
          const isActive = pathname === itemPathname;
          return (
            <li key={`${id}-${i}`}>
              <Link
                href={itemPathname}
                className={cn(
                  "inline-block px-4 py-3 cursor-pointer rounded-[4px] text-base leading-4 font-semibold",
                  isActive
                    ? "text-white dark:text-dark-300 bg-deepRed dark:bg-dark-800"
                    : "bg-white dark:bg-dark-300 text-grey dark:text-dark-700"
                )}
              >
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
