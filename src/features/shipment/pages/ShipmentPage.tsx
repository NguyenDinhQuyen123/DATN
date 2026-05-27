"use client";

import { useEffect, useState } from "react";

import ShipmentTable from "@/src/features/shipment/components/list-shipment/shipmentTable";
import ShipmentStatusTabs from "@/src/features/shipment/components/list-shipment/shipmentStatus";
import ShipmentSearch from "@/src/features/shipment/components/list-shipment/shipmentSearchCode";
import { ShipmentRealtimeUpdates } from "@/src/features/shipment/components/ShipmentRealtimeUpdates";
import { useShipmentAutoReload } from "@/src/shared/hooks/use-shipment-auto-reload";

import { shipmentService } from "@/src/features/shipment/services/shipment.service";

import type {
  Shipment,
  ShipmentSearchRequest,
  ShipmentStatus,
} from "@/src/features/shipment/types/shipment.type";
import ShipmentTimeline from "../../admin-shipments/components/ShipmentTimeline";

export default function ShipmentPage() {
  // =========================
  // STATE
  // =========================

 const [status, setStatus] = useState<ShipmentStatus | "ALL">("ALL");

  const [page, setPage] = useState(1);

  const [refreshKey, setRefreshKey] =
    useState(0);

  const [trackingCode, setTrackingCode] =
    useState("");

  const [shipment, setShipment] =
    useState<Shipment | null>(null);

  const [isTrackingSearch, setIsTrackingSearch] =
    useState(false);

  // =========================
  // FILTERS
  // =========================

  const emptyFilters: ShipmentSearchRequest =
    {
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

  const [filters, setFilters] =
    useState<ShipmentSearchRequest>(
      emptyFilters
    );

  const [
    submittedFilters,
    setSubmittedFilters,
  ] = useState<ShipmentSearchRequest>(
    emptyFilters
  );

  // =========================
  // COUNTS
  // =========================

  const [counts, setCounts] = useState({
  ALL: 0,
  CREATED: 0,
  COLLECTED: 0,

  TRANSPORTING: 0,
  ARRIVED: 0,

  RECEIVED: 0,
  IN_TRANSIT: 0,

  OUT_FOR_DELIVERY: 0,
  DELIVERED: 0,

  FAILED_DELIVERY: 0,

  RETURN_INITIATED: 0,
  RETURNING: 0,
  RETURN_COMPLETED: 0,

  RETURNED: 0,
  CANCELLED: 0,
  });

  // =========================
  // LOAD COUNTS
  // =========================

  const loadCounts = async () => {
    try {
      const statuses: ShipmentStatus[] = [
        "ALL",
      "CREATED",
    "COLLECTED",
      "TRANSPORTING",
      "ARRIVED",
      "RECEIVED",
      "IN_TRANSIT",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
      "FAILED_DELIVERY",
      "RETURN_INITIATED",
      "RETURNING",
      "RETURN_COMPLETED",
      "RETURNED",
      "CANCELLED"
          ];

      const results = await Promise.all(
        statuses.map((s) =>
          shipmentService.getAllShipments({
            page: 1,
            pageSize: 1,
            status: s || undefined,
          })
        )
      );

     setCounts({
  ALL: results[0].pagination.totalCount,
  CREATED: results[1].pagination.totalCount,
  COLLECTED: results[2].pagination.totalCount,

  TRANSPORTING: results[3].pagination.totalCount,
  ARRIVED: results[4].pagination.totalCount,

  RECEIVED: results[5].pagination.totalCount,
  IN_TRANSIT: results[6].pagination.totalCount,

  OUT_FOR_DELIVERY: results[7].pagination.totalCount,
  DELIVERED: results[8].pagination.totalCount,

  FAILED_DELIVERY: results[9].pagination.totalCount,

  RETURN_INITIATED: results[10].pagination.totalCount,
  RETURNING: results[11].pagination.totalCount,
  RETURN_COMPLETED: results[12].pagination.totalCount,

  RETURNED: results[13].pagination.totalCount,
  CANCELLED: results[14].pagination.totalCount,
});
    } catch (err) {
      console.error(
        "Load shipment counts failed:",
        err
      );
    }
  };

  // =========================
  // EFFECT
  // =========================

  useEffect(() => {
    loadCounts();
  }, []);

  // =========================
  // SEARCH
  // =========================

  const handleSearch = async () => {
    try {
      setPage(1);

      setSubmittedFilters(filters);

      setRefreshKey((prev) => prev + 1);

      // SEARCH TRACKING CODE
      if (filters.trackingCode) {
        setTrackingCode(filters.trackingCode);

        const response =
          await shipmentService.trackShipment(
            filters.trackingCode
          );

        setShipment(response);

        setIsTrackingSearch(true);
      } else {
        setShipment(null);

        setIsTrackingSearch(false);
      }
    } catch (error) {
      console.error(
        "Search shipment failed:",
        error
      );

      setShipment(null);

      setIsTrackingSearch(false);
    }
  };

  // =========================
  // CLEAR
  // =========================

  const handleClear = () => {
    setFilters(emptyFilters);

    setSubmittedFilters(emptyFilters);

    setTrackingCode("");

    setShipment(null);

    setIsTrackingSearch(false);

    setPage(1);

    setRefreshKey((prev) => prev + 1);
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="p-6">
      {/* AUTO RELOAD - listens to all shipment events and invalidates React Query cache */}
      <ShipmentRealtimeUpdates
        onShipmentUpdate={() => {
          setRefreshKey((prev) => prev + 1);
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
        filters={filters}
        onChangeFilters={setFilters}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* TRACKING DETAIL */}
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
                  {
                    shipment.statusDisplayName
                  }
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
          <ShipmentTimeline
            shipment={{
              ...shipment,
              storeShipmentCode:
                shipment.storeShipmentCode ??
                undefined,
            }}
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