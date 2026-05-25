"use client";

import { useRef, useState } from "react";
import { Search, X } from "lucide-react";

interface Props {
  onSearch: (keyword: string) => void;
}

export default function AdminShipmentSearch({ onSearch }: Props) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  const handleClear = () => {
    setValue("");
    onSearch("");
    ref.current?.focus();
  };

  return (
    <div className="relative flex items-center">
      <Search className="absolute left-3 h-4 w-4 text-slate-400" />
      <input
        ref={ref}
        value={value}
        onChange={handleChange}
        placeholder="Mã vận đơn, khách hàng, địa chỉ..."
        className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 hover:border-slate-300"
      />
      {value && (
        <button onClick={handleClear} className="absolute right-3 text-slate-400 hover:text-slate-600">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}