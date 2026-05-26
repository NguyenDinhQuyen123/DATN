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
import type { PaymentSearchParams } from "@/src/features/admin-payments/types/payment.types";

interface PaymentFiltersProps {
  onFilter: (params: PaymentSearchParams) => void;
  initialParams?: PaymentSearchParams;
}

export default function PaymentFilters({
  onFilter,
  initialParams = {},
}: PaymentFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<PaymentSearchParams>({
    deliveryStaffId: initialParams.deliveryStaffId,
    dateFrom: initialParams.dateFrom,
    dateTo: initialParams.dateTo,
    paymentType: initialParams.paymentType,
    isRemitted: initialParams.isRemitted,
  });

  const handleFilterChange = (key: keyof PaymentSearchParams, value: unknown) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleApply = () => {
    onFilter(filters);
    setIsExpanded(false);
  };

  const handleReset = () => {
    const resetFilters: PaymentSearchParams = {};
    setFilters(resetFilters);
    onFilter(resetFilters);
    setIsExpanded(false);
  };

  const hasActiveFilters =
    filters.deliveryStaffId ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.paymentType ||
    filters.isRemitted !== undefined;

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
            Bộ lọc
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mã tài xế
              </label>
              <Input
                placeholder="Nhập mã tài xế"
                value={filters.deliveryStaffId || ""}
                onChange={(e) =>
                  handleFilterChange("deliveryStaffId", e.target.value || undefined)
                }
              />
            </div>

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
                Loại thanh toán
              </label>
              <Select
                value={filters.paymentType || "all"}
                onValueChange={(value) =>
                  handleFilterChange(
                    "paymentType",
                    value === "all" ? undefined : value
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn loại" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="SHIPPING_FEE">Phí vận chuyển</SelectItem>
                  <SelectItem value="COD">COD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái nộp tiền
              </label>
              <Select
                value={
                  filters.isRemitted === undefined
                    ? "all"
                    : filters.isRemitted
                    ? "remitted"
                    : "unremitted"
                }
                onValueChange={(value) =>
                  handleFilterChange(
                    "isRemitted",
                    value === "all" ? undefined : value === "remitted"
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="remitted">Đã nộp</SelectItem>
                  <SelectItem value="unremitted">Chưa nộp</SelectItem>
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
