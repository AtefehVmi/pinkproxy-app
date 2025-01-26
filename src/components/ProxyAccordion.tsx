"use client";

import cn from "@/utils/cn";
import { useState } from "react";

const accordionItems = [
  { name: "Overview", href: "/" },
  { name: "Generator", href: "/" },
  { name: "Plans", href: "/" },
  { name: "Documentaion", href: "/" },
];

const ProxyAccordion = () => {
  const [isActive, setIsActive] = useState<number | null>(2);
  return (
    <div className="flex gap-2">
      {accordionItems.map((item, index) => (
        <div
          onClick={() => setIsActive(index)}
          className={cn(
            "px-[18px] py-[14px] cursor-pointer rounded-[4px] text-base leading-4 font-semibold",
            isActive === index ? "text-white bg-deepRed" : "bg-white text-grey"
          )}
          key={index}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
};
export default ProxyAccordion;
