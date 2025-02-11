"use client";

import BarCharts from "@/components/BarCharts";
import { ProductIdEnum } from "@/constants/enums";
import { QUERY_KEYS } from "@/constants/keys";
import { getOrdersChart } from "@/services/user";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const filterData: string[] = ["1D", "7D", "1M", "1Y", "All"];

type FilterMap = {
  [key: string]: number;
};

const RequestsCard = ({ productId }: { productId: ProductIdEnum }) => {
  const [activeFilter, setActiveFilter] = useState<string>(filterData[2]);
  const { data, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.ORDERS_CHARTS, activeFilter],
    queryFn: () => getOrdersChart(),
    select: (data) => {
      const now = new Date();
      const filterMap: FilterMap = {
        "1D": 1,
        "7D": 7,
        "1M": 30,
        "1Y": 365,
        All: Infinity,
      };
      return data.filter(
        (el) =>
          el[productId] &&
          (now.getTime() - new Date(el.date).getTime()) /
            (1000 * 60 * 60 * 24) <=
            filterMap[activeFilter]
      );
    },
  });

  const total = data?.reduce((acc, curr) => acc + (curr?.[productId] ?? 0), 0);

  return (
    <div className="w-full h-[19.375rem] bg-white">
      <div className="flex justify-between px-6">
        <div>
          <h2 className="text-base md:text-lg leading-none font-medium pt-6">
            Total Purchases
          </h2>
          <h3 className="text-2xl md:text-[28px] leading-none font-medium mt-3.5 md:mt-5">
            {total}
          </h3>
        </div>

        <div className="flex gap-2 pt-6 h-fit">
          {filterData.map((filter, index) => (
            <div
              onClick={() => setActiveFilter(filter)}
              key={`${index}-${filter}`}
              className={cn(
                "p-2 md:p-2.5 rounded cursor-pointer text-xs md:text-sm leading-none font-semibold",
                activeFilter === filter
                  ? "bg-deepRed text-white"
                  : "bg-active text-grey"
              )}
            >
              {filter}
            </div>
          ))}
        </div>
      </div>

      <BarCharts
        data={data ?? []}
        dataKey={productId}
        XdataKey="date"
        isLoading={isLoading}
      />
    </div>
  );
};
export default RequestsCard;
