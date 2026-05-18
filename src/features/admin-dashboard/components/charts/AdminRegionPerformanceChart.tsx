"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface Props {
  data: {
    region: string;
    total: number;
  }[];
}

const RegionPerformanceChart = ({
  data,
}: Props) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          Region Performance
        </h2>

        <p className="text-sm text-gray-400 mt-1">
          Orders by region
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="region" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="total"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RegionPerformanceChart;