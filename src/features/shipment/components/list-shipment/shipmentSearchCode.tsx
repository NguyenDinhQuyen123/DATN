"use client";

import { useState } from "react";
import { ShipmentSearchRequest } from "@/src/features/shipment/types/shipment.type";

type SearchKey =
  | "trackingCode"
  | "storeShipmentCode"
  | "senderName"
  | "receiverName"
  | "senderPhone"
  | "receiverPhone"
  | "createdByUserId"
  | "assignedTo";

type Props = {
  filters: ShipmentSearchRequest;
  onChangeFilters: (v: ShipmentSearchRequest) => void;
  onSearch: () => void;
  onClear: () => void;
};

const searchOptions: { label: string; value: SearchKey }[] = [
  { label: "Mã vận đơn", value: "trackingCode" },
  { label: "Mã đơn cửa hàng", value: "storeShipmentCode" },
  { label: "Tên người gửi", value: "senderName" },
  { label: "Tên người nhận", value: "receiverName" },
  { label: "SĐT người gửi", value: "senderPhone" },
  { label: "SĐT người nhận", value: "receiverPhone" },
  { label: "Người tạo", value: "createdByUserId" },
  { label: "Người phụ trách", value: "assignedTo" },
];

export default function ShipmentSearch({
  filters,
  onChangeFilters,
  onSearch,
  onClear,
}: Props) {
  const [searchKey, setSearchKey] =
    useState<SearchKey>("trackingCode");

  const update = (key: SearchKey, value: string) => {
    onChangeFilters({
      ...filters,
      [key]: value,
    });
  };

  const handleClear = () => {
    onChangeFilters({
      trackingCode: "",
      storeShipmentCode: "",
      senderName: "",
      receiverName: "",
      senderPhone: "",
      receiverPhone: "",
      createdByUserId: "",
      assignedTo: "",
      CreatedFrom: "",
      CreatedTo: "",
    });

    onClear();
  };

return (
    <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        
        {/* NHÓM TÌM KIẾM THEO TỪ KHÓA */}
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          {/* SELECT */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Tiêu chí
            </label>
            <select
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value as SearchKey)}
              className="h-10 w-full sm:w-44 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            >
              {searchOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* SEARCH INPUT */}
          <div className="flex flex-1 flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Từ khóa tìm kiếm
            </label>
            <div className="relative">
              <input
                placeholder="Nhập nội dung cần tìm..."
                value={(filters as ShipmentSearchRequest)[searchKey] ?? ""}
                onChange={(e) => update(searchKey, e.target.value)}
                className="h-10 w-full rounded-lg border border-gray-200 pl-3 pr-10 text-sm text-gray-700 outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
              />
            </div>
          </div>
        </div>

        {/* NHÓM LỌC THEO THỜI GIAN */}
        <div className="flex flex-col gap-2 sm:flex-row">
          {/* FROM DATE */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Từ ngày
            </label>
            <input
              type="datetime-local"
              value={filters.CreatedFrom ?? ""}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  CreatedFrom: e.target.value,
                })
              }
              className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm text-gray-700 outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            />
          </div>

          {/* TO DATE */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Đến ngày
            </label>
            <input
              type="datetime-local"
              value={filters.CreatedTo ?? ""}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  CreatedTo: e.target.value,
                })
              }
              className="h-10 w-full rounded-lg border border-gray-200 px-3 text-sm text-gray-700 outline-none transition-all focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
            />
          </div>
        </div>

        {/* ACTIONS (BUTTONS) */}
        <div className="mt-2 flex gap-2 md:mt-0">
          <button
            onClick={onSearch}
            className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-500 px-5 text-sm font-medium text-white transition-all hover:bg-red-600 focus:ring-2 focus:ring-red-500/30 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            Tìm kiếm
          </button>

          <button
            onClick={handleClear}
            className="flex h-10 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-600 transition-all hover:bg-gray-50 hover:text-red-500 focus:ring-2 focus:ring-gray-200 active:scale-95"
            title="Xóa bộ lọc"
          >
             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18"></path>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
            </svg>
            <span className="hidden sm:inline">Làm mới</span>
          </button>
        </div>

      </div>
    </div>
  );
}