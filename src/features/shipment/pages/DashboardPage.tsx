"use client";

import { useMemo } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardChart from "../components/dashboard/DashboardChart";

import { shipmentData } from "../data/shipment.data";
import OverviewCard from "../components/dashboard/TotalOverview";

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
          <OverviewCard />
        </div>
      </div>
    </div>
  );
}