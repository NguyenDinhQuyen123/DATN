"use client";

import { useEffect } from "react";
import { Search, X } from "lucide-react";

export type SearchType =
  | "TRACKING_CODE"
  | "KEYWORD";

type Props = {
  keyword: string;
  searchType: SearchType;

  fromDate?: string;
  toDate?: string;

  onChangeKeyword: (
    value: string
  ) => void;

  onChangeType: (
    value: SearchType
  ) => void;

  onChangeFromDate?: (
    value: string
  ) => void;

  onChangeToDate?: (
    value: string
  ) => void;

  onSearch: () => void;
  onClear: () => void;
};

export default function ShipmentSearch({
  keyword,
  searchType,
  fromDate = "",
  toDate = "",

  onChangeKeyword,
  onChangeType,
  onChangeFromDate,
  onChangeToDate,

  onSearch,
  onClear,
}: Props) {
  useEffect(() => {
    if (!keyword.trim()) {
      onClear();
    }
  }, [keyword]);

  return (
   <div className="mt-4 mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
  <div className="flex flex-wrap items-center gap-4">

    <div className="flex w-[360px] items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">

      <div className="border-r border-gray-200 bg-white px-3">
        <select
          value={searchType}
          onChange={(e) =>
            onChangeType(
              e.target.value as SearchType
            )
          }
          className="h-11 bg-transparent text-sm font-medium text-gray-700 outline-none"
        >
          <option value="TRACKING_CODE">
            Mã vận đơn
          </option>

          <option value="KEYWORD">
            Thông tin
          </option>
        </select>
      </div>

      <div className="flex flex-1 items-center px-3">
        <Search
          size={16}
          className="mr-2 text-gray-400"
        />

        <input
          type="text"
          value={keyword}
          onChange={(e) =>
            onChangeKeyword(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSearch();
            }
          }}
          placeholder={
            searchType ===
            "TRACKING_CODE"
              ? "Nhập mã..."
              : "Tên, SĐT..."
          }
          className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />

        {keyword && (
          <button
            onClick={onClear}
            className="rounded-full p-1 transition hover:bg-gray-200"
          >
            <X
              size={15}
              className="text-gray-500"
            />
          </button>
        )}
      </div>
    </div>

    {/* FROM DATE - TO HƠN */}
    <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-4">
      <span className="text-sm font-medium text-gray-600">
        Từ ngày
      </span>

      <input
        type="date"
        value={fromDate}
        onChange={(e) =>
          onChangeFromDate?.(
            e.target.value
          )
        }
        className="h-12 min-w-[170px] bg-transparent text-sm outline-none"
      />
    </div>

    {/* TO DATE - TO HƠN */}
    <div className="flex items-center gap-3 rounded-xl border border-gray-300 bg-gray-50 px-4">
      <span className="text-sm font-medium text-gray-600">
        Đến ngày
      </span>

      <input
        type="date"
        value={toDate}
        onChange={(e) =>
          onChangeToDate?.(
            e.target.value
          )
        }
        className="h-12 min-w-[170px] bg-transparent text-sm outline-none"
      />
    </div>

    {/* BUTTON */}
    <button
      onClick={onSearch}
      className="flex h-12 items-center justify-center rounded-xl bg-red-500 px-6 text-sm font-medium text-white transition hover:bg-red-600"
    >
      Tìm kiếm
    </button>
  </div>
</div>
  );
}