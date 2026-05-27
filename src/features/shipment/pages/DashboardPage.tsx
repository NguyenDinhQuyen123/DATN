"use client";

import { useMemo } from "react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import DashboardChart from "../components/dashboard/DashboardChart";
import OverviewCard from "../components/dashboard/TotalOverview";

import { useShipments } from "@/src/features/shipment/hooks/useShipment";
import { Shipment } from "../types/shipment.type";

export default function DashboardPage() {
  const { data } = useShipments();

  const overview = useMemo(() => {
    const shipments = data?.data ?? []; 
    let processing = 0;
    let shipping = 0;
    let success = 0;
    let failed = 0;

    shipments.forEach((item: Shipment) => {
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

      if (status === "FAILED_DELIVERY" || status === "RETURNED") {
        failed++;
      }
    });

    return { processing, shipping, success, failed };
  }, [data]);

  return (
    <div className="min-h-screen bg-[#f5f6fa] p-6">
      <DashboardHeader />

      <div className="mt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <DashboardStats overview={overview} />
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <DashboardChart />

          <OverviewCard />
        </div>
      </div>
    </div>
  );
}