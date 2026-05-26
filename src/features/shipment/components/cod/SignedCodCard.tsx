"use client";

import { Info } from "lucide-react";
import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

export default function SignedCodCard() {
  const { data: cashFlowData, isLoading } = useMyCashFlow({
    statuses: "DELIVERED",
  });


  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN") + " đ";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-2">
        <h2 className="text-2xl font-semibold text-gray-800">
          Tiền COD đã ký nhận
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
              <span className="text-gray-600">Tổng đơn hàng</span>

              <span className="font-semibold text-gray-800">
                {cashFlowData?.shipmentCount ?? 0} ĐH
              </span>
            </div>

            {/* Phí ship */}
            <div className="flex items-center justify-between pt-5">
              <span className="text-gray-600">Phí vận chuyển</span>

              <span className="font-semibold text-gray-800">
                {formatCurrency(cashFlowData?.totalShippingFees ?? 0)}
              </span>
            </div>
          </div>

          {/* COD */}
          <div className="mt-5 flex items-center justify-between border-t pt-5">
            <span className="text-2xl font-semibold text-gray-800">
              Tạm tính
            </span>

            <span className="text-3xl font-bold text-emerald-600">
              {formatCurrency(cashFlowData?.totalCodAmount ?? 0)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}