"use client";

import Text from "@/components/Text";
import Rotating from "public/icons/rotating-bg.svg";
import { useState } from "react";
import { Range } from "react-range";
import Checkbox from "public/icons/checkbox-circle-fill.svg";
import Button from "@/components/Button";
import Chevron from "public/icons/chevron-right.svg";
import Link from "next/link";
import { usePathname } from "next/navigation";

const dataObj = {
  "rotating-residential": {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
  "budget-residential": {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
  "static-residential": {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
  "datacenter-ipv4": {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
  "datacenter-ipv6": {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
  lte: {
    allFeatures: {
      features: [
        "Precise Geo-Targeting",
        "Multi-Protocol Compatibility",
        "Dynamic Proxy Rotation",
        "Unlimited Scalability",
        "24/7 Expert Support",
        "Lightning-Fast Performance",
        "24/7 support",
      ],
    },
  },
};

const BuyMore = () => {
  const [gigRange, setGigRange] = useState([1]);

  const pathname = usePathname();
  const category = pathname.split("/")[1];

  function onChangeGig(values: number[]) {
    setGigRange(values);
  }

  if ("rotating-residential" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">
                  Rotating Residential
                </h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj["rotating-residential"].allFeatures.features.map(
                (item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <Link href={"/configurator/cart"} className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </Link>
        </div>
      </div>
    );
  else if ("budget-residential" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">
                  Budget Residential
                </h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj["budget-residential"].allFeatures.features.map(
                (item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  else if ("static-residential" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">
                  Static Residential
                </h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj["static-residential"].allFeatures.features.map(
                (item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  else if ("datacenter-ipv4" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">
                  Datacenter IPV4
                </h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj["datacenter-ipv4"].allFeatures.features.map(
                (item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  else if ("datacenter-ipv6" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">
                  Datacenter IPV6
                </h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj["datacenter-ipv6"].allFeatures.features.map(
                (item, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Checkbox />
                    <p className="text-sm leading-[14px] font-medium">{item}</p>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  else if ("lte" === category)
    return (
      <div className="flex items-start justify-center">
        <Link
          href={""}
          className="rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
        >
          <Chevron />
        </Link>
        <div className="flex flex-col gap-10 max-w-[620px]">
          <div className="bg-white min-w-[620px] p-[30px]">
            <div className="flex gap-[14px] items-center">
              <Rotating />
              <div className="flex flex-col gap-2">
                <h3 className="font-medium text-lg leading-[18px]">24h LTE</h3>
                <p className="text-sm leading-[14px] text-grey">
                  Creating new order
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-grow flex-col gap-2">
              <p className="text-sm leading-[14px] font-medium text-grey">
                When to add
              </p>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter value"
                  className="w-full border-[1px] border-borderColor rounded-[4px] placeholder:text-base placeholder:leading-4 placeholder:font-medium placeholder:text-grey py-3 px-4 pr-12" // Added padding for the GB text
                />
                <span className="absolute inset-y-0 right-4 flex items-center text-base leading-4 text-grey font-medium">
                  GB
                </span>
              </div>

              <div className="flex flex-col flex-grow items-center gap-2 mt-[30px]">
                <div className="w-full h-auto">
                  <Range
                    onChange={onChangeGig}
                    values={gigRange}
                    min={1}
                    max={100}
                    renderTrack={({ props, children }) => {
                      const percentage = ((gigRange[0] - 1) / (100 - 1)) * 100; // Calculate the percentage of the filled track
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
                    100 GB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-[620px] grid grid-cols-2 gap-5">
            <div className="bg-white p-[30px] flex flex-col gap-[36px]">
              <div className="flex flex-col gap-5">
                <h4 className="text-lg leading-[18px] font-medium">
                  Custom plan details
                </h4>
                <div className="flex items-end">
                  <p className="text-[28px] leading-7 font-medium">$2.79</p>
                  <p className="text-lg leading-[18px] font-medium text-grey">
                    /GB
                  </p>
                </div>
                <p className="text-lg leading-[18px] font-medium text-grey">
                  $200.20 per 50 GB
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <Text>
                  Reliable access for low-mid volume, limited data tasks
                </Text>

                <div className="bg-tertiary p-[10px] text-sm leading-[14px] font-medium text-grey">
                  Save: 20% ($10)
                </div>
              </div>
            </div>

            <div className="bg-white p-5 gap-[14px] flex flex-col">
              {dataObj.lte.allFeatures.features.map((item, index) => (
                <div className="flex items-center gap-2" key={index}>
                  <Checkbox />
                  <p className="text-sm leading-[14px] font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full">
            <Button variant="secondary" className="min-w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
};
export default BuyMore;
