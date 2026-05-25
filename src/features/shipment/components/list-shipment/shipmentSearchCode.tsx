"use client";

import { useEffect } from "react";

import { Search, X } from "lucide-react";

export type SearchType =
  | "TRACKING_CODE"
  | "KEYWORD";

type Props = {
  keyword: string;
  searchType: SearchType;

  onChangeKeyword: (
    value: string
  ) => void;

  onChangeType: (
    value: SearchType
  ) => void;

  onSearch: () => void;
  onClear: () => void;
};

export default function ShipmentSearch({
  keyword,
  searchType,
  onChangeKeyword,
  onChangeType,
  onSearch,
  onClear,
}: Props) {
  useEffect(() => {
    if (!keyword.trim()) {
      onClear();
    }
  }, [keyword]);

return (
  <div className="mb-6 rounded-2xl  bg-white p-4 mt-4">
    <div className="flex items-center justify-between gap-3">
      {/* SEARCH BOX */}
      <div className="flex w-[500px] items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
        {/* SELECT */}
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

        {/* INPUT */}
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
                ? "Nhập mã vận đơn..."
                : "Tên người nhận, SĐT..."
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

      {/* BUTTON */}
      <button
        onClick={onSearch}
        className="flex h-11 items-center justify-center rounded-xl bg-red-500 px-5 text-sm font-medium text-white transition hover:bg-red-600"
      >
        Tìm kiếm
      </button>
    </div>
  </div>
);
}