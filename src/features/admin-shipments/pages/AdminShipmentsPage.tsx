"use client";

import { useState } from "react";
import {
  Package, Plus, Truck, CheckCircle, XCircle, Clock,
} from "lucide-react";
import { useShipment } from "../hooks/useShipment";
import { Shipment, ShipmentStatus } from "../types/shipment.type";
import {
  STATUS_CONFIG,
  SHIPMENT_STATUSES,
  IN_PROGRESS_STATUSES,
  DELIVERING_STATUSES,
  FAILED_STATUSES,
} from "../constants/shipment.constant";

import AdminShipmentSearch from "../components/AdminShipmentSearch";
import AdminShipmentTable from "../components/AdminShipmentTable";
import AdminShipmentPagination from "../components/AdminShipmentPagination";
import AssignDriverModal from "../components/AssignDriverModal";

import {
  confirmAssign,
  confirmUnassign,
  confirmReassign,
  confirmDispatch,
  promptCancel,
  shipmentCallbacks,
} from "../utils/shipment-confirm-dialog";

import { useShipmentListRealtime } from "../hooks/use-shipment-list-realtime";
import { ShipmentRealtimeUpdates } from "@/src/features/shipment/components/ShipmentRealtimeUpdates";
import AdminShipmentFormModal from "../components/AdminShipmentForm/AdminShipmentFormModal";

