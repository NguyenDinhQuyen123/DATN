"use client";

import { useEffect, useState } from "react";
import { paymentService } from "@/src/features/admin-payments/services/payment.service";
import type { CustomerShipmentPayment } from "@/src/features/admin-payments/types/payment.types";

export default function CustomerPaymentsPage() {
  const [payments, setPayments] = useState<CustomerShipmentPayment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchPayments = async () => {
      setIsLoading(true);
      try {
        const response = await paymentService.getMyShipmentPayments({
          page,
          pageSize: 20,
        });
        if (response.data) {
          setPayments(response.data.data || []);
          setTotalPages(
            Math.ceil((response.data.totalCount || 0) / 20) || 1
          );
        }
      } catch (error) {
        console.error("Failed to fetch customer payments:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPayments();
  }, [page]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            Đã thanh toán
          </span>
        );
      case "UNPAID":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded-full">
            Chưa thanh toán
          </span>
        );
      case "PARTIAL":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 rounded-full">
            Thanh toán một phần
          </span>
        );
      default:
        return (
          <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Lịch sử thanh toán
        </h1>
        <p className="mt-2 text-gray-600">
          Theo dõi tình trạng thanh toán các đơn hàng của bạn
        </p>
      </div>

      {isLoading ? (
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      ) : payments.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
          <p className="text-gray-500">Bạn chưa có đơn hàng nào</p>
        </div>
      ) : (
        <div className="space-y-4">
          {payments.map((payment) => (
            <div
              key={payment.shipmentId}
              className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-gray-900">
                    {payment.trackingCode}
                  </p>
                  <p className="text-sm text-gray-500">
                    Mã vận đơn
                  </p>
                </div>
                {getStatusBadge(payment.paymentStatus)}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Phí vận chuyển</p>
                  <p className="font-medium text-gray-900">
                    {formatCurrency(payment.shippingFee)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Thu hộ COD</p>
                  <p className="font-medium text-gray-900">
                    {formatCurrency(payment.codAmount)}
                  </p>
                </div>
              </div>

              {payment.payments.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-2">Lịch sử thanh toán</p>
                  {payment.payments.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {record.paymentType === "SHIPPING_FEE"
                            ? "Phí vận chuyển"
                            : "Thu hộ COD"}
                        </p>
                        <p className="text-xs text-gray-500">
                          {record.payerName} - {record.payerPhone}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-blue-600">
                          {formatCurrency(record.collectedAmount)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {record.collectedAt
                            ? new Date(record.collectedAt).toLocaleDateString(
                                "vi-VN"
                              )
                            : ""}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50"
              >
                Trước
              </button>
              <span className="px-4 py-2">
                Trang {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50"
              >
                Sau
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
