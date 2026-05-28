"use client";

import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

interface ChartItem {
  name: string;
  shipments: number;
  shippingFees: number;
}

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: ChartItem & { fill: string };
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}

function formatMonth(year: number, month: number) {
  return `${String(month).padStart(2, "0")}/${year}`;
}

const SHIPMENT_COLORS = [
  "#ef4444", "#f97316", "#eab308", "#22c55e",
  "#14b8a6", "#3b82f6", "#8b5cf6", "#ec4899",
  "#f43f5e", "#06b6d4", "#a3e635", "#fb923c",
];

const FEE_COLORS = [
  "#fca5a5", "#fdba74", "#fde68a", "#86efac",
  "#99f6e4", "#93c5fd", "#c4b5fd", "#f9a8d4",
  "#fda4af", "#67e8f9", "#d9f99d", "#fed7aa",
];

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    return (
      <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-lg">
        <p className="mb-2 text-sm font-semibold text-gray-700">
          Tháng {item.name}
        </p>
        <p className="text-sm text-gray-600">
          🚚 Đơn hàng:{" "}
          <span className="font-bold text-red-500">
            {item.payload.shipments.toLocaleString()} đơn
          </span>
        </p>
        <p className="text-sm text-gray-600">
          💰 Phí vận chuyển:{" "}
          <span className="font-bold text-green-500">
            {item.payload.shippingFees.toLocaleString()} VND
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default function CodChart() {
  const { data, isLoading } = useMyCashFlow();

  const chartData = useMemo<ChartItem[]>(() => {
    const breakdown = data?.monthlyBreakdown ?? [];

    return breakdown
      .map((item) => ({
        name: formatMonth(item.year, item.month),
        shipments: item.shipmentCount,
        shippingFees: Number(item.shippingFees || 0),
      }))
      .filter((item) => item.shipments > 0 || item.shippingFees > 0)
      .sort((a, b) => {
        const [m1, y1] = a.name.split("/");
        const [m2, y2] = b.name.split("/");
        return (
          new Date(`${y1}-${m1}-01`).getTime() -
          new Date(`${y2}-${m2}-01`).getTime()
        );
      });
  }, [data]);

  const totals = useMemo(
    () => ({
      shipments: chartData.reduce((sum, item) => sum + item.shipments, 0),
      shippingFees: chartData.reduce((sum, item) => sum + item.shippingFees, 0),
    }),
    [chartData]
  );

  if (isLoading) {
    return (
      <div className="flex h-[540px] items-center justify-center rounded-2xl bg-white shadow-sm">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-red-200 border-t-red-500" />
          <p className="text-sm text-gray-400">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div className="flex h-[540px] items-center justify-center rounded-2xl bg-white shadow-sm">
        <p className="text-gray-400">Không có dữ liệu để hiển thị</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Xu hướng Hàng - Tiền
          </h2>
          <p className="mt-0.5 text-sm text-gray-400">Phân bổ theo tháng</p>
        </div>

        {/* TOTAL BADGES */}
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-500">
            🚚 {totals.shipments.toLocaleString()} đơn
          </span>
          <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-600">
            💰 {totals.shippingFees.toLocaleString()} VND
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-400">
            {chartData.length} tháng
          </span>
        </div>
      </div>

      {/* TWO PIE CHARTS SIDE BY SIDE */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Shipments Pie */}
        <div>
          <p className="mb-2 text-center text-sm font-semibold text-gray-500">
            Số đơn hàng
          </p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius="35%"
                  outerRadius="65%"
                  paddingAngle={2}
                  dataKey="shipments"
                  nameKey="name"
                  label={({ name, percent }) =>
                    (percent ?? 0) > 0.05
                      ? `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
                      : ""
                  }
                  labelLine
                >
                  {chartData.map((_, index) => (
                    <Cell
                      key={`ship-${index}`}
                      fill={SHIPMENT_COLORS[index % SHIPMENT_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-gray-600">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shipping Fees Pie */}
        <div>
          <p className="mb-2 text-center text-sm font-semibold text-gray-500">
            Phí vận chuyển (VND)
          </p>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius="35%"
                  outerRadius="65%"
                  paddingAngle={2}
                  dataKey="shippingFees"
                  nameKey="name"
                  label={({ name, percent }) =>
                    (percent ?? 0) > 0.05
                      ? `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
                      : ""
                  }
                  labelLine
                >
                  {chartData.map((_, index) => (
                    <Cell
                      key={`fee-${index}`}
                      fill={FEE_COLORS[index % FEE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => (
                    <span className="text-xs text-gray-600">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}