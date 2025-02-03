"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PORT_OPTIONS, useProxiesData } from "@/contexts/proxiesData";
import Autocomplete from "@/components/Autocomplete";
import InputNumber from "@/components/InputNumber";
import TabMenu from "@/components/TabMenu";
import Text from "@/components/Text";
import Rotating from "public/icons/rotating-bg.svg";
import CheckboxIcon from "public/icons/checkbox-circle-fill.svg";
import Button from "@/components/Button";
import ChevronIcon from "public/icons/chevron-right.svg";
import { ROUTES } from "@/constants/routes";

const features = [
  "Precise Geo-Targeting",
  "Multi-Protocol Compatibility",
  "Dynamic Proxy Rotation",
  "Unlimited Scalability",
  "24/7 Expert Support",
  "Lightning-Fast Performance",
  "24/7 support",
];


const Configurator = () => {

  const proxiesData = useProxiesData();

  //-------------------------------------------------------------------------------------------------

  const [errors, setErrors] = useState<{ location?: string }>({});

  //-------------------------------------------------------------------------------------------------

  const router = useRouter();
  const searchparams = useSearchParams();

  // const planId = searchparams.get("planId");
  const protocol = searchparams.get("protocol") ?? PORT_OPTIONS[0].value;
  const quantity = searchparams.has("quantity") && parseInt(searchparams.get("quantity")!);
  const location = searchparams.has("location") && parseInt(searchparams.get("location")!);

  const handleChange = (values: Nullable<Partial<{ location: number; quantity: number; protocol: string; }>>) => {
    const query = new URLSearchParams(searchparams.toString());

    if (values.location) query.set("location", `${values.location}`);
    if (values.quantity) query.set("quantity", `${values.quantity}`);
    if (values.protocol) query.set("protocol", values.protocol);

    router.replace(`${ROUTES.IPV6_DATACENTER_CONFIGURATOR}?${query.toString()}`);
  };

  useEffect(() => {
    if (!searchparams.has("protocol")) {
      handleChange({ protocol: PORT_OPTIONS[0].value })
    }
  }, []);

  //-------------------------------------------------------------------------------------------------

  const handleButtonClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!location) {
      e.preventDefault();
      setErrors({
        location: "select"
      })
    }

  }

  return (
    <div className="flex items-start justify-center">
      <Link
        href={ROUTES.IPV6_DATACENTER_CONFIGURATOR}
        className="hidden md:inline-block rotate-180 hover:bg-grey/5 border-[1px] p-[10px] rounded-[4px] mr-5 border-borderColor bg-white"
      >
        <ChevronIcon />
      </Link>
      <div className="md:max-w-[620px] flex flex-col gap-10 ">
        <div className="bg-white p-8">
          <div className="mb-7 flex gap-[14px] items-center">
            <Rotating />
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-lg leading-[18px]">
                Datacenter IPv6
              </h3>
              <p className="text-sm leading-[14px] text-grey">
                Engineered for seamless performance across diverse use cases
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Autocomplete
              allocateSpaceForDescription
              error={!!errors.location}
              description={errors.location}
              fullWidth
              label="Country"
              value={location || null}
              options={proxiesData.ipv6.countries}
              onChange={({ value }) => handleChange({ location: value })} />

            <InputNumber
              allocateSpaceForDescription
              fullWidth
              label="Quantity"
              placeholder="Quantity"
              value={quantity || null}
              onChange={({ value }) => handleChange({ quantity: value })} />
          </div>

          <TabMenu
            label="Select port"
            fullWidth
            colorVariant="primary"
            variant="fill"
            value={protocol}
            onChange={({ value }) => handleChange({ protocol: value })}
            options={PORT_OPTIONS} />

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
            {features.map((item, index) => (
              <div className="flex items-center gap-2" key={index}>
                <CheckboxIcon />
                <p className="text-sm leading-[14px] font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Button
          href={{
            pathname: ROUTES.CART,
            query: searchparams.toString()
          }}
          onClick={handleButtonClick}
          variant="primary"
          className="w-full">
          Continue
        </Button>
      </div>
    </div>
  );
};
export default Configurator;
