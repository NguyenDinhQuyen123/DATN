"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  Search,
  X,
} from "lucide-react";

import { useMyCashFlow } from "@/src/features/shipment/hooks/useShipment";

import type { CashFlowResarchRequest } from "@/src/features/shipment/types/cashFlow.type";

export default function ReconciliationHistory() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // chỉ hiển thị sau khi search
  const [searched, setSearched] = useState(false);

  const params: CashFlowResarchRequest = useMemo(() => {
    return {
      dateFrom,
      dateTo,
    };
  }, [dateFrom, dateTo]);

  const { data, isLoading, refetch } =
    useMyCashFlow(params);

  const handleSearch = async () => {
    setSearched(true);
    await refetch();
  };

  // clear filter + ẩn kết quả
  const handleClear = () => {
    setDateFrom("");
    setDateTo("");
    setSearched(false);
  };

  const list = data?.monthlyBreakdown ?? [];

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN") + " đ";

  return (
    <div className="mt-10 border-t pt-10">
      {/* HEADER */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-3xl font-bold">
          Lịch sử đối soát
        </h2>

        <div className="flex flex-col gap-4 lg:flex-row">
          {/* FROM DATE */}
          <div className="relative">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) =>
                setDateFrom(e.target.value)
              }
              className="h-14 w-full rounded-xl border px-4 pr-12 outline-none lg:w-[220px]"
            />

            <CalendarDays
              size={20}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* TO DATE */}
          <div className="relative">
            <input
              type="date"
              value={dateTo}
              onChange={(e) =>
                setDateTo(e.target.value)
              }
              className="h-14 w-full rounded-xl border px-4 pr-12 outline-none lg:w-[220px]"
            />

            <CalendarDays
              size={20}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          {/* SEARCH */}
          <button
            onClick={handleSearch}
            className="flex h-14 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 text-white hover:bg-emerald-600"
          >
            <Search size={20} />
            Tìm kiếm
          </button>

          {/* CLEAR */}
          <button
            onClick={handleClear}
            className="flex h-14 items-center justify-center gap-2 rounded-xl border border-red-200 px-6 text-red-500 hover:bg-red-50"
          >
            <X size={18} />
            Xoá 
          </button>
        </div>
      </div>

      {/* RESULT */}
      {searched && (
        <div className="py-10">
          {isLoading ? (
            <div className="text-gray-500">
              Đang tải...
            </div>
          ) : list.length ? (
            <div className="space-y-4">
              {list.map((item, index) => (
                <div
                  key={`${item.year}-${item.month}-${index}`}
                  className="flex flex-col gap-4 rounded-xl border p-5 lg:flex-row lg:justify-between"
                >
                  {/* TIME */}
                  <div>
                    <div className="text-lg font-semibold">
                      Tháng {item.month}/{item.year}
                    </div>

                    <div className="text-sm text-gray-500">
                      Số đơn: {item.shipmentCount}
                    </div>
                  </div>

                  {/* MONEY FLOW */}
                  <div className="grid grid-cols-2 gap-3 text-sm lg:grid-cols-4">
                    <div>
                      <div className="text-gray-500">
                        Thu hộ
                      </div>

                      <div className="font-semibold text-emerald-600">
                        {formatCurrency(item.collected)}
                      </div>
                    </div>

                    <div>
                      <div className="text-gray-500">
                        Đã đối soát
                      </div>

                      <div className="font-semibold">
                        {formatCurrency(item.remitted)}
                      </div>
                    </div>

                    <div>
                      <div className="text-gray-500">
                        Chờ xử lý
                      </div>

                      <div className="font-semibold text-yellow-600">
                        {formatCurrency(item.pending)}
                      </div>
                    </div>

                    <div>
                      <div className="text-gray-500">
                        Phí ship
                      </div>

                      <div className="font-semibold text-blue-600">
                        {formatCurrency(item.shippingFees)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-gray-500">
              Không tìm thấy kết quả
            </div>
          )}
        </div>
      )}
    </div>
  );
}