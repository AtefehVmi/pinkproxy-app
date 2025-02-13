"use client";
import Button from "@/components/Button";
import ProgressBar from "@/components/ProgressBar";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { useQuery } from "@tanstack/react-query";
import RotatingIcon from "public/icons/rotating-bg.svg";
import BudgetIcon from "public/products/budget_resi.svg";
import StaticIcon from "public/products/static_resi.svg";
import SettingsIcon from "public/icons/settings-4-fill.svg";
import Loader from "@/components/Loader";
import { getResidentialDetails } from "@/services/residential";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const ActiveProxy = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_DETAILS,
    queryFn: () => getResidentialDetails(),
  });

  const proxies = [
    {
      icon: RotatingIcon,
      generator: ROUTES.ROTATING_RESIDENTIAL_GENERATOR,
      name: "Rotating\n Residential",
      trafficLeft: isLoading ? (
        <Loader />
      ) : (
        `${data?.premium?.unused_gb_sum?.toFixed(2) ?? 0} GB`
      ),
      orders: 24,
      trafficUsage: `${data?.premium?.used_gb_sum?.toFixed(2) ?? 0} GB`,
    },
    {
      icon: BudgetIcon,
      name: "Budget\n Residential",
      generator: ROUTES.BUDGET_RESIDENTIAL_GENERATOR,
      trafficLeft: isLoading ? (
        <Loader />
      ) : (
        `${data?.budget?.availableTraffic?.toFixed(2) ?? 0} GB`
      ),
      orders: 24,
      trafficUsage: `${data?.budget?.usedTraffic?.toFixed(2) ?? 0} GB`,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[14px]">
      {proxies.map((item, index) => (
        <div
          key={index}
          className="bg-white dark:bg-dark-300 flex flex-col p-6"
        >
          <div className="flex justify-between items-center">
            <div className="flex gap-[14px] items-center">
              <item.icon width={46} height={46} />
              <p className="text-lg leading-[23.4px] font-medium whitespace-pre-line">
                {item.name}
              </p>
            </div>

            <Link
              className="p-[10px] bg-active dark:bg-dark-400 rounded-[4px]"
              href={item.generator}
            >
              <SettingsIcon className="text-grey" />
            </Link>
          </div>

          <div className="flex justify-between mt-10">
            <div className="flex flex-col gap-2">
              <TextSmall>{item.trafficLeft}</TextSmall>
              <p className="text-sm leading-[14px] font-medium text-grey">
                Traffic Left
              </p>
            </div>

            <div className="w-[1px] h-full bg-borderColor"></div>

            <div className="flex flex-col gap-2">
              <TextSmall>{item.trafficUsage}</TextSmall>
              <p className="text-sm leading-[14px] font-medium text-grey">
                Traffic Used
              </p>
            </div>
          </div>

          <div className="mt-[36px]">
            <ProgressBar progress={100} />
          </div>
        </div>
      ))}

      <div className="bg-white dark:bg-dark-300 flex flex-col gap-5 p-6">
        <div className="flex justify-between items-center">
          <div className="flex gap-[14px] items-center">
            <StaticIcon width={46} height={46} />
            <p className="text-lg leading-[23.4px] font-medium whitespace-pre-line">
              Static Residential
            </p>
          </div>

          <div className="flex items-end">
            <p className="text-xl leading-5 font-medium">$2.00</p>
            <p className="text-sm leading-[14px] font-semibold text-grey">
              /Week
            </p>
          </div>
        </div>

        <Text className="grow text-grey">
          Scrape any data with real residential proxies to avoid getting
          blocked.
        </Text>
        <Link href={ROUTES.STATIC_RESIDENTIAL_PLANS} className="w-full">
          <Button variant="tertiary" className="w-full">
            Buy now
          </Button>
        </Link>
      </div>
    </div>
  );
};
export default ActiveProxy;
