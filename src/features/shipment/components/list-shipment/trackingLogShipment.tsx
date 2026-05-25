"use client";

import React, { useMemo } from "react";
import {
  PackageCheck,
  Truck,
  MapPinned,
  CircleCheckBig,
  Clock3,
  XCircle,
  RotateCcw,
} from "lucide-react";

import { useTrackShipment } from "@/src/features/shipment/hooks/useShipment";
import { useLocationReverse } from "@/src/features/location/hooks/useLocation";

type Props = {
  trackingCode: string;
};

const statusConfig: Record<
  string,
  {
    title: string;
    icon: any;
    color: string;
    bg: string;
  }
> = {
  CREATED: {
    title: "Đã tạo đơn",
    icon: PackageCheck,
    color: "text-red-600",
    bg: "bg-red-100",
  },

  PICKED_UP: {
    title: "Đã lấy hàng",
    icon: Truck,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },

  IN_TRANSIT: {
    title: "Đang trung chuyển",
    icon: MapPinned,
    color: "text-yellow-600",
    bg: "bg-yellow-100",
  },

  DELIVERED: {
    title: "Giao thành công",
    icon: CircleCheckBig,
    color: "text-green-600",
    bg: "bg-green-100",
  },

  RETURNED: {
    title: "Đã hoàn hàng",
    icon: RotateCcw,
    color: "text-orange-600",
    bg: "bg-orange-100",
  },

  CANCELLED: {
    title: "Đã hủy",
    icon: XCircle,
    color: "text-red-600",
    bg: "bg-red-100",
  },
};

const STANDARD_FLOW = [
  {
    key: "CREATED",
    label: "Tạo đơn",
    icon: PackageCheck,
  },

  {
    key: "PICKED_UP",
    label: "Lấy hàng",
    icon: Truck,
  },

  {
    key: "IN_TRANSIT",
    label: "Đang giao",
    icon: MapPinned,
  },

  {
    key: "DELIVERED",
    label: "Thành công",
    icon: CircleCheckBig,
  },
];

