"use client";

import React from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import Loader from "./Loader";

interface AreaChartProps {
  data: any[];
  dataKey: string | number;
  XdataKey: string | number;
  isLoading?: boolean;
}

const BarCharts: React.FC<AreaChartProps> = ({
  data,
  dataKey,
  XdataKey,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full w-full">
        <Loader />
      </div>
    );
  }
  return (
    <ResponsiveContainer height={"60%"} width={"98%"} className={""}>
      <BarChart
        barGap={20}
        data={data}
        margin={{ top: 30, right: 24, left: -15, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="95%" stopColor="#FF31C5" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#FF31C5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey={XdataKey}
          tickLine={false}
          tickMargin={10}
          padding={{ left: 14 }}
          axisLine={false}
          tick={{ fill: "#6F777A", fontSize: 14, fontWeight: 500 }}
        />
        <YAxis
          domain={[0, 1]}
          allowDecimals={false}
          tickCount={5}
          axisLine={false}
          tickLine={false}
          tickMargin={14}
          tick={{
            fill: "#6F777A",
            fontSize: 14,
            fontWeight: 500,
            textAnchor: "start",
          }}
        />
        <Bar
          dataKey={dataKey}
          fill="#FF31C5"
          barSize={6.6}
          shape={(props: any) => {
            const { x, y, width, height, payload } = props;
            return (
              <rect
                x={x}
                y={payload.uv === 0 ? y - 4 : y}
                width={width}
                height={payload.uv === 0 ? 4 : height}
                fill={payload.uv === 0 ? "#E7EDEE" : "#FF31C5"} // Gray color for 0
              />
            );
          }}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
export default BarCharts;
