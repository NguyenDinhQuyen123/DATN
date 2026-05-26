"use client";

import { Info } from "lucide-react";
import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

const STATUSES = [
  "RECEIVED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
] as const;

export default function TransitCodCard() {
  const received = useMyCashFlow({ statuses: "RECEIVED" });
  const inTransit = useMyCashFlow({ statuses: "IN_TRANSIT" });
  const outForDelivery = useMyCashFlow({ statuses: "OUT_FOR_DELIVERY" });

  const isLoading =
    received.isLoading ||
    inTransit.isLoading ||
    outForDelivery.isLoading;

  const shipments = [
    received.data,
    inTransit.data,
    outForDelivery.data,
  ];

  const totalShipmentCount = shipments.reduce(
    (sum, item) => sum + (item?.shipmentCount ?? 0),
    0
  );

  const totalShippingFees = shipments.reduce(
    (sum, item) => sum + (item?.totalShippingFees ?? 0),
    0
  );

  const totalCodAmount = shipments.reduce(
    (sum, item) => sum + (item?.totalCodAmount ?? 0),
    0
  );

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN") + " đ";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">
          Tiền đang luân chuyển COD
        </h2>
        <Info size={18} className="text-blue-500" />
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
                Tổng đơn đang luân chuyển
              </span>
              <span className="font-semibold text-gray-800">
                {totalShipmentCount} ĐH
              </span>
            </div>

            {/* Phí ship */}
            <div className="flex items-center justify-between pt-5">
              <span className="text-gray-600">Phí vận chuyển</span>
              <span className="font-semibold text-gray-800">
                {formatCurrency(totalShippingFees)}
              </span>
            </div>
          </div>

          {/* COD */}
          <div className="mt-5 flex items-center justify-between border-t pt-5">
            <span className="text-2xl font-semibold text-gray-800">
              Tổng tiền đang luân chuyển
            </span>

            <span className="text-3xl font-bold text-emerald-600">
              {formatCurrency(totalCodAmount)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}