"use client";
import Button from "@/components/Button";
import ProgressBar from "@/components/ProgressBar";
import Text from "@/components/Text";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { useQuery } from "@tanstack/react-query";
import RotatingIcon from "public/icons/rotating-bg.svg";
import SettingsIcon from "public/icons/settings-4-fill.svg";
import Loader from "@/components/Loader";
import { getResidentialDetails } from "@/services/residential";

const ActiveProxy = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_DETAILS,
    queryFn: () => getResidentialDetails(),
  });

  const proxies = [
    {
      icon: RotatingIcon,
      name: "Rotating\n Residential",
      trafficLeft: isLoading ? (
        <Loader />
      ) : (
        `${data?.premium?.unused_gb_sum ?? 0} GB`
      ),
      orders: 24,
      trafficUsage: `${data?.premium?.used_gb_sum ?? 0} GB`,
    },
    {
      icon: RotatingIcon,
      name: "Budget\n Residential",
      trafficLeft: isLoading ? (
        <Loader />
      ) : (
        `${data?.budget?.availableTraffic ?? 0} GB`
      ),
      orders: 24,
      trafficUsage: `${data?.budget?.usedTraffic ?? 0} GB`,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[14px]">
      {proxies.map((item, index) => (
        <div key={index} className="bg-white flex flex-col p-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-[14px] items-center">
              <item.icon />
              <p className="text-lg leading-[23.4px] font-medium whitespace-pre-line">
                {item.name}
              </p>
            </div>

            <div className="p-[10px] bg-active rounded-[4px]">
              <SettingsIcon className="text-grey" />
            </div>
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
              <TextSmall>{item.orders}</TextSmall>
              <p className="text-sm leading-[14px] font-medium text-grey">
                Orders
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

      <div className="bg-white flex flex-col gap-5 p-6">
        <div className="flex justify-between items-center">
          <div className="flex gap-[14px] items-center">
            <RotatingIcon />
            <p className="text-lg leading-[23.4px] font-medium whitespace-pre-line">
              Rotating Residential
            </p>
          </div>

          <div className="flex items-end">
            <p className="text-xl leading-5 font-medium">$2.79</p>
            <p className="text-sm leading-[14px] font-semibold text-grey">
              /GB
            </p>
          </div>
        </div>

        <Text className="text-grey">
          Scrape any data with real residential proxies to avoid getting
          blocked.
        </Text>

        <Button variant="tertiary">Buy now</Button>
      </div>
    </div>
  );
};
export default ActiveProxy;