// =========================
// FORMAT DATE
// =========================
function formatDate(date?: string | null) {
  if (!date) return "--:--";

  return new Date(date).toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

// =========================
// MAIN COMPONENT
// =========================
export default function TrackingLog({
  trackingCode,
}: Props) {
  const { data: shipment, isLoading } =
    useTrackShipment(trackingCode);

  // =========================
  // LẤY LAT LNG TỪ SHIPMENT
  // =========================
  const senderLat = shipment?.senderLatitude;
  const senderLng = shipment?.senderLongitude;

  // =========================
  // TRACKING LOGS
  // =========================
  const trackingLogs = useMemo(() => {
    if (!shipment?.trackingLogs) return [];

    return [...shipment.trackingLogs]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .map((log, index) => {
        const config =
          statusConfig[log.toStatus] ||
          statusConfig.CREATED;

        const isLatest = index === 0;

        return {
          ...log,
          title: config.title,
          icon: config.icon,
          color: config.color,
          bg: config.bg,
          isLatest,
        };
      });
  }, [shipment]);

  const currentStatus =
    trackingLogs.length > 0
      ? trackingLogs[0].toStatus
      : "CREATED";

  const isCancelled =
    currentStatus === "CANCELLED";

  const isReturned =
    currentStatus === "RETURNED";

  const activeStepIndex =
    STANDARD_FLOW.findIndex(
      (step) => step.key === currentStatus
    );

  const effectiveActiveIndex =
    activeStepIndex === -1 &&
    (isCancelled || isReturned)
      ? 4
      : activeStepIndex;

  // =========================
  // LOADING
  // =========================
  if (isLoading) {
    return (
      <div className="flex items-center gap-3 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
        <Clock3 className="animate-spin text-red-500" />

        <p className="text-sm text-gray-500">
          Đang tải lộ trình đơn hàng...
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Chi tiết vận chuyển
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Mã đơn:
            <span className="ml-1 font-semibold text-gray-900">
              {shipment?.trackingCode}
            </span>
          </p>
        </div>

        <div
          className={`rounded-2xl px-4 py-2 text-sm font-semibold shadow-sm ${
            isCancelled
              ? "bg-red-50 text-red-600"
              : isReturned
              ? "bg-orange-50 text-orange-600"
              : "bg-red-50 text-red-600"
          }`}
        >
          Trạng thái:
          {" "}
          {shipment?.statusDisplayName ||
            statusConfig[currentStatus]
              ?.title}
        </div>
      </div>

      {/* STEP FLOW */}
      <div className="mb-10 mt-6 px-2 md:px-8">
        <div className="flex w-full items-center">
          {STANDARD_FLOW.map((step, idx) => {
            const Icon = step.icon;

            const isCompleted =
              idx <= effectiveActiveIndex;

            return (
              <React.Fragment key={step.key}>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-4 transition-colors duration-300 ${
                      isCompleted
                        ? "border-red-100 bg-red-500 text-white"
                        : "border-gray-50 bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  <span
                    className={`absolute -bottom-6 w-max text-[11px] font-medium md:text-xs ${
                      isCompleted
                        ? "text-gray-900"
                        : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {idx <
                  STANDARD_FLOW.length - 1 && (
                  <div className="relative mx-2 h-[3px] flex-1 rounded-full bg-gray-100">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-red-400 transition-all duration-500"
                      style={{
                        width:
                          idx <
                          effectiveActiveIndex
                            ? "100%"
                            : "0%",
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* HISTORY */}
      <div className="relative mt-12 pl-2">
        <h3 className="mb-6 text-lg font-bold text-gray-800">
          Lịch sử cập nhật
        </h3>

        {trackingLogs.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-200 p-8 text-center">
            <p className="text-sm text-gray-500">
              Chưa có dữ liệu theo dõi đơn hàng
            </p>
          </div>
        )}

        {trackingLogs.map((item, index) => (
          <TrackingLogItem
            key={item.id}
            item={item}
            index={index}
            totalLength={trackingLogs.length}
            senderLatitude={senderLat}
            senderLongitude={senderLng}
          />
        ))}
      </div>
    </div>
  );
}


function TrackingLogItem({
  item,
  index,
  totalLength,
  senderLatitude,
  senderLongitude,
}: {
  item: any;
  index: number;
  totalLength: number;
  senderLatitude?: number | null;
  senderLongitude?: number | null;
}) {
  const Icon = item.icon;


  const resolvedLat = senderLatitude;
  const resolvedLng = senderLongitude;


const {
  data: reverseLocationData,
  isLoading: isLocationLoading,
} = useLocationReverse(
  resolvedLat !== undefined &&
    resolvedLat !== null &&
    resolvedLng !== undefined &&
    resolvedLng !== null
    ? {
        lat: resolvedLat,
        lng: resolvedLng,
      }
    : undefined
);



  return (
    <div className="relative flex gap-5 pb-8 last:pb-0">
      {/* LINE */}
      {index !== totalLength - 1 && (
        <div className="absolute left-[21px] top-12 h-full w-[2px] bg-gray-100" />
      )}

      {/* ICON */}
      <div className="relative z-10 mt-1">
        {item.isLatest && (
          <span className="absolute -inset-1 animate-ping rounded-full bg-red-400 opacity-20"></span>
        )}

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 ${
            item.isLatest
              ? `border-white shadow-md ${item.bg} ${item.color}`
              : "border-gray-50 bg-gray-100 text-gray-400"
          }`}
        >
          <Icon size={20} />
        </div>
      </div>

      {/* CONTENT */}
     <div
  className={`flex-1 rounded-2xl border p-4 transition-all duration-200 ${
    item.isLatest
      ? "border-red-100 bg-red-50/50"
      : "border-transparent bg-gray-50"
  }`}
>
  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
    
    <div className="flex-1">
      {/* STATUS */}
      <h4
        className={`text-base font-bold ${
          item.isLatest
            ? "text-gray-900"
            : "text-gray-700"
        }`}
      >
        {item.title}
      </h4>

      {/* ADDRESS */}
      {isLocationLoading ? (
        <p className="mt-2 text-sm italic text-gray-400 animate-pulse">
          Đang xác định địa chỉ...
        </p>
      ) : (
        <div className="mt-2 flex items-start gap-2">
          <MapPinned
            size={16}
            className="mt-0.5 flex-shrink-0 text-red-500"
          />

          <div>
            <p className="text-sm font-medium text-gray-800">
              {reverseLocationData?.data?.result?.formatted ||
                "Không xác định được địa chỉ"}
            </p>

          </div>
        </div>
      )}
    </div>

    {/* DATE */}
    <div className="whitespace-nowrap text-xs font-medium text-gray-500">
      {formatDate(item.createdAt)}
    </div>
  </div>
</div>
    </div>
  );
}