"use client";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import ProgressBar from "@/components/ProgressBar";
import TextSmall from "@/components/TextSmall";
import { QUERY_KEYS } from "@/constants/keys";
import { getResidentialDetails } from "@/services/residential";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import ChevronRightIcon from "public/icons/chevron-right.svg";

const TrafficLeftCard = ({ type }: { type: "budget" | "premium" }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_DETAILS,
    queryFn: () => getResidentialDetails(),
  });

  const availableTraffic =
    type === "budget"
      ? data?.budget?.availableTraffic
      : data?.premium?.unused_gb_sum;

  const usedTraffic =
    type === "budget" ? data?.budget?.usedTraffic : data?.premium?.used_gb_sum;

  return (
    <div className="bg-white p-6 flex flex-col">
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
              <p className="text-lg leading-none font-medium text-grey">
                / {usedTraffic ?? 0} GB
              </p>
            </>
          )}
        </div>
        <TextSmall className="text-grey">70%</TextSmall>
      </div>

      <ProgressBar className="mt-[30px]" progress={70} />

      <div className="bg-active p-3.5 mt-5 flex justify-between items-center">
        <TextSmall>Auto Topup</TextSmall>
        <div className="flex gap-[10px]">
          <TextSmall className="text-grey">$ 0 / Month</TextSmall>
          <ChevronRightIcon />
        </div>
      </div>
      <Link href={"./plans"} className="w-full">
        <Button variant="tertiary" className="w-full mt-[52px]">
          Buy more
        </Button>
      </Link>
    </div>
  );
};
export default TrafficLeftCard;
