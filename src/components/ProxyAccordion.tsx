"use client";

import cn from "@/utils/cn";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const accordionItems = [
  { name: "Overview", slug: "/overview" },
  { name: "Generator", slug: "/" },
  { name: "Plans", slug: "/plans" },
  { name: "Documentaion", slug: "/" },
];

const ProxyAccordion = () => {
  const [isActive, setIsActive] = useState<number | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const proxy = pathname.split("/")[1];

  return (
    <div className="flex gap-2">
      {accordionItems.map((item, index) => {
        const href = `/${proxy}/${item.slug}`; // Construct dynamic URL

        return (
          <div
            onClick={() => {
              setIsActive(index);
              router.push(href); // Navigate to the dynamic URL
            }}
            className={cn(
              "px-[18px] py-[14px] cursor-pointer rounded-[4px] text-base leading-4 font-semibold",
              isActive === index
                ? "text-white bg-deepRed"
                : "bg-white text-grey"
            )}
            key={index}
          >
            {item.name}
          </div>
        );
      })}
    </div>
  );
};
export default ProxyAccordion;
