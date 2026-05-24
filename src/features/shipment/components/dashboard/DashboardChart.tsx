"use client";

import { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

type ViewMode = "shipments" | "shippingFees";

function formatMonth(year: number, month: number) {
  return `${String(month).padStart(2, "0")}/${year}`;
}

export default function DashboardChart() {
  const [mode, setMode] = useState<ViewMode>("shipments");

  const { data, isLoading } = useMyCashFlow();

  const chartData = useMemo(() => {
    const breakdown = data?.monthlyBreakdown ?? [];

    return breakdown
      .map((item) => ({
        month: formatMonth(item.year, item.month),
        shipments: item.shipmentCount,
        shippingFees: Number(item.shippingFees || 0),
      }))
      .sort((a, b) => {
        const [m1, y1] = a.month.split("/");
        const [m2, y2] = b.month.split("/");
        return (
          new Date(`${y1}-${m1}-01`).getTime() -
          new Date(`${y2}-${m2}-01`).getTime()
        );
      });
  }, [data]);

  if (isLoading) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        Đang tải dữ liệu...
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Xu hướng Hàng - Tiền</h2>

        <div className="flex gap-3">
          <button
            onClick={() => setMode("shipments")}
            className={`rounded-lg px-4 py-2 font-semibold ${
              mode === "shipments"
                ? "bg-red-500 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Đơn hàng
          </button>

          <button
            onClick={() => setMode("shippingFees")}
            className={`rounded-lg px-4 py-2 font-semibold ${
              mode === "shippingFees"
                ? "bg-red-500 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Phí vận chuyển
          </button>
        </div>
      </div>

      {/* CHART */}
      <div className="mt-10 h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />

            {mode === "shipments" ? (
              <Line
                type="monotone"
                dataKey="shipments"
                stroke="#ef4444"
                strokeWidth={3}
                name="Số đơn hàng"
                dot={{ r: 4 }}
              />
            ) : (
              <Line
                type="monotone"
                dataKey="shippingFees"
                stroke="#22c55e"
                strokeWidth={3}
                name="Phí vận chuyển (VND)"
                dot={{ r: 4 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}