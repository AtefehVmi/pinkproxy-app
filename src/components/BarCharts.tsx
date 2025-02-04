"use client";

import React from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface ChartData {
  name: string;
  uv: number;
}

interface AreaChartProps {
  data: ChartData[];
}

const BarCharts: React.FC<AreaChartProps> = ({ data }) => {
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
        <Bar
          dataKey="uv"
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
