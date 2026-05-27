"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useShipmentById } from "@/src/features/shipment/hooks/useShipment";
import TrackingDetail from "../components/list-shipment/ShipmentDetail";
import { ShipmentRealtimeUpdates } from "@/src/features/shipment/components/ShipmentRealtimeUpdates";
import { useShipmentAutoReload } from "@/src/shared/hooks/use-shipment-auto-reload";

type Props = {
  id: string;
};

export default function ShipmentDetail({ id }: Props) {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useShipmentById(id);
  const shipment = data?.data;

  // Auto-reload shipment detail when any event fires for this shipment
  useShipmentAutoReload({
    targetShipmentId: id,
    onEvent: (eventName, shipmentId) => {
      if (shipmentId === id) {
        refetch();
      }
    },
  });

  /* ================= LOADING ================= */
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <svg
            className="h-10 w-10 animate-spin text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-sm font-medium">Đang tải vận đơn...</span>
        </div>
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error || !shipment) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
          <p className="text-lg font-semibold text-red-600">
            Không tìm thấy vận đơn
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Mã vận đơn <span className="font-mono font-bold">{id}</span> không tồn tại hoặc đã bị xoá.
          </p>
          <button
            onClick={() => router.back()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            <ArrowLeft size={16} />
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  /* ================= CONTENT ================= */
  return (
    <div className="min-h-screen bg-gray-50">
      {/* TOPBAR */}
      <div className="sticky top-0 z-10 border-b bg-white px-6 py-3 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
          >
            <ArrowLeft size={16} />
            Quay lại
          </button>

          <span className="text-gray-300">/</span>

          <span className="text-sm text-gray-400">Danh sách vận đơn</span>

          <span className="text-gray-300">/</span>

          <span className="text-sm font-semibold text-gray-700">
            {shipment.trackingCode}
          </span>
        </div>
      </div>

      {/* DETAIL */}
      <div className="mx-auto max-w-7xl">
        <TrackingDetail shipment={shipment} />
      </div>
    </div>
  );
}