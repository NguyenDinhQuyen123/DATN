"use client";

import { useMemo, useState } from "react";

import ShipmentTable from "@/src/features/shipment/components/list-shipment/shipmentTable";
import ShipmentStatusTabs from "../components/list-shipment/shipmentStatus";
import ShipmentSearch from "../components/list-shipment/shipmentSearchCode";
import TrackingLog from "../components/list-shipment/trackingLogShipment";

import {
  useShipments,
  useTrackShipment,
} from "@/src/features/shipment/hooks/useShipment";

import type {
  ShipmentStatus,
  ShipmentSearchRequest,
} from "@/src/features/shipment/types/shipment.type";

import { ShipmentRealtimeUpdates } from "../components/ShipmentRealtimeUpdates";

export default function ShipmentPage() {
  const [status, setStatus] =
    useState<ShipmentStatus>("");

  const [page, setPage] = useState(1);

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
  const handleSearch = () => {
    setPage(1);

    setSubmittedFilters(filters);

    setRefreshKey((p) => p + 1);
  };

  // CLEAR
  const handleClear = () => {
    const emptyFilters = {
      trackingCode: "",
      storeShipmentCode: "",
      senderName: "",
      receiverName: "",
      senderPhone: "",
      receiverPhone: "",
      createdByUserId: "",
      assignedTo: "",
      CreatedFrom: "",
      CreatedTo: "",
    };

    setFilters(emptyFilters);

    setSubmittedFilters(emptyFilters);

    setPage(1);

    setRefreshKey((p) => p + 1);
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

      <ShipmentSearch
        filters={filters}
        onChangeFilters={setFilters}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* SEARCH TRACKING CODE */}
      {isTrackingSearch && shipment ? (
        <div className="space-y-6">
          {/* SHIPMENT INFO */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Chi tiết vận đơn
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Theo dõi trạng thái đơn hàng
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 px-4 py-2">
                <span className="text-sm font-semibold text-blue-600">
                  {shipment.trackingCode}
                </span>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <p className="text-xs text-gray-500">
                  Người gửi
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {shipment.senderName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Người nhận
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {shipment.receiverName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Trạng thái
                </p>

                <p className="mt-1 font-semibold text-blue-600">
                  {shipment.statusDisplayName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Sản phẩm
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {shipment.productName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Phí vận chuyển
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {shipment.shippingFee?.toLocaleString(
                    "vi-VN"
                  )}{" "}
                  ₫
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Dịch vụ
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {shipment.serviceType}
                </p>
              </div>
            </div>
          </div>

          {/* TRACKING LOG */}
          <TrackingLog
            trackingCode={trackingCode}
          />
        </div>
      ) : (
        <>
          {/* TABLE */}
          <ShipmentTable
            page={page}
            onPageChange={setPage}
            status={status}
            filters={submittedFilters}
            refreshKey={refreshKey}
          />
        </>
      )}
    </div>
  );
}