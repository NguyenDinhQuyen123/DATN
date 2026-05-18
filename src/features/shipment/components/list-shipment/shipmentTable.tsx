"use client";

import { useEffect, useState } from "react";

import { useShipment } from "../../hooks/useShipment";
import Pagination from "@/src/shared/components/ui/pagination";

import type {
  Shipment,
  PaginationResponse,
  ShipmentStatus,
} from "../../types/shipment.type";

type Props = {
  status?: ShipmentStatus;
  trackingCode?: string;
  keyword?: string;
  refreshKey?: number;
  onTotalChange?: (total: number) => void;
};

export default function ShipmentTable({
  status = "",
  trackingCode = "",
  keyword = "",
  refreshKey,
  onTotalChange,
}: Props) {
  const { getAllShipments, trackShipment, error } = useShipment();

  const [data, setData] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] =
    useState<PaginationResponse<Shipment>["pagination"] | null>(null);

  const [page, setPage] = useState(1);
  const pageSize = 20;

  const totalShipments = pagination?.totalCount ?? data.length;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        // SEARCH TRACKING CODE
        if (trackingCode) {
          const res = await trackShipment(trackingCode);

          setData([res]);
          setPagination(null);

          onTotalChange?.(1);
          return;
        }

        // SEARCH KEYWORD + FILTER
        const res = await getAllShipments({
          page,
          pageSize,
          status: status || undefined,
          keyword: keyword || undefined,
        });

        setData(res.data);
        setPagination(res.pagination);

        onTotalChange?.(res.pagination.totalCount);
      } catch (err) {
        console.error(err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page, status, keyword, trackingCode, refreshKey]);

  useEffect(() => {
    setPage(1);
  }, [status]);

  if (loading) {
    return <div className="p-4 text-gray-500">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

 return (
  
  <>
  {/* TABLE CARD */}
  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

    {/* HEADER */}
    <div className="grid grid-cols-4 items-center border-b border-gray-200 bg-gray-50 px-6 py-4">
      <div>
        <p className="text-sm text-gray-500">
          Tổng vận đơn:{" "}
          <span className="font-semibold text-blue-600">
            {totalShipments}
          </span>
        </p>
      </div>

      <div className="col-span-2 flex justify-center">
        <h1 className="text-2xl font-bold tracking-wide text-gray-800">
           Danh sách vận đơn
        </h1>
      </div>

      <div className="flex justify-end">
        <div className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          {new Date().toLocaleDateString("vi-VN")}
        </div>
      </div>
    </div>

    {/* TABLE */}
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">

        {/* HEADER */}
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="p-3 text-left">#</th>
            <th className="p-3 text-left">Mã vận đơn</th>
            <th className="p-3 text-left">Người nhận</th>
            <th className="p-3 text-left">Địa chỉ</th>
            <th className="p-3 text-left">Nội dung</th>
            <th className="p-3 text-left">Dịch vụ</th>
            <th className="p-3 text-left">Cân nặng</th>
            <th className="p-3 text-left">Phí</th>
            <th className="p-3 text-left">Trạng thái</th>
            <th className="p-3 text-left">Ngày tạo</th>
            <th className="p-3 text-left">Ghi chú</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={11}
                className="p-6 text-center text-gray-500"
              >
                Không có dữ liệu
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={item.id}
                className="border-b border-gray-200 transition hover:bg-blue-50"
              >
                <td className="p-3">
                  {(page - 1) * pageSize + index + 1}
                </td>

                <td className="p-3 font-semibold text-blue-600">
                  {item.trackingCode}
                </td>

                <td className="p-3">
                  <div className="font-medium text-gray-800">
                    {item.receiverName}
                  </div>

                  <div className="text-xs text-gray-500">
                    {item.receiverPhone}
                  </div>
                </td>

                <td className="p-3 text-xs text-gray-600">
                  {item.receiverRegionProvince} -{" "}
                  {item.receiverRegionWard}
                </td>

                <td className="p-3 text-gray-700">
                  {item.productName}
                </td>

                <td className="p-3">
                  <span className="rounded-lg bg-purple-100 px-2 py-1 text-xs font-medium text-purple-700">
                    {item.serviceType}
                  </span>
                </td>

                <td className="p-3">
                  <span className="rounded-lg bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                    {item.weightKg} kg
                  </span>
                </td>

                <td className="p-3 font-semibold text-gray-800">
                  {(item.shippingFee ?? 0).toLocaleString("vi-VN")} ₫
                </td>

                <td className="p-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                      item.status === "CREATED"
                        ? "bg-blue-100 text-blue-700"
                        : item.status === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : item.status === "RETURNED"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td className="p-3 text-xs text-gray-600">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString(
                        "vi-VN"
                      )
                    : "-"}
                </td>

                <td className="max-w-[180px] truncate p-3 text-xs text-gray-500">
                  {item.notes || "-"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>

  {/* PAGINATION OUTSIDE */}
  {pagination && (
    <div className="mt-4 flex justify-center">
      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        onPageChange={(p: number) => setPage(p)}
      />
    </div>
  )}
</>
 )  
}