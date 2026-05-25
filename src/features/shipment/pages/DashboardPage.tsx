"use client";

import { useMemo } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardChart from "../components/dashboard/DashboardChart";

import { shipmentData } from "../data/shipment.data";

export default function DashboardPage() {
  const overview = useMemo(() => {
    let processing = 0;
    let shipping = 0;
    let success = 0;
    let failed = 0;

    shipmentData.forEach((item) => {
      const status = item.status;

      if (status === "CREATED") {
        processing++;
      }

      if (
        status === "IN_TRANSIT" ||
        status === "OUT_FOR_DELIVERY" ||
        status === "RECEIVED"
      ) {
        shipping++;
      }

      if (status === "DELIVERED") {
        success++;
      }

      if (status === "FAILED" || status === "RETURNED") {
        failed++;
      }
    });

    return { processing, shipping, success, failed };
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f6fa] p-6">
      <DashboardHeader />

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* LEFT SIDE */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <DashboardStats />
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <DashboardChart />

          {/* TOTAL OVERVIEW */}
          <div className="grid grid-cols-1  gap-6">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="text-lg font-semibold mb-3">
                Tổng quan nhanh
              </h3>

              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  📦 Đang xử lý:{" "}
                  <span className="font-bold text-orange-500">
                    {overview.processing}
                  </span>
                </p>

                <p>
                  🚚 Đang vận chuyển:{" "}
                  <span className="font-bold text-blue-500">
                    {overview.shipping}
                  </span>
                </p>

                <p>
                  💙 Thành công:{" "}
                  <span className="font-bold text-green-600">
                    {overview.success}
                  </span>
                </p>

                <p>
                  ❌ Thất bại / hoàn:{" "}
                  <span className="font-bold text-red-500">
                    {overview.failed}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}