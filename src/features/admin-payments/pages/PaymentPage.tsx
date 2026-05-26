"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import PaymentDashboard from "@/src/features/admin-payments/components/PaymentDashboard";
import PaymentRecordsTable from "@/src/features/admin-payments/components/PaymentRecordsTable";
import PaymentFilters from "@/src/features/admin-payments/components/PaymentFilters";
import DriverPendingRemittances from "@/src/features/admin-payments/components/DriverPendingRemittances";
import type { PaymentSearchParams } from "@/src/features/admin-payments/types/payment.types";

export default function PaymentPage() {
  const [filters, setFilters] = useState<PaymentSearchParams>({});

  const handleFilter = (params: PaymentSearchParams) => {
    setFilters(params);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý dòng tiền</h1>
          <p className="mt-2 text-gray-600">
            Theo dõi và quản lý các khoản thanh toán, thu tiền và nộp tiền
          </p>
        </div>

        {/* Dashboard Stats */}
        <section className="mb-8">
          <PaymentDashboard />
        </section>

        {/* Filters */}
        <section className="mb-4">
          <PaymentFilters onFilter={handleFilter} initialParams={filters} />
        </section>

        {/* Payment Records Table */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Danh sách thanh toán
            </h2>
          </div>
          <PaymentRecordsTable
            params={filters}
            showDriverColumn={true}
            showActions={true}
          />
        </section>

        {/* Driver Pending Remittances */}
        <section>
          <DriverPendingRemittances />
        </section>
      </div>
    </div>
  );
}
