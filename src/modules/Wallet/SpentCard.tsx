"use client";

import BarCharts from "@/components/BarCharts";
import cn from "@/utils/cn";
import { useState } from "react";

const data = [
  {
    name: "1 Dec",
    uv: 50,
  },
  {
    name: "",
    uv: 170,
  },
  {
    name: "",
    uv: 100,
  },
  {
    name: "",
    uv: 150,
  },
  {
    name: "",
    uv: 150,
  },
  {
    name: "",
    uv: 170,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "",
    uv: 170,
  },
  {
    name: "",
    uv: 100,
  },
  {
    name: "",
    uv: 150,
  },
  {
    name: "",
    uv: 150,
  },
  {
    name: "",
    uv: 170,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "",
    uv: 0,
  },
  {
    name: "31 Dec",
    uv: 200,
  },
];

const filterData = ["1D", "7D", "1M", "1Y", "All"];

const SpentCard = () => {
  const [activeFilter, setActiveFilter] = useState("1M");

  return (
    <div className="w-full flex flex-col h-[19.375rem] bg-white">
      <div className="flex justify-between px-4 md:px-6">
        <div>
          <h2 className="text-base md:text-lg leading-none font-medium pt-6">
            Spent
          </h2>
          <h3 className="text-2xl md:text-[28px] leading-7 whitespace-nowrap font-medium mt-[22px]">
            2,854 $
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

      <BarCharts data={data} dataKey={"uv"} XdataKey={"name"} />
    </div>
  );
};
export default SpentCard;
