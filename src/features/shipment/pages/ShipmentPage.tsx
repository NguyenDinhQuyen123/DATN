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

export default function ShipmentPage() {
  const [status, setStatus] =
    useState<ShipmentStatus>("");

  const [page, setPage] = useState(1);

  const [refreshKey, setRefreshKey] =
    useState(0);

  const [filters, setFilters] =
    useState<ShipmentSearchRequest>({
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
    });

  // FILTER ĐÃ SUBMIT
  const [submittedFilters, setSubmittedFilters] =
    useState<ShipmentSearchRequest>({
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
    });

  const countParams = useMemo(
    () => ({
      page: 1,
      pageSize: 1,
    }),
    []
  );

  // ALL
  const allQuery = useShipments(countParams);

  // STATUS QUERIES
  const createdQuery = useShipments({
    ...countParams,
    status: "CREATED",
  });

  const receivedQuery = useShipments({
    ...countParams,
    status: "RECEIVED",
  });

  const inTransitQuery = useShipments({
    ...countParams,
    status: "IN_TRANSIT",
  });

  const outForDeliveryQuery = useShipments({
    ...countParams,
    status: "OUT_FOR_DELIVERY",
  });

  const deliveredQuery = useShipments({
    ...countParams,
    status: "DELIVERED",
  });

  const failedQuery = useShipments({
    ...countParams,
    status: "FAILED_DELIVERY",
  });

  const returnedQuery = useShipments({
    ...countParams,
    status: "RETURNED",
  });

  // COUNTS
  const counts = {
    ALL: allQuery.data?.pagination?.totalCount ?? 0,

    CREATED:
      createdQuery.data?.pagination?.totalCount ??
      0,

    RECEIVED:
      receivedQuery.data?.pagination?.totalCount ??
      0,

    IN_TRANSIT:
      inTransitQuery.data?.pagination?.totalCount ??
      0,

    OUT_FOR_DELIVERY:
      outForDeliveryQuery.data?.pagination
        ?.totalCount ?? 0,

    DELIVERED:
      deliveredQuery.data?.pagination?.totalCount ??
      0,

    FAILED_DELIVERY:
      failedQuery.data?.pagination?.totalCount ??
      0,

    RETURNED:
      returnedQuery.data?.pagination?.totalCount ??
      0,
  };

  // TRACKING SEARCH
  const trackingCode =
    submittedFilters.trackingCode?.trim();

  const isTrackingSearch = !!trackingCode;

  // TRACK API
  const {
    data: trackingData,
    isLoading: trackingLoading,
  } = useTrackShipment(
    isTrackingSearch ? trackingCode : undefined
  );

  const shipment = trackingData;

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
    <div className="space-y-6 p-6">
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