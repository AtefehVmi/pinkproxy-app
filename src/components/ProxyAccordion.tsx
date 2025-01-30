"use client";

import { usePathname, useRouter } from "next/navigation";
import { useId } from "react";
import cn from "@/utils/cn";

const accordionItems = [
  { name: "Overview", href: "/rotating-residential/overview" },
  { name: "Generator", href: "/rotating-residential/generator" },
  { name: "Plans", href: "/rotating-residential/plans" },
  { name: "Documentation", href: "/rotating-residential/documentation" },
];

const ProxyAccordion = () => {
  const id = useId();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex gap-2">
      {accordionItems.map((item, i) => {
        const isActive = pathname.includes(item.href);
        return (
          <div
            onClick={() => router.push(item.href)}
            className={cn(
              "px-[18px] py-[14px] cursor-pointer rounded-[4px] text-base leading-4 font-semibold",
              isActive
                ? "text-white bg-deepRed"
                : "bg-white text-grey"
            )}
            key={`${id}-${i}`}
          >
            {item.name}
          </div>
        );
      })}
    </div>
  );
};
export default ProxyAccordion;
