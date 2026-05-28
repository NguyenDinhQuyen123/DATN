"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Package, Printer, Truck, RefreshCw, UserX,
  XCircle, Zap, AlertTriangle,
} from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { ShipmentStatus } from "../types/shipment.type";
import {
  STATUS_CONFIG,
  ASSIGNABLE_STATUSES,
  DISPATCHABLE_STATUSES,
  SHOW_CANCEL_STATUSES,
  TERMINAL_STATUSES,
  RETRYABLE_STATUSES,
} from "../constants/shipment.constant";
import {
  confirmUnassign,
  confirmReassign,
  confirmDispatch,
  promptCancel,
  shipmentCallbacks,
} from "../utils/shipment-confirm-dialog";

import ShipmentTimeline from "../components/ShipmentTimeline";
import ShipmentInfoSection from "../components/ShipmentInfoSection";
import ShipmentDriverCard from "../components/ShipmentDriverCard";
import DeliveryAttemptsList from "../components/DeliveryAttemptsList";
import ShipmentRouteSection from "../components/ShipmentRouteSection";
import AssignDriverModal from "../components/AssignDriverModal";
import { ShipmentRealtimeUpdates } from "@/src/features/shipment/components/ShipmentRealtimeUpdates";

interface Props {
  shipmentId: string;
}

