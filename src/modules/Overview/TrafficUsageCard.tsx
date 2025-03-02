"use client";
import Button from "@/components/Button";
import Loader from "@/components/Loader";
import TextSmall from "@/components/TextSmall";
import { ProductIdEnum } from "@/constants/enums";
import { QUERY_KEYS } from "@/constants/keys";
import { ROUTES } from "@/constants/routes";
import { getOrders } from "@/services/user";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import ChevronRightIcon from "public/icons/chevron-right.svg";

const TrafficUsageCard = ({ productId }: { productId: ProductIdEnum }) => {
  const { data, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS, productId],
    queryFn: () => getOrders(false, 1000, 0),
    select: (data) =>
      data.filter((order) =>
        productId ? order.product.id === productId : true
      ),
  });

  return (
    <div className="bg-white dark:bg-dark-300 h-full p-6 flex flex-col justify-between">
      <div>
        <div className="flex gap-10">
          <div>
            <h3 className="text-lg leading-[18px] font-medium">Active IPS</h3>
            {isLoading ? (
              <div className="mt-[22px]">
                <Loader />
              </div>
            ) : (
              <p className="text-[28px] leading-7 font-medium mt-[22px]">
                {data?.length}
              </p>
            )}
          </div>
        </div>

        <div className="bg-active dark:bg-dark-400 p-3.5 mt-[30px] flex justify-between items-center">
          <TextSmall>Auto renewal</TextSmall>
          <Link href={ROUTES.AUTO_RENEWALS} className="flex gap-[10px]">
            <TextSmall className="text-grey">Configure</TextSmall>
            <ChevronRightIcon />
          </Link>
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
export default TrafficUsageCard;
