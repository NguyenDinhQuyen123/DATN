"use client";

import { useEffect, useState, useMemo } from "react";
import { useUserPaymentSummary, useUserShipmentPayments } from "../hooks/useUserPayment";
import UserPaymentStats from "../components/UserPaymentStats";
import UserPaymentChart from "../components/UserPaymentChart";
import UserPaymentFilters from "../components/UserPaymentFilters";
import type { CustomerPaymentSearchParams, PaymentStatus } from "../types/payment.types";

export default function UserPaymentsPage() {
  const [searchParams, setSearchParams] = useState<CustomerPaymentSearchParams>({
    page: 1,
    pageSize: 20,
  });

  const { data: summary, isLoading: isLoadingSummary } = useUserPaymentSummary({
    dateFrom: searchParams.dateFrom,
    dateTo: searchParams.dateTo,
  });

  const { data: paymentsData, isLoading: isLoadingPayments } = useUserShipmentPayments(searchParams);
  const payments = paymentsData?.data || [];
  const totalCount = paymentsData?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / (searchParams.pageSize || 20));

  const getStatusBadge = (status: PaymentStatus) => {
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
      case "PENDING":
        return (
          <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
            Đang chờ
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

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  const handleFilter = (params: CustomerPaymentSearchParams) => {
    setSearchParams((prev) => ({
      ...prev,
      ...params,
      page: 1,
    }));
  };

  const chartData = useMemo(() => {
    return payments.map((payment) => ({
      ...payment,
      paymentDate: payment.payments[0]?.collectedAt || null,
    }));
  }, [payments]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Lịch sử thanh toán
        </h1>
        <p className="mt-2 text-gray-600">
          Theo dõi tình trạng thanh toán các đơn hàng của bạn
        </p>
      </div>

      {/* Stats Cards */}
      <UserPaymentStats summary={summary} isLoading={isLoadingSummary} />

      {/* Chart */}
      <UserPaymentChart payments={chartData} isLoading={isLoadingPayments} />

      {/* Filters */}
      <UserPaymentFilters onFilter={handleFilter} initialParams={searchParams} />

      {/* Payment List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">
            Danh sách thanh toán
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {totalCount > 0 ? `Tổng số: ${totalCount} bản ghi` : "Không có bản ghi nào"}
          </p>
        </div>

        {isLoadingPayments ? (
          <div className="p-6">
            <div className="animate-pulse space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        ) : payments.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-gray-500">Bạn chưa có đơn hàng nào</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {payments.map((payment) => (
              <div
                key={payment.shipmentId}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {payment.trackingCode}
                    </p>
                    <p className="text-sm text-gray-500">Mã vận đơn</p>
                  </div>
                  {getStatusBadge(payment.paymentStatus)}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-3">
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
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-500 mb-2">Lịch sử thanh toán</p>
                    {payment.payments.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between py-2 text-sm"
                      >
                        <div>
                          <p className="font-medium text-gray-700">
                            {record.paymentType === "SHIPPING_FEE"
                              ? "Phí vận chuyển"
                              : "Thu hộ COD"}
                          </p>
                          <p className="text-gray-500 text-xs">
                            {record.payerName} - {record.payerPhone}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-blue-600">
                            {formatCurrency(record.collectedAmount)}
                          </p>
                          <p className="text-gray-500 text-xs">
                            {record.collectedAt
                              ? new Date(record.collectedAt).toLocaleDateString("vi-VN")
                              : ""}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Trang {(searchParams.page || 1)} / {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setSearchParams((prev) => ({
                    ...prev,
                    page: Math.max(1, (prev.page || 1) - 1),
                  }))
                }
                disabled={(searchParams.page || 1) === 1}
                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Trước
              </button>
              <button
                onClick={() =>
                  setSearchParams((prev) => ({
                    ...prev,
                    page: Math.min(totalPages, (prev.page || 1) + 1),
                  }))
                }
                disabled={(searchParams.page || 1) === totalPages}
                className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