export default function AdminShipmentDetailPage({ shipmentId }: Props) {
  const router = useRouter();
  const {
    useGetById,
    useGetDrivers,
    useUpdateStatus,
    useAssign,
    useUnassign,
    useReassign,
    useDispatch,
    useCancel,
    useGenerateLabel,
  } = useShipment();

  const { data, isLoading, error, refetch } = useGetById(shipmentId);
  const { data: driversData, isLoading: isLoadingDrivers } = useGetDrivers({ isActive: true });

  const { mutate: assign,    isPending: isAssigning }    = useAssign();
  const { mutate: unassign,  isPending: isUnassigning }  = useUnassign();
  const { mutate: reassign,  isPending: isReassigning }  = useReassign();
  const { mutate: dispatch,  isPending: isDispatching }  = useDispatch();
  const { mutate: cancel,    isPending: isCancelling }    = useCancel();
  const { mutate: generateLabel, isPending: isGeneratingLabel } = useGenerateLabel();
// Thêm ngay sau các import
const STATUSES_BEFORE_ARRIVED: ShipmentStatus[] = ["CREATED", "COLLECTED", "TRANSPORTING"];
  const shipment = data?.data;

  const isTerminal = shipment ? TERMINAL_STATUSES.includes(shipment.status as ShipmentStatus) : false;
  const canAssign  = !isTerminal && shipment && ASSIGNABLE_STATUSES.includes(shipment.status as ShipmentStatus) && !shipment.assignedTo;
  const canDispatch = !isTerminal && shipment && DISPATCHABLE_STATUSES.includes(shipment.status as ShipmentStatus) && !shipment.assignedTo;
  const canReassign = !isTerminal && shipment && !!shipment.assignedTo;
  const canUnassign = !isTerminal && shipment && !!shipment.assignedTo && ASSIGNABLE_STATUSES.includes(shipment.status as ShipmentStatus);
  const canCancel  = !isTerminal && shipment && SHOW_CANCEL_STATUSES.includes(shipment.status as ShipmentStatus);
  const canRetry   = !isTerminal && shipment && RETRYABLE_STATUSES.includes(shipment.status as ShipmentStatus);
  const canPrint   = !!shipment?.shipmentLabelUrl;

  // Assign / reassign modal
  const [assignModalOpen, setAssignModalOpen]       = useState(false);
  const [assignMode, setAssignMode]                 = useState<"assign" | "reassign">("assign");

  const handleAssign = () => { setAssignMode("assign"); setAssignModalOpen(true); };
  const handleReassign = () => { setAssignMode("reassign"); setAssignModalOpen(true); };

  const handleAssignConfirm = async (driverId: string) => {
    if (!shipment) return;
    const driver = driversData?.data?.find((d: unknown) => (d as { id: string }).id === driverId);
    const driverName = driver ? (driver as { fullName: string }).fullName : driverId;
    const ok = await confirmAssign(driverName, shipment.trackingCode);
    if (!ok) return;
    assign(
      { id: shipment.id, data: { deliveryStaffId: driverId } },
      { onSuccess: () => { setAssignModalOpen(false); refetch(); shipmentCallbacks.assignSuccess(); },
        onError:   () => shipmentCallbacks.assignError(),
      }
    );
  };

  const handleReassignConfirm = async (newDriverId: string) => {
    if (!shipment) return;
    const driver = driversData?.data?.find((d: unknown) => (d as { id: string }).id === newDriverId);
    const newDriverName = driver ? (driver as { fullName: string }).fullName : newDriverId;
    const oldDriverName = shipment.assignedDriverName ?? "tài xế cũ";
    const ok = await confirmReassign(oldDriverName, newDriverName, shipment.trackingCode);
    if (!ok) return;
    reassign(
      { id: shipment.id, data: { newDriverId, reason: `Chuyển từ ${oldDriverName} sang ${newDriverName}` } },
      { onSuccess: () => { setAssignModalOpen(false); refetch(); shipmentCallbacks.reassignSuccess(); },
        onError:   () => shipmentCallbacks.reassignError(),
      }
    );
  };

  const handleUnassign = async () => {
    if (!shipment) return;
    const ok = await confirmUnassign(shipment.trackingCode);
    if (!ok) return;
    unassign(shipment.id, {
      onSuccess: () => { refetch(); shipmentCallbacks.unassignSuccess(); },
      onError:   () => shipmentCallbacks.unassignError(),
    });
  };

  const handleDispatch = async () => {
    if (!shipment) return;
    const ok = await confirmDispatch(shipment.trackingCode);
    if (!ok) return;
    dispatch(
      { id: shipment.id },
      { onSuccess: () => { refetch(); shipmentCallbacks.dispatchSuccess(); },
        onError:   () => shipmentCallbacks.dispatchError(),
      }
    );
  };

  const handleCancel = async () => {
    if (!shipment) return;
    const { confirmed, reason } = await promptCancel(shipment.trackingCode);
    if (!confirmed) return;
    cancel(
      { id: shipment.id, data: reason ? { reason } : undefined },
      { onSuccess: () => { refetch(); shipmentCallbacks.cancelSuccess(); },
        onError:   () => shipmentCallbacks.cancelError(),
      }
    );
  };

  const handleGenerateLabel = () => {
    if (!shipment) return;
    generateLabel(shipment.id);
  };

  const isAnyPending = isAssigning || isDispatching || isUnassigning || isReassigning || isCancelling || isGeneratingLabel;

  const statusConfig = shipment ? STATUS_CONFIG[shipment.status as ShipmentStatus] : null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Real-time updates - only refetch if event is for this shipment */}
      <ShipmentRealtimeUpdates
        onShipmentUpdate={(updatedShipmentId) => {
          if (updatedShipmentId === shipmentId) {
            refetch();
          }
        }}
        showToasts={false}
      />

      {/* ── Top bar ── */}
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Back + Title */}
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={() => router.push("/admin/shipments")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {isLoading ? (
              <div className="min-w-0">
                <div className="h-5 w-48 animate-pulse rounded-lg bg-slate-200" />
                <div className="mt-1 h-3.5 w-32 animate-pulse rounded-lg bg-slate-100" />
              </div>
            ) : shipment ? (
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h1 className="truncate font-mono text-lg font-bold text-slate-800">
                    {shipment.trackingCode}
                  </h1>
                  {statusConfig && (
                    <span className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.dot}`} />
                      {statusConfig.label}
                    </span>
                  )}
                  {shipment.isOverdue && (
                    <span className="shrink-0 inline-flex items-center gap-1 rounded bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                      <AlertTriangle className="h-3 w-3" />
                      Quá hạn
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Tạo {new Date(shipment.createdAt).toLocaleString("vi-VN")}
                  {shipment.deliveredAt && ` · Giao ${new Date(shipment.deliveredAt).toLocaleString("vi-VN")}`}
                </p>
              </div>
            ) : null}
          </div>

          {/* Right: Action buttons */}
          {!isLoading && shipment && (
            <div className="flex shrink-0 items-center gap-2">
              {/* Generate Label */}
              <button
                onClick={handleGenerateLabel}
                disabled={isGeneratingLabel}
                title="Tạo nhãn vận đơn"
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                {isGeneratingLabel
                  ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-blue-500" />
                  : <Printer className="h-4 w-4" />}
                Nhãn vận đơn
              </button>

              {/* Assign */}
              {canAssign && (
                <button
                  onClick={handleAssign}
                  disabled={isAnyPending}
                  className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-50"
                >
                  <Truck className="h-4 w-4" />
                  Phân công
                </button>
              )}

              {/* Auto-dispatch */}
              {canDispatch && (
                <button
                  onClick={handleDispatch}
                  disabled={isAnyPending}
                  className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 transition hover:bg-amber-100 disabled:opacity-50"
                >
                  {isDispatching ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-amber-300 border-t-amber-600" /> : <Zap className="h-4 w-4" />}
                  Tự động điều phối
                </button>
              )}

              {/* Reassign */}
              {canReassign && (
                <button
                  onClick={handleReassign}
                  disabled={isAnyPending}
                  className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-100 disabled:opacity-50"
                >
                  <RefreshCw className="h-4 w-4" />
                  Chuyển tài xế
                </button>
              )}

              {/* Unassign */}
              {canUnassign && (
                <button
                  onClick={handleUnassign}
                  disabled={isAnyPending}
                  className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700 transition hover:bg-orange-100 disabled:opacity-50"
                >
                  <UserX className="h-4 w-4" />
                  Huỷ phân công
                </button>
              )}

              {/* Cancel */}
              {canCancel && (
                <button
                  onClick={handleCancel}
                  disabled={isAnyPending}
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                >
                  <XCircle className="h-4 w-4" />
                  Huỷ vận đơn
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-6">
        {isLoading ? (
          <DetailPageSkeleton />
        ) : error || !shipment ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-24">
            <Package className="mb-4 h-14 w-14 text-slate-300" />
            <p className="text-lg font-semibold text-slate-600">Không tìm thấy vận đơn</p>
            <p className="mt-1 text-sm text-slate-400">ID: {shipmentId}</p>
            <button
              onClick={() => router.push("/admin/shipments")}
              className="mt-4 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Quay lại danh sách
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Left column: main content */}
            <div className="space-y-6 xl:col-span-2">
              {/* Progress stepper */}
              <ShipmentTimeline shipment={shipment} />
               {/* Route */}
              {shipment.routes && shipment.routes.length > 0 && 
                !(shipment.dropoffMethod === "POST_OFFICE_DROPOFF" && 
                  STATUSES_BEFORE_ARRIVED.includes(shipment.status as ShipmentStatus)) && (
                <ShipmentRouteSection
                  routes={shipment.routes}
                  dropoffMethod={shipment.dropoffMethod}
                  currentShipmentStatus={shipment.status as ShipmentStatus}
                />
              )}
              {/* Shipment info */}
              <ShipmentInfoSection shipment={shipment} />

              {/* Delivery attempts */}
              {shipment.deliveryAttempts && shipment.deliveryAttempts.length > 0 && (
                <DeliveryAttemptsList attempts={shipment.deliveryAttempts} />
              )}

             
            
            </div>

            {/* Right column: sidebar cards */}
            <div className="space-y-6 xl:col-span-1">
              {/* Driver card */}
              <ShipmentDriverCard shipment={shipment} />

              {/* Financial summary */}
              <FinancialSummaryCard shipment={shipment} />

              {/* Tracking logs */}
              <TrackingLogsCard logs={shipment.trackingLogs ?? []} />
            </div>
          </div>
        )}
      </div>

      {/* Assign / Reassign modal */}
      {shipment && (
        <AssignDriverModal
          open={assignModalOpen}
          onClose={() => setAssignModalOpen(false)}
          mode={assignMode}
          trackingCode={shipment.trackingCode}
          currentDriverName={shipment.assignedDriverName}
          drivers={driversData?.data ?? []}
          isLoadingDrivers={isLoadingDrivers}
          onConfirm={assignMode === "reassign" ? handleReassignConfirm : handleAssignConfirm}
          isPending={isAssigning || isReassigning}
        />
      )}
    </div>
  );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

function DetailPageSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex-1 h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="h-5 w-40 animate-pulse rounded-lg bg-slate-100" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-12 w-12 animate-pulse rounded-xl bg-slate-100" />
                <div className="flex-1 space-y-2 pt-1">
                  <div className="h-4 w-48 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-3 w-32 animate-pulse rounded-lg bg-slate-50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="h-5 w-32 animate-pulse rounded-lg bg-slate-100" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-4 animate-pulse rounded-lg bg-slate-100" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Financial Summary ──────────────────────────────────────────────────────

function FinancialSummaryCard({ shipment }: { shipment: import("../types/shipment.type").Shipment }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="text-sm font-semibold text-slate-700">Thông tin thanh toán</h3>
      </div>
      <div className="divide-y divide-slate-50 px-5 py-4">
        {[
          { label: "Phí vận chuyển", value: `${shipment.shippingFee.toLocaleString("vi-VN")} ₫`, bold: true, color: "text-slate-800" },
          ...(shipment.codAmount ? [{ label: "Tiền COD", value: `${shipment.codAmount.toLocaleString("vi-VN")} ₫`, bold: false, color: "text-amber-600" as const }] : []),
          ...(shipment.declaredValue ? [{ label: "Giá trị khai", value: `${shipment.declaredValue.toLocaleString("vi-VN")} ₫`, bold: false, color: "text-slate-500" as const }] : []),
          ...(shipment.totalOrderValue ? [{ label: "Tổng giá trị đơn", value: `${shipment.totalOrderValue.toLocaleString("vi-VN")} ₫`, bold: false, color: "text-slate-500" as const }] : []),
          { label: "Người trả phí", value: shipment.isPaymentSender && shipment.isPaymentReceiver ? "Người gửi & nhận" : shipment.isPaymentSender ? "Người gửi" : shipment.isPaymentReceiver ? "Người nhận" : "—", bold: false, color: "text-slate-500" as const },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between py-2.5">
            <span className="text-sm text-slate-500">{item.label}</span>
            <span className={`text-sm font-medium ${item.bold ? "font-bold" : ""} ${item.color}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Tracking Logs ──────────────────────────────────────────────────────────

function TrackingLogsCard({ logs }: { logs: import("../types/shipment.type").TrackingLog[] }) {
  const sortedLogs = [...logs].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-5 py-4">
        <h3 className="text-sm font-semibold text-slate-700">Nhật ký theo dõi</h3>
        <p className="mt-0.5 text-xs text-slate-400">{logs.length} sự kiện</p>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {sortedLogs.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-slate-400">
            <Package className="h-8 w-8 opacity-30" />
            <p className="text-sm">Chưa có nhật ký</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {sortedLogs.map((log) => (
              <div key={log.id} className="px-5 py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-700">{STATUS_CONFIG[log.toStatus as ShipmentStatus]?.label ?? log.toStatus}</p>
                    {log.note && <p className="mt-0.5 text-xs text-slate-400">{log.note}</p>}
                    {log.location && <p className="mt-0.5 text-xs text-slate-400">{log.location}</p>}
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">
                    {new Date(log.createdAt).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Re-export confirmAssign from confirm-dialog for use in this file
async function confirmAssign(driverName: string, trackingCode: string) {
  const { confirmAssign: fn } = await import("../utils/shipment-confirm-dialog");
  return fn(driverName, trackingCode);
}
