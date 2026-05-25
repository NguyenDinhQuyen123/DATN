"use client";

import { useEffect, useState } from "react";

import ShipmentTable from "@/src/features/shipment/components/list-shipment/shipmentTable";

import ShipmentStatusTabs from "../components/list-shipment/shipmentStatus";

import ShipmentSearch, {
  SearchType,
} from "../components/list-shipment/shipmentSearchCode";

import { useShipment } from "@/src/features/shipment/hooks/useShipment";

import type {
  ShipmentStatus,
} from "@/src/features/shipment/types/shipment.type";

import { ShipmentRealtimeUpdates } from "../components/ShipmentRealtimeUpdates";

export default function ShipmentPage() {
  const { getAllShipments } = useShipment();

  // =========================
  // STATUS
  // =========================

  const [status, setStatus] =
    useState<ShipmentStatus>("");

  // =========================
  // SEARCH
  // =========================

  const [searchType, setSearchType] =
    useState<SearchType>("TRACKING_CODE");

  const [keyword, setKeyword] =
    useState("");

  const [searchKeyword, setSearchKeyword] =
    useState("");

  const [trackingCode, setTrackingCode] =
    useState("");

  const [refreshKey, setRefreshKey] =
    useState(0);

  // =========================
  // COUNTS
  // =========================

  const [counts, setCounts] = useState({
    ALL: 0,
    CREATED: 0,
    RECEIVED: 0,
    IN_TRANSIT: 0,
    OUT_FOR_DELIVERY: 0,
    DELIVERED: 0,
    FAILED_DELIVERY: 0,
    RETURNED: 0,
  });

  // =========================
  // LOAD COUNTS
  // =========================

  const loadCounts = async () => {
    try {
      const statuses: ShipmentStatus[] = [
        "",
        "CREATED",
        "RECEIVED",
        "IN_TRANSIT",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "FAILED_DELIVERY",
        "RETURNED",
      ];

      const results = await Promise.all(
        statuses.map((s) =>
          getAllShipments({
            page: 1,
            pageSize: 1,
            status: s || undefined,
          })
        )
      );

      setCounts({
        ALL: results[0].pagination.totalCount,
        CREATED:
          results[1].pagination.totalCount,
        RECEIVED:
          results[2].pagination.totalCount,
        IN_TRANSIT:
          results[3].pagination.totalCount,
        OUT_FOR_DELIVERY:
          results[4].pagination.totalCount,
        DELIVERED:
          results[5].pagination.totalCount,
        FAILED_DELIVERY:
          results[6].pagination.totalCount,
        RETURNED:
          results[7].pagination.totalCount,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCounts();
  }, []);

  // =========================
  // SEARCH
  // =========================

  const handleSearch = () => {
    if (searchType === "TRACKING_CODE") {
      setTrackingCode(keyword);

      setSearchKeyword("");
    } else {
      setSearchKeyword(keyword);

      setTrackingCode("");
    }

    setRefreshKey((prev) => prev + 1);
  };

  // =========================
  // CLEAR
  // =========================

  const handleClear = () => {
    setKeyword("");

    setTrackingCode("");

    setSearchKeyword("");

    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="p-6">
      {/* Real-time notifications */}
      <ShipmentRealtimeUpdates
        onShipmentUpdate={() => {
          setRefreshKey((prev) => prev + 1);
          // Reload counts when shipment updates
          loadCounts();
        }}
      />

      {/* STATUS */}
      <ShipmentStatusTabs
        defaultValue={status}
        counts={counts}
        onChange={setStatus}
      />

      {/* SEARCH */}
      <ShipmentSearch
        keyword={keyword}
        searchType={searchType}
        onChangeKeyword={setKeyword}
        onChangeType={setSearchType}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* TABLE */}
      <ShipmentTable
        status={status}
        keyword={searchKeyword}
        trackingCode={trackingCode}
        refreshKey={refreshKey}
      />
    </div>
  );
}