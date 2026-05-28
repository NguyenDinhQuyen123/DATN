"use client";
export const dynamic = "force-dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import TrackingHero from "../components/TrackingHero";
import TrackingEmpty from "../components/TrackingEmpty";
import TrackingNotFound from "../components/TrackingNotFound";
import TrackingStatusCard from "../components/TrackingStatusCard";
import TrackingInfoTable from "../components/TrackingInfoTable";

import { useTrackShipment } from "../../shipment/hooks/useShipment";
import ShipmentTimeline from "../../admin-shipments/components/ShipmentTimeline";

export default function TrackingHomePage() {
  const router = useRouter();

  const searchParams = useSearchParams();

  const code = searchParams.get("code") || "";

  const [trackingCode, setTrackingCode] =
    useState(code);

  const {
    data: shipment,
    isLoading,
  } = useTrackShipment(code);

  const handleSearch = () => {
    if (!trackingCode.trim()) return;

    router.push(
      `/tracking?code=${trackingCode}`
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f6f9]">
      <TrackingHero
        trackingCode={trackingCode}
        setTrackingCode={setTrackingCode}
        handleSearch={handleSearch}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        {!code && <TrackingEmpty />}

        {code && !isLoading && !shipment && (
          <TrackingNotFound />
        )}

        {shipment && (
          <div className="space-y-8">
            {/* STATUS */}
            <TrackingStatusCard shipment={shipment} />

            {/* INFO */}
            <TrackingInfoTable shipment={shipment} />

            {/* TRACKING LOG */}
            <ShipmentTimeline
              shipment={{
                ...shipment,
                storeShipmentCode:
                  shipment.storeShipmentCode ?? undefined,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}