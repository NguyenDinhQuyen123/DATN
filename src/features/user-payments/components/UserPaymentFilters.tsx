"use client";

import { useState } from "react";
import { Filter, X } from "lucide-react";
import { Button } from "@/src/shared/components/ui/button";
import { Input } from "@/src/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/shared/components/ui/select";
import type { CustomerPaymentSearchParams, PaymentStatus } from "../types/payment.types";

interface UserPaymentFiltersProps {
  onFilter: (params: CustomerPaymentSearchParams) => void;
  initialParams?: CustomerPaymentSearchParams;
}

export default function UserPaymentFilters({
  onFilter,
  initialParams = {},
}: UserPaymentFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<CustomerPaymentSearchParams>({
    dateFrom: initialParams.dateFrom,
    dateTo: initialParams.dateTo,
    paymentStatus: initialParams.paymentStatus,
  });

  const handleFilterChange = (
    key: keyof CustomerPaymentSearchParams,
    value: string | undefined
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleApply = () => {
    onFilter(filters);
    setIsExpanded(false);
  };

  const handleReset = () => {
    const resetFilters: CustomerPaymentSearchParams = {};
    setFilters(resetFilters);
    onFilter(resetFilters);
    setIsExpanded(false);
  };

  const hasActiveFilters =
    filters.dateFrom ||
    filters.dateTo ||
    filters.paymentStatus;

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="gap-2"
          >
            <Filter className="w-4 h-4" />
            Lọc
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            )}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-gray-500 hover:text-red-600"
            >
              <X className="w-4 h-4 mr-1" />
              Xóa bộ lọc
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            {hasActiveFilters ? "Đang lọc" : "Tất cả bản ghi"}
          </span>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Từ ngày
              </label>
              <Input
                type="date"
                value={filters.dateFrom || ""}
                onChange={(e) =>
                  handleFilterChange("dateFrom", e.target.value || undefined)
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Đến ngày
              </label>
              <Input
                type="date"
                value={filters.dateTo || ""}
                onChange={(e) =>
                  handleFilterChange("dateTo", e.target.value || undefined)
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái thanh toán
              </label>
              <Select
                value={filters.paymentStatus || "all"}
                onValueChange={(value) =>
                  handleFilterChange(
                    "paymentStatus",
                    value === "all" ? undefined : (value as PaymentStatus)
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="PAID">Đã thanh toán</SelectItem>
                  <SelectItem value="UNPAID">Chưa thanh toán</SelectItem>
                  <SelectItem value="PARTIAL">Thanh toán một phần</SelectItem>
                  <SelectItem value="PENDING">Đang chờ</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              Đặt lại
            </Button>
            <Button size="sm" onClick={handleApply}>
              Áp dụng
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
