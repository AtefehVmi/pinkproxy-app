"use client";

import React from "react";

import cn from "@/utils/cn";

import { useRouter } from "next/navigation";
import Button from "@/components/Button";

interface Product {
  name: string;
  desc?: string;
  unit: string;
  price: number;
  tag: string;
}

interface PricingProps {
  products?: Product[];
  plans?: string[];
}

const Pricing: React.FC<PricingProps> = ({ products, plans }) => {
  const router = useRouter();
  return (
    <div className="">
      {products?.length === 6 && (
        <div className="grid grid-cols-3 gap-4">
          {products.map((product, index) => (
            <div
              className="flex flex-col bg-white dark:bg-dark-300 gap-[30px] p-6"
              key={index}
            >
              <div className="flex flex-col gap-5 items-start">
                <div
                  className={cn(
                    `py-2 px-[10px] rounded-[6px] text-white text-sm leading-[14px] font-semibold`,
                    index === 0 ? "bg-black" : "bg-primary"
                  )}
                >
                  {product.tag}
                </div>

                <div className="flex flex-col gap-[10px]">
                  <p className="text-xl leading-5 font-semibold">
                    {product.name}
                  </p>
                  <p className="text-sm leading-[19.6px] text-grey whitespace-pre-line">
                    {product.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-end">
                <p className="text-black text-end text-[28px] leading-[28px] font-medium">
                  ${product.price}
                </p>
                <p className="font-semibold pl-1 text-end text-grey text-lg leading-[18px]">
                  /{product.unit}
                </p>
              </div>

              <Button variant="tertiary">Buy now</Button>
            </div>
          ))}
        </div>
      )}

      {products?.length === 4 && (
        <div className="grid grid-cols-4 gap-[14px]">
          {products.map((product, index) => (
            <div
              className="flex bg-white dark:bg-dark-300 flex-col gap-[30px] p-6 justify-between"
              key={index}
            >
              <div className="flex flex-col gap-5 items-start">
                <div
                  className={cn(
                    `py-2 px-[10px] rounded-[6px] text-white text-sm leading-[14px] font-semibold`,
                    index === 0 ? "bg-black" : "bg-primary"
                  )}
                >
                  {product.tag}
                </div>

                <div className="flex flex-col gap-[10px]">
                  <p className="text-xl leading-5 font-semibold">
                    {product.name}
                  </p>
                  <p className="text-sm leading-[19.6px] text-grey whitespace-pre-line">
                    {product.desc}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-[30px]">
                <div className="flex items-end">
                  <p className="text-black text-end text-[28px] leading-[28px] font-medium">
                    ${product.price}
                  </p>
                  <p className="font-semibold pl-1 text-end text-grey text-lg leading-[18px]">
                    /{product.unit}
                  </p>
                </div>

                <Button variant="tertiary">Buy now</Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {products?.length === 1 && (
        <div className="">
          {products.map((product, index) => (
            <div
              className="p-10 bg-white dark:bg-dark-300 gap-20 flex justify-between"
              key={index}
            >
              <div className="flex flex-col justify-between flex-grow">
                <div className="flex flex-col gap-[30px]">
                  <div className="flex items-start flex-col gap-5">
                    <div className="bg-black py-2 px-[10px] rounded-[6px] text-white font-semibold text-sm leading-[14px]">
                      {product.tag}
                    </div>
                    <p className="text-[20px] leading-[20px] font-semibold text-black">
                      {product.name}
                    </p>
                  </div>

                  <div className="flex items-end">
                    <p className="text-black text-end text-[28px] leading-[28px] font-medium">
                      ${product.price}
                    </p>
                    <p className="font-semibold pl-1 text-end text-paragraph text-lg leading-[18px]">
                      /{product.unit}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => router.push("https://dashboard.digiproxy.cc")}
                  className="w-full"
                >
                  Buy now
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 w-[612px]">
                {plans?.map((plan, index) => (
                  <div
                    className={`bg-card px-5 py-[17px] flex items-center gap-2 ${
                      index === 0
                        ? "font-semibold text-lg leading-[18px]"
                        : "text-base font-medium leading-4"
                    }`}
                    key={index}
                  >
                    {/* {index !== 0 && <Image alt="" src={checkboxIcon} />} */}
                    {plan}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Pricing;
