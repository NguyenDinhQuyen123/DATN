"use client";

import { Info } from "lucide-react";

import {
  useShipments,
  useMyCashFlow,
} from "@/src/features/shipment/hooks/useShipment";

type Shipment = {
  id: string;
  status: string;
  totalFee: number;
  shippingFee: number;
};

export default function SignedCodCard() {
  // gọi đồng thời 2 hook
  const {
    data: shipmentData,
    isLoading: shipmentLoading,
  } = useShipments();

  const {
    data: cashFlowData,
    isLoading: cashFlowLoading,
  } = useMyCashFlow();

  const shipments: Shipment[] = shipmentData?.data ?? [];

  // chỉ lấy đơn DELIVERED
  const deliveredShipments = shipments.filter(
    (item) => item.status === "DELIVERED"
  );

  // lấy deliveredCount từ cashflow
  const totalOrders =
    cashFlowData?.deliveredCount ?? 0;

  // tổng COD
  const totalCod = deliveredShipments.reduce(
    (sum, item) => sum + (item.totalFee || 0),
    0
  );
 const totalShippingFees= cashFlowData?.totalShippingFees ?? 0
  

  const isLoading =
    shipmentLoading || cashFlowLoading;

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN") + " đ";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">
          Tiền COD đã ký nhận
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
              <div className="flex gap-3">
                <span className="text-gray-600">
                  Tổng đơn hàng
                </span>
              </div>

              <span className="font-semibold text-gray-800">
                {totalOrders} ĐH
              </span>
            </div>

            {/* Phí ship */}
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
                {formatCurrency(totalShippingFees)}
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
        </>
      )}
    </div>
  );
}