"use client";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { ROUTES } from "@/constants/routes";
import { getAutoTopup } from "@/services/autoRenewal";
import { getResidentialDetails } from "@/services/residential";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import ChevronRightIcon from "public/icons/chevron-right.svg";

const TrafficLeftCard = ({ type }: { type: "budget" | "premium" }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_DETAILS,
    queryFn: () => getResidentialDetails(),
  });

  const { data: autoTopup, isLoading: topUpLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_AUTO_TOP(type),
    queryFn: () => getAutoTopup(type),
  });

  const availableTraffic =
    type === "budget"
      ? data?.budget?.availableTraffic?.toFixed(2)
      : data?.premium?.unused_gb_sum?.toFixed(2);

  return (
    <div className="bg-white dark:bg-dark-300 p-6 flex flex-col h-full">
      <h3 className="text-lg leading-[18px] font-medium">Traffic left</h3>

      <div className="mt-[22px] flex items-center justify-between">
        <div className="flex items-baseline">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              <p className="text-[28px] leading-7 font-medium">
                {availableTraffic ?? 0} GB
              </p>
            </>
          )}
        </div>
      </div>

      <div className="bg-active dark:bg-dark-400 p-3.5 mt-5 flex justify-between items-center">
        <TextSmall>Auto Topup</TextSmall>
        <Link href={ROUTES.AUTO_RENEWALS} className="flex gap-[10px]">
          <TextSmall className="text-grey dark:text-dark-700">
            {topUpLoading ? (
              <Loader />
            ) : autoTopup?.enabled ? (
              "Enabled"
            ) : (
              "Disabled"
            )}
          </TextSmall>
          <ChevronRightIcon />
        </Link>
      </div>
      <div className="grow flex items-end">
        <Link href={"./plans"} className="w-full">
          <Button variant="tertiary" className="w-full mt-[52px]">
            Purchase Traffic
          </Button>
        </Link>
      </div>
    </div>
  );
};
export default TrafficLeftCard;
