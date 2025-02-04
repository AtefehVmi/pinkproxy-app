"use client";

import AreaCharts from "@/components/AreaCharts";
import cn from "@/utils/cn";
import { useState } from "react";

const data = [
  {
    name: "01.12",
    uv: 50,
  },
  {
    name: "5.12",
    uv: 50,
  },
  {
    name: "10.12",
    uv: 100,
  },
  {
    name: "15.12",
    uv: 150,
  },
  {
    name: "20.12",
    uv: 150,
  },
  {
    name: "25.12",
    uv: 170,
  },
  {
    name: "31.12",
    uv: 200,
  },
];

const filterData = ["1D", "7D", "1M", "1Y", "All"];

const TrafficUsage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  return (
    <div className="w-full h-[19.375rem] bg-white">
      <div className="flex justify-between px-6">
        <div>
          <h2 className="text-lg leading-[18px] font-medium pt-6">
            Traffic usage
          </h2>
          <h3 className="text-[28px] leading-7 font-medium mt-[22px]">
            200.4 GB
          </h3>
        </div>

        <div className="flex gap-2 pt-6 h-fit">
          {filterData.map((filter, index) => (
            <div
              onClick={() => setActiveFilter(filter)}
              key={`${index}-${filter}`}
              className={cn(
                "p-[10px] rounded cursor-pointer text-sm leading-[14px] font-semibold",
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

      <AreaCharts data={data} />
    </div>
  );
};
export default TrafficUsage;
