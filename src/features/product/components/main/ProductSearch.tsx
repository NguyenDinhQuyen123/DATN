// src/features/product/components/ProductSearch.tsx

"use client";

import { Search } from "lucide-react";

import { useEffect, useState } from "react";

type ProductTypeOption = {
  id: string;
  code: string;
  name: string;
};

type Props = {
  search?: string;
  productTypeCode?: string;

  productTypes?: ProductTypeOption[];

  onSearchChange?: (
    value: string
  ) => void;

  onProductTypeChange?: (
    value: string
  ) => void;
};

export default function ProductSearch({
  search = "",
  productTypeCode = "",
  productTypes = [],

  onSearchChange,
  onProductTypeChange,
}: Props) {
  const [keyword, setKeyword] =
    useState(search);

  // debounce search
  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearchChange?.(keyword);
    }, 500);

    return () => clearTimeout(timeout);
  }, [keyword, onSearchChange]);

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      {/* SEARCH INPUT */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={keyword}
          onChange={(e) =>
            setKeyword(e.target.value)
          }
          placeholder="Tên sản phẩm, mã sản phẩm..."
          className="h-14 w-full rounded-lg border border-gray-300 pl-11 pr-4 outline-none transition focus:border-red-400"
        />
      </div>

      {/* PRODUCT TYPE */}
      <select
        value={productTypeCode}
        onChange={(e) =>
          onProductTypeChange?.(
            e.target.value
          )
        }
        className="h-14 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-red-400 lg:w-[320px]"
      >
        <option value="">
          Tất cả loại hàng
        </option>

        {productTypes.map((type) => (
          <option
            key={type.id}
            value={type.code}
          >
            {type.name}
          </option>
        ))}
      </select>
    </div>
  );
}