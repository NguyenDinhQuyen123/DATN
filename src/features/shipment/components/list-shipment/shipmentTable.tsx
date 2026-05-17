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
    

const {
  getAllShipments,
  trackShipment,
  error,
} = useShipment();
  const [data, setData] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] =
    useState<PaginationResponse<Shipment>["pagination"] | null>(
      null
    );

  const [page, setPage] = useState(1);
  const pageSize = 20;


useEffect(() => {
  const fetchData = async () => {
    setLoading(true);

    try {
      // SEARCH TRACKING CODE
      if (trackingCode) {
        const res = await trackShipment(
          trackingCode
        );

        setData([res]);

        setPagination(null);

        onTotalChange?.(1);

        return;
      }

      // SEARCH KEYWORD
      const res = await getAllShipments({
        page,
        pageSize,
        status: status || undefined,
        keyword: keyword || undefined,
      });

      setData(res.data);

      setPagination(res.pagination);

      onTotalChange?.(
        res.pagination.totalCount
      );
    } catch (err) {
      console.error(err);

      setData([]);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [
  page,
  status,
  keyword,
  trackingCode,
  refreshKey,
]);

  useEffect(() => {
    setPage(1);
  }, [status]);

  if (loading) {
    return (
      <div className="p-4 text-gray-500">
        Đang tải dữ liệu...
      </div>
    );
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

      {/* HEADER */}
      <div className="grid grid-cols-3 items-center border-b bg-gray-50 px-6 py-4">
        <div />

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Danh sách vận đơn
          </h1>
        </div>

        <div className="flex justify-end">
          <div className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            {new Date().toLocaleDateString("vi-VN")}
          </div>
        </div>
      </div>

      {/* TABLE HEADER */}
      <div className="grid grid-cols-12 bg-gray-100 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-gray-600">
        <div className="col-span-1 text-center">#</div>
        <div className="col-span-2">Mã vận đơn</div>
        <div className="col-span-2">Người nhận</div>
        <div className="col-span-2">Địa chỉ</div>
        <div className="col-span-2">Nội dung</div>
        <div className="col-span-1 text-center">Cân nặng</div>
        <div className="col-span-1 text-center">Phí</div>
        <div className="col-span-1 text-center">Trạng thái</div>
      </div>

      {/* EMPTY */}
      {data.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          Không có dữ liệu
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {data.map((item, index) => (
            <div
              key={item.id}
              className={`grid grid-cols-12 items-center px-6 py-4 text-sm transition hover:bg-blue-50 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/40"
              }`}
            >
              <div className="col-span-1 text-center font-semibold text-gray-700">
                {(page - 1) * pageSize + index + 1}
              </div>

              <div className="col-span-2 font-semibold text-blue-600 truncate">
                {item.trackingCode}
              </div>

              <div className="col-span-2">
                <div className="font-medium text-gray-800 truncate">
                  {item.receiverName}
                </div>
                <div className="text-xs text-gray-500">
                  {item.receiverPhone}
                </div>
              </div>

              <div className="col-span-2 text-gray-600 text-xs leading-tight">
                {item.receiverRegionProvince} -{" "}
                {item.receiverRegionWard}
              </div>

              <div className="col-span-2 text-gray-700 truncate">
                {item.productName}
              </div>

              <div className="col-span-1 text-center">
                <span className="inline-block rounded-md bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                  {item.weightKg} kg
                </span>
              </div>

             <div className="col-span-1 text-center font-semibold text-gray-800 text-xs">
  {(item.shippingFee ?? 0).toLocaleString(
    "vi-VN"
  )}
  ₫
</div>

              <div className="col-span-1 text-center">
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
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGINATION */}
      {pagination && (
        <div className="flex justify-end p-4">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={(p: number) => setPage(p)}
          />
        </div>
      )}
    </div>
  );
}