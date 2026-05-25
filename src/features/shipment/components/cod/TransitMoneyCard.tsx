"use client";

import { Info } from "lucide-react";

import { useShipments } from "@/src/features/shipment/hooks/useShipment";

type Shipment = {
  id: string;
  status: string;
  totalFee: number;
  shippingFee: number;
};

export default function TransitMoneyCard() {
  const { data, isLoading } = useShipments();

  const shipments: Shipment[] = data?.data ?? [];

  // các trạng thái đang luân chuyển
  const transitStatuses = [
    "RECEIVED",
    "IN_TRANSIT",
    "OUT_FOR_DELIVERY",
  ];

  // lọc đơn an toàn hơn
  const transitShipments = shipments.filter((item) =>
    transitStatuses.includes(item.status?.trim())
  );

  // tổng số đơn
  const totalOrders = transitShipments.length;

  // tổng COD
  const totalCod = transitShipments.reduce(
    (sum, item) => sum + (item.totalFee || 0),
    0
  );

  // tổng phí ship
  const totalShippingFee = transitShipments.reduce(
    (sum, item) => sum + (item.shippingFee || 0),
    0
  );

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN") + " đ";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">
          Tiền đang luân chuyển
        </h2>

        <Info
          size={18}
          className="text-blue-500"
        />
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-gray-500">
          Đang tải dữ liệu...
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {/* Tổng đơn */}
            <div className="flex items-center justify-between">
              <span className="text-gray-600">
                Tổng đơn hàng
              </span>

              <span className="font-semibold text-gray-800">
                {totalOrders} ĐH
              </span>
            </div>

            {/* Phí vận chuyển */}
            <div className="flex items-center justify-between pt-5">
              <div className="flex items-center gap-3">
                <span className="text-gray-600">
                  Phí vận chuyển
                </span>

                <span className="font-medium text-emerald-500">
                  {totalOrders} ĐH
                </span>
              </div>

              <span className="font-semibold text-gray-800">
                {formatCurrency(totalShippingFee)}
              </span>
            </div>
          </div>

          {/* Tạm tính */}
          <div className="mt-5 flex items-center justify-between border-t pt-5">
            <span className="text-2xl font-semibold text-gray-800">
              Tạm tính
            </span>

            <span className="text-3xl font-bold text-emerald-600">
              {formatCurrency(totalCod)}
            </span>
          </div>

          {/* debug */}
          <div className="mt-4 text-sm text-gray-400">
            Có {totalOrders} đơn đang luân chuyển
          </div>
        </>
      )}
    </div>
  );
}