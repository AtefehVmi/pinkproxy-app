"use client";

import AreaCharts from "@/components/AreaCharts";
import { QUERY_KEYS } from "@/constants/keys";
import { getResidentialUsage } from "@/services/residential";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const filterData = ["1D", "7D", "1M", "1Y", "All"];

const TrafficUsage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const { data } = useQuery({
    queryKey: QUERY_KEYS.RESIDENTIAL_USAGE,
    queryFn: () => getResidentialUsage(),
  });

  return (
    <div className="w-full h-[19.375rem] bg-white dark:bg-dark-300">
      <div className="flex justify-between items-start px-5 md:px-6">
        <div>
          <h2 className="text-base md:text-lg leading-none font-medium pt-6">
            Traffic usage
          </h2>
          <h3 className="text-2xl leading-none md:text-[28px] whitespace-nowrap font-medium mt-3.5 md:mt-[22px]">
            0 GB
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

      <AreaCharts data={data ?? []} />
    </div>
  );
};
export default TrafficUsage;
