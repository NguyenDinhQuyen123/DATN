"use client";

import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import CreateProductModal from "./CreateProductModal";
import {  ProductTypeOption } from "../../types/product.type";


type Props = {
  search?: string;
  productTypeCode?: string;
  productTypes?: ProductTypeOption[];

  onSearchChange?: (value: string) => void;
  onProductTypeChange?: (value: string) => void;
  onCreateSuccess?: () => void;
};

export default function ProductHeader({
  search = "",
  productTypeCode = "",
  productTypes = [],
  onSearchChange,
  onProductTypeChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState(search);

  useEffect(() => {
    setKeyword(search);
  }, [search]);

  const handleSearch = () => {
    onSearchChange?.(keyword);
  };

  const handleChange = (value: string) => {
    setKeyword(value);

    if (value === "") {
      onSearchChange?.("");
    }
  };

return (
  <>
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex w-full max-w-2xl gap-2">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={keyword}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Tên sản phẩm, mã sản phẩm..."
            className="h-12 w-full rounded-lg border border-gray-300 pl-11 pr-4 outline-none transition focus:border-red-400"
          />
        </div>

        <button
          onClick={handleSearch}
          className="h-12 rounded-lg bg-red-500 px-5 text-white transition hover:bg-red-600"
        >
          Tìm kiếm
        </button>
      </div>

      <div className="flex items-center gap-3">
        <select
          value={productTypeCode}
          onChange={(e) => onProductTypeChange?.(e.target.value)}
          className="h-12 w-[220px] rounded-lg border border-gray-300 px-4 outline-none transition focus:border-red-400"
        >
          <option value="">Tất cả loại hàng</option>
          {productTypes.map((type) => (
            <option key={type.id} value={type.code}>
              {type.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => setOpen(true)}
          className="flex h-12 items-center gap-2 rounded-lg border border-green-500 px-5 text-green-600 transition hover:bg-green-50"
        >
          <Plus size={18} />
          Thêm sản phẩm
        </button>

      </div>
    </div>

    <CreateProductModal
      open={open}
      onClose={() => setOpen(false)}
    />
  </>
);
}