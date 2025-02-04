"use client";

import React from "react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface ChartData {
  name: string;
  uv: number;
}

interface AreaChartProps {
  data: ChartData[];
}

const AreaCharts: React.FC<AreaChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer height={"60%"} width={"98%"} className={""}>
      <AreaChart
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
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          padding={{ left: 14 }}
          axisLine={false}
          tick={{ fill: "#6F777A", fontSize: 14, fontWeight: 500 }}
        />
        <YAxis
          ticks={[0, 50, 100, 150, 200]}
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
        <Area
          type="step"
          dataKey="uv"
          stroke="#FF31C5"
          fillOpacity={1}
          fill="#FF31C50D"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};
export default AreaCharts;
