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

const RequestsCard = ({ productId }: { productId?: ProductIdEnum }) => {
  const [activeFilter, setActiveFilter] = useState<string>("1M");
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
      return data
        .filter(
          (el) =>
            (now.getTime() - new Date(el.date).getTime()) /
              (1000 * 60 * 60 * 24) <=
            filterMap[activeFilter]
        )
        .map((el) => {
          if (!productId) {
            const total = Object.entries(el).reduce(
              (acc, [key, val]) => (key !== "date" ? acc + val : acc),
              0
            );

            return { date: el.date, total: total };
          }
          return el[productId] ? el : null;
        })
        .filter(Boolean);
    },
  });

  const total = data?.reduce((acc, curr) => {
    if (!productId) {
      return acc + curr?.total;
    }
    return acc + (curr?.[productId] ?? 0);
  }, 0);

  return (
    <div className="w-full h-[19.375rem] bg-white dark:bg-dark-300">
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
                  ? "bg-deepRed dark:bg-white text-white dark:text-dark-300"
                  : "bg-active dark:bg-dark-400 text-grey dark:text-dark-700"
              )}
            >
              {filter}
            </div>
          ))}
        </div>
      </div>

      <BarCharts
        data={data ?? []}
        dataKey={productId || "total"}
        XdataKey="date"
        isLoading={isLoading}
      />
    </div>
  );
};
export default RequestsCard;
