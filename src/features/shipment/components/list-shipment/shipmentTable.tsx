"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Pagination from "@/src/shared/components/ui/pagination";
import { useShipments } from "../../hooks/useShipment";
import type {
  Shipment,
  ShipmentStatus,
  ShipmentSearchRequest,
} from "../../types/shipment.type";
import { STATUS_MAP } from "../../constants/shipment-tabs";

type Props = {
  status: ShipmentStatus | "ALL";
  filters: ShipmentSearchRequest;
  refreshKey: number;
  page: number;
  onPageChange: (page: number) => void;
  onTotalChange?: (total: number) => void;
  
};



function StatusBadge({ status }: { status?: ShipmentStatus  }) {
  const cfg = status ? STATUS_MAP[status] : undefined;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        cfg?.className ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {cfg?.label ?? status ?? "-"}
    </span>
  );
}

/* ================= MAIN TABLE ================= */
export default function ShipmentTable({
  page,
  onPageChange,
  status = "ALL",
  filters,
  refreshKey,
  onTotalChange,
}: Props) {
  const pageSize = 20;
  const router = useRouter();

  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date()),
    []
  );

  const params = useMemo(
    () => ({
      page,
      pageSize,
      status: status === "ALL" ? undefined : status,
      ...filters,
      refreshKey,
    }),
    [page, status, filters, refreshKey]
  );

  const { data: response, isLoading, error } = useShipments(params);

  const shipments: Shipment[] = response?.data ?? [];
  const pagination = response?.pagination;
  const totalShipments = pagination?.totalCount ?? shipments.length;

  useEffect(() => {
    onTotalChange?.(totalShipments);
  }, [totalShipments, onTotalChange]);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border bg-white shadow-sm">
        <div className="flex flex-col items-center gap-2 text-gray-500">
          <svg
            className="h-8 w-8 animate-spin text-blue-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-sm font-medium">Đang tải dữ liệu...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600 shadow-sm">
        <p className="font-semibold">Lỗi tải dữ liệu!</p>
        <p className="text-sm">{(error as Error).message}</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* HEADER */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-gray-100 bg-gray-50/50 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Danh sách vận đơn</h2>
            <p className="mt-1 text-sm text-gray-500">
              Tổng số:{" "}
              <span className="font-semibold text-blue-600">{totalShipments}</span>{" "}
              đơn hàng
            </p>
          </div>
          <div className="text-sm font-medium text-gray-500">{currentDate}</div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50/75 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-4 py-3 font-semibold">#</th>
                <th className="px-4 py-3 font-semibold">Mã VĐ</th>
                <th className="px-4 py-3 font-semibold">Người gửi</th>
                <th className="px-4 py-3 font-semibold">Người nhận</th>
                <th className="px-4 py-3 font-semibold">Hàng hóa</th>
                <th className="px-4 py-3 font-semibold">Phí vận chuyển</th>
                <th className="px-4 py-3 font-semibold">Trạng thái</th>
                <th className="px-4 py-3 font-semibold">Ngày tạo</th>
                <th className="px-4 py-3 font-semibold">Ghi chú</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {shipments.length === 0 ? (
                <tr>
                  <td className="px-4 py-12 text-center" colSpan={9}>
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mb-2 h-10 w-10"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      <span className="text-sm font-medium">Không tìm thấy vận đơn nào</span>
                    </div>
                  </td>
                </tr>
              ) : (
                shipments.map((item, index) => (
                  <tr
                    key={item.id}
                    className="cursor-pointer transition-colors hover:bg-blue-50/50"
                  >
                    {/* STT */}
                    <td className="px-4 py-3 font-medium text-gray-400">
                      {(page - 1) * pageSize + index + 1}
                    </td>

                    {/* MÃ VẬN ĐƠN */}
                    <td className="px-4 py-3">
                    <span
                      className="font-bold text-blue-600 hover:underline cursor-pointer"
                      onClick={() => router.push(`/shipments/${item.id}`)}
                    >
                      {item.trackingCode}
                    </span>
                  </td>

                    {/* NGƯỜI GỬI */}
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">
                        {item.senderName || "Chưa cập nhật"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.senderPhone || "-"}
                      </div>
                    </td>

                    {/* NGƯỜI NHẬN */}
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-800">
                        {item.receiverName || "Chưa cập nhật"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.receiverPhone || "-"}
                      </div>
                    </td>

                    {/* HÀNG HÓA */}
                    <td className="px-4 py-3">
                      <div
                        className="line-clamp-1 max-w-[150px] font-medium text-gray-800"
                        title={item.productName}
                      >
                        {item.productName || "Sản phẩm"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.weightKg} kg • {item.packageCount} kiện
                      </div>
                    </td>

                    {/* PHÍ VẬN CHUYỂN */}
                    <td className="px-4 py-3">
                      <div className="font-semibold text-gray-800">
                        {item.shippingFee?.toLocaleString("vi-VN")} ₫
                      </div>
                      <div className="text-xs text-gray-500">{item.serviceType}</div>
                    </td>

                    {/* TRẠNG THÁI */}
                    <td className="px-4 py-3">
                      <StatusBadge status={item.status} />
                    </td>

                    {/* NGÀY TẠO */}
                    <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "-"}
                    </td>

                    {/* GHI CHÚ */}
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {item.notes || "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PAGINATION */}
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </>
  );
}