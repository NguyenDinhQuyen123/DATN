"use client";

import { useRef, useState } from "react";
import { Search, X } from "lucide-react";

type Props = {
  onSearch: (keyword: string) => void;
};

export default function AdminShipmentSearch({
  onSearch,
}: Props) {
  const [keyword, setKeyword] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setKeyword(value);
    onSearch(value);
  };

  const handleClear = () => {
    setKeyword("");
    onSearch("");
    ref.current?.focus();
  };

  return (
    <div className="relative flex items-center">
      <Search className="absolute left-3 h-4 w-4 text-slate-400" />

      <input
        ref={ref}
        value={keyword}
        onChange={handleChange}
        placeholder="Mã vận đơn, khách hàng, địa chỉ..."
        className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-sm"
      />

      {keyword && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}