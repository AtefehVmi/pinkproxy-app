import Link from "next/link";
import Chevron from "public/icons/chevron-right.svg";
import React from "react";

interface DescriptionProps {
  title: string;
  desc: string;
  Icon: React.ElementType;
  href: string;
}

const Description: React.FC<DescriptionProps> = ({
  title,
  desc,
  Icon,
  href,
}) => {
  return (
    <div className="flex flex-col gap-5 bg-white dark:bg-dark-300 p-6 w-full">
      <div className="flex gap-[14px] items-center">
        <Icon width={"35px"} height={"35px"} />
        <h2 className="text-[22px] leading-[28.64px] font-medium">{title}</h2>
      </div>

      <p className="text-sm leading-[19.6px] text-grey">{desc}</p>

      <Link href={href} className="flex w-fit items-center gap-[10px]">
        <p className="font-semibold text-sm leading-[19.6px] text-grey">
          Learn more
        </p>
        <Chevron />
      </Link>
    </div>
  );
};
export default Description;