export default function ShipmentPage() {
  const {
    useGetAll,
    useGetDrivers,
    useAssign,
    useUnassign,
    useReassign,
    useDispatch,
    useCancel,
  } = useShipment();

  // ── Filter state ────────────────────────────────────────────────────────
  const [page, setPage]         = useState(1);
  const [search, setSearch]     = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "">("");
  const pageSize = 10;

  // ── Data queries ─────────────────────────────────────────────────────────
  const { data, isLoading, refetch } = useGetAll({
    page,
    pageSize,
    trackingCode: search || undefined,
    status: statusFilter || undefined,
  });

  const { data: driversData, isLoading: isLoadingDrivers } = useGetDrivers({ isActive: true });

  // ── Real-time updates ────────────────────────────────────────────────────
  useShipmentListRealtime(['shipments', { page, pageSize, trackingCode: search, status: statusFilter }]);

  // ── Mutations ────────────────────────────────────────────────────────────
  const { mutate: assign,    isPending: isAssigning }    = useAssign();
  const { mutate: unassign,  isPending: isUnassigning }  = useUnassign();
  const { mutate: reassign,  isPending: isReassigning }  = useReassign();
  const { mutate: dispatch,  isPending: isDispatching }  = useDispatch();
  const { mutate: cancel,    isPending: isCancelling }    = useCancel();

  // ── Modal state ─────────────────────────────────────────────────────────
  const [formOpen, setFormOpen]       = useState(false);
  const [editId, setEditId]           = useState<string | null>(null);

  // Assign / reassign modal
  const [assignModalOpen, setAssignModalOpen]       = useState(false);
  const [assignMode, setAssignMode]                 = useState<"assign" | "reassign">("assign");
  const [assignShipment, setAssignShipmentTarget]   = useState<Shipment>();

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleEdit = (id: string) => {
    setEditId(id);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditId(null);
  };

  // ── Assign ──────────────────────────────────────────────────────────────
  const openAssignModal = (s: Shipment, mode: "assign" | "reassign" = "assign") => {
    setAssignShipmentTarget(s);
    setAssignMode(mode);
    setAssignModalOpen(true);
  };

  const handleAssignConfirm = async (driverId: string) => {
    if (!assignShipment) return;
    const driver = driversData?.data?.find((d: unknown) => (d as { id: string }).id === driverId);
    const driverName = driver ? (driver as { fullName: string }).fullName : driverId;
    const ok = await confirmAssign(driverName, assignShipment.trackingCode);
    if (!ok) return;
    assign(
      { id: assignShipment.id, data: { deliveryStaffId: driverId } },
      { onSuccess: () => { setAssignModalOpen(false); shipmentCallbacks.assignSuccess(); },
        onError:   () => shipmentCallbacks.assignError(),
      }
    );
  };

  // ── Unassign ────────────────────────────────────────────────────────────
  const handleUnassign = async (s: Shipment) => {
    const ok = await confirmUnassign(s.trackingCode);
    if (!ok) return;
    unassign(s.id, {
      onSuccess: () => shipmentCallbacks.unassignSuccess(),
      onError:   () => shipmentCallbacks.unassignError(),
    });
  };

  // ── Reassign ────────────────────────────────────────────────────────────
  const handleReassign = async (s: Shipment) => {
    openAssignModal(s, "reassign");
  };

  const handleReassignConfirm = async (newDriverId: string) => {
    if (!assignShipment) return;
    const driver = driversData?.data?.find((d: unknown) => (d as { id: string }).id === newDriverId);
    const newDriverName = driver ? (driver as { fullName: string }).fullName : newDriverId;
    const oldDriverName = assignShipment.assignedDriverName ?? "tài xế cũ";
    const ok = await confirmReassign(oldDriverName, newDriverName, assignShipment.trackingCode);
    if (!ok) return;
    reassign(
      { id: assignShipment.id, data: { newDriverId, reason: `Chuyển từ ${oldDriverName} sang ${newDriverName}` } },
      { onSuccess: () => { setAssignModalOpen(false); shipmentCallbacks.reassignSuccess(); },
        onError:   () => shipmentCallbacks.reassignError(),
      }
    );
  };

  // ── Dispatch ───────────────────────────────────────────────────────────
  const handleDispatch = async (s: Shipment) => {
    const ok = await confirmDispatch(s.trackingCode);
    if (!ok) return;
    dispatch(
      { id: s.id },
      { onSuccess: () => shipmentCallbacks.dispatchSuccess(),
        onError:   () => shipmentCallbacks.dispatchError(),
      }
    );
  };

  // ── Cancel ──────────────────────────────────────────────────────────────
  const handleCancel = async (s: Shipment) => {
    const { confirmed, reason } = await promptCancel(s.trackingCode);
    if (!confirmed) return;
    cancel(
      { id: s.id, data: reason ? { reason } : undefined },
      { onSuccess: () => shipmentCallbacks.cancelSuccess(),
        onError:   () => shipmentCallbacks.cancelError(),
      }
    );
  };

  // ── Stats ───────────────────────────────────────────────────────────────
  const items  = data?.data ?? [];
  const pagination = data?.pagination;
  const total = pagination?.totalCount ?? 0;

  const stats = {
    inProgress: items.filter((s) => IN_PROGRESS_STATUSES.includes(s.status as ShipmentStatus)).length,
    delivering: items.filter((s) => DELIVERING_STATUSES.includes(s.status as ShipmentStatus)).length,
    delivered:  items.filter((s) => s.status === "DELIVERED").length,
    failed:     items.filter((s) => FAILED_STATUSES.includes(s.status as ShipmentStatus)).length,
  };

  return (
    <div className="space-y-5 p-6">
      {/* Real-time notifications */}
      <ShipmentRealtimeUpdates onShipmentUpdate={() => refetch()} />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Quản lý vận đơn</h1>
          <p className="mt-0.5 text-sm text-slate-500">Theo dõi và quản lý toàn bộ đơn vận chuyển</p>
        </div>
        <button
          onClick={() => { setEditId(null); setFormOpen(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Tạo vận đơn
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {[
          { label: "Tổng vận đơn",     value: total,            icon: <Package    className="h-5 w-5" />, color: "bg-blue-50 text-blue-600"       },
          { label: "Đang xử lý",       value: stats.inProgress,  icon: <Clock      className="h-5 w-5" />, color: "bg-slate-100 text-slate-600"    },
          { label: "Đang giao",         value: stats.delivering, icon: <Truck      className="h-5 w-5" />, color: "bg-amber-50 text-amber-600"     },
          { label: "Đã giao",           value: stats.delivered,  icon: <CheckCircle className="h-5 w-5" />, color: "bg-emerald-50 text-emerald-600" },
          { label: "Thất bại / Hoàn",  value: stats.failed,     icon: <XCircle    className="h-5 w-5" />, color: "bg-red-50 text-red-600"        },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${s.color}`}>
              {s.icon}
            </div>
            <div>
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className="text-xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[220px]">
          <AdminShipmentSearch onSearch={(kw) => { setPage(1); setSearch(kw); }} />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => { setPage(1); setStatusFilter(e.target.value as ShipmentStatus | ""); }}
          className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          <option value="">Tất cả trạng thái</option>
          {SHIPMENT_STATUSES.map((s: ShipmentStatus) => (
            <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
          ))}
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-500">
        Tổng vận đơn:{" "}
        <span className="font-semibold text-blue-600">{total}</span>
      </p>

      {/* Table */}
      <AdminShipmentTable
        data={items}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={(id) => {
          const s = items.find((x) => x.id === id);
          if (s) handleCancel(s);
        }}
        onAssign={(s) => openAssignModal(s, "assign")}
        onUnassign={handleUnassign}
        onReassign={handleReassign}
        onDispatch={handleDispatch}
        onCancel={handleCancel}
        isAssigning={isAssigning}
        isDispatching={isDispatching}
        isUnassigning={isUnassigning}
        isReassigning={isReassigning}
        isCancelling={isCancelling}
      />

      {/* Pagination */}
      {pagination && (
        <AdminShipmentPagination
          pagination={pagination}
          onPageChange={(p) => setPage(p)}
        />
      )}

      {/* Create / Edit modal */}
      <AdminShipmentFormModal
        open={formOpen}
        onClose={handleFormClose}
        editId={editId}
      />

      {/* Assign / Reassign modal */}
      <AssignDriverModal
        open={assignModalOpen}
        onClose={() => setAssignModalOpen(false)}
        mode={assignMode}
        trackingCode={assignShipment?.trackingCode ?? ""}
        currentDriverName={assignShipment?.assignedDriverName}
        drivers={driversData?.data ?? []}
        isLoadingDrivers={isLoadingDrivers}
        onConfirm={assignMode === "reassign" ? handleReassignConfirm : handleAssignConfirm}
        isPending={isAssigning || isReassigning}
      />
    </div>
  );
}
