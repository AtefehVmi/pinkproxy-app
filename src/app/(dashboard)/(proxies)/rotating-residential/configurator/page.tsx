"use client";

import Link from "next/link";
import { useState } from "react";
import Text from "@/components/Text";
import Rotating from "public/icons/rotating-bg.svg";
import { Range } from "react-range";
import Checkbox from "public/icons/checkbox-circle-fill.svg";
import InputNumber from "@/components/InputNumber";
import Button from "@/components/Button";
import Chevron from "public/icons/chevron-right.svg";
import { ProductIdEnum } from "@/constants/enums";
import { ROUTES } from "@/constants/routes";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { estimatePrice } from "@/services/purchase";
import Loader from "@/components/Loader";

const features = [
  "85M+ Residential Proxies",
  "SOCKS5/HTTPS",
  "Automatic Rotation",
  "Precise Geo-Targeting",
  "Zero IP Blocks",
  "120 Days Expiry",
  "24/7 Expert Support",
  "Sticky/Rotating Option",
];

const Configurator = () => {
  const [gigRange, setGigRange] = useState([1]);

  const { data: prices, isLoading } = useQuery({
    queryKey: QUERY_KEYS.ESTIMATE(
      ProductIdEnum.ROTATING_RESIDENTIAL,
      gigRange[0]
    ),
    queryFn: () =>
      estimatePrice({
        product: {
          id: ProductIdEnum.ROTATING_RESIDENTIAL,
          amount: gigRange[0] ?? 1,
        },
      }),
  });
  function onChangeGig(values: number[]) {
    setGigRange(values);
  }

  const max = gigRange[0] < 1000 ? 1000 : gigRange[0];

  return (
    <div className="flex items-start justify-center">
      <Link
        href={ROUTES.ROTATING_RESIDENTIAL_PLANS}
        className="hidden md:inline-block rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white dark:bg-dark-300"
      >
        <Chevron />
      </Link>
      <div className="md:max-w-[620px] flex flex-col gap-10 ">
        <div className="bg-white dark:bg-dark-300 p-8">
          <div className="flex gap-[14px] items-center">
            <div className="w-fit">
              <Rotating />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-lg leading-[18px]">
                Premium Residential
              </h3>
              <p className="text-sm leading-[14px] text-grey">
                Creating new order
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-grow flex-col gap-2">
            <p className="text-sm leading-[14px] font-medium text-grey">
              Traffic
            </p>

            <InputNumber
              fullWidth
              value={gigRange[0]}
              placeholder="Enter value"
              onChange={({ value }) => {
                if (value && value > 5000) {
                  return;
                }
                if (value) {
                  setGigRange([value]);
                } else setGigRange([0]);
              }}
              endAdornment={
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              }
            />

            <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
              <div className="w-full h-auto">
                <Range
                  onChange={onChangeGig}
                  values={
                    gigRange[0] > 1000
                      ? [1000]
                      : gigRange[0] < 1
                      ? [1]
                      : gigRange
                  }
                  min={1}
                  max={1000}
                  renderTrack={({ props, children }) => {
                    const percentage = ((gigRange[0] - 1) / (max - 1)) * 100; // Calculate the percentage of the filled track
                    return (
                      <div
                        {...props}
                        className="relative h-[4px] w-full rounded-[20px]"
                        style={props.style}
                      >
                        <div
                          className="absolute h-full bg-primary rounded-[20px]"
                          style={{ width: `${percentage}%` }}
                        />
                        <div
                          className="absolute h-full bg-primary/10 right-0 rounded-[20px]"
                          style={{ width: `${100 - percentage}%` }}
                        />
                        {children}
                      </div>
                    );
                  }}
                  renderThumb={({ props }) => (
                    <div
                      {...props}
                      key={props.key}
                      className="relative w-4 h-4 rounded-full bg-primary outline-none"
                    ></div>
                  )}
                />
              </div>

              <div className="flex w-full items-center justify-between">
                <p className="text-sm leading-[14px] font-medium text-primary">
                  1 GB
                </p>

                <p className="text-sm leading-[14px] font-medium text-primary">
                  {`1000 GB`}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-dark-300 p-[30px] flex flex-col gap-[36px]">
            <div className="flex flex-col gap-5">
              <h4 className="text-lg leading-[18px] font-medium">
                Plan details
              </h4>
              <div className="flex items-end">
                {isLoading ? (
                  <Loader />
                ) : (
                  <>
                    <p className="text-[28px] leading-7 font-medium">
                      {isNaN(+gigRange[0]) || gigRange[0] === 0
                        ? "Enter a Value"
                        : `${((prices?.final ?? 0) / gigRange[0]).toFixed(2)}`}
                    </p>
                    <p className="text-lg leading-[18px] font-medium text-grey">
                      /GB
                    </p>
                  </>
                )}
              </div>
              <p className="text-lg leading-[18px] font-medium text-grey">
                ${prices?.final ?? 0} Total
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <Text>
                Designed for large-scale scraping, they deliver fast, reliable
                connections to extract data efficiently
              </Text>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-300 p-5 gap-[14px] flex flex-col">
            {features.map((item, index) => (
              <div className="flex items-center gap-2" key={index}>
                <Checkbox />
                <p className="text-sm leading-[14px] font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <Button
          href={{
            pathname: ROUTES.CART,
            query: {
              productId: ProductIdEnum.ROTATING_RESIDENTIAL,
              productAmount: gigRange[0],
            },
          }}
          variant="primary"
          className="min-w-full"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};
export default Configurator;
