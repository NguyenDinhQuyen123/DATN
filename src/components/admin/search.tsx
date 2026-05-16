"use client";

import { Search } from "lucide-react";

type Props = {
  keyword: string;
  onKeywordChange: (value: string) => void;
  selectValue: string;
  onSelectChange: (value: string) => void;
  onSearch: () => void;
};

export default function SearchBar({
  keyword,
  onKeywordChange,
  onSearch,
}: Props) {
  return (
    <div className="flex justify-end w-full">
      <div className="flex gap-3 items-center">
        <input
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Tên sản phẩm, mã sản phẩm..."
          className="w-100 h-10 px-3 border rounded-md outline-none focus:border-blue-500 text-sm"
        />

        {/* Button */}
        <button
          onClick={onSearch}
          className="h-10 px-4 bg-red-500 hover:bg-red-600 text-white rounded-md flex items-center gap-2"
        >
          <Search size={18} />
          Tìm kiếm
        </button>
      </div>
    </div>
  );
}