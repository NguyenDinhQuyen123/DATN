"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useLocationAutocomplete } from "@/src/features/location/hooks/useLocation";
import type {
  LocationSearchResponse,
  LocationItem,
} from "@/src/features/location/types/location.type";

type AddressResult = {
  label: string;
  lat: number;
  lng: number;
};

type Props = {
  value: string;
  provinceName?: string;
  wardName?: string;
  onChange: (value: string) => void;
  onSelect: (result: AddressResult) => void;
  placeholder?: string;
  className?: string;
};

export default function AddressAutocomplete({
  value,
  provinceName,
  wardName,
  onChange,
  onSelect,
  placeholder = "Địa chỉ chi tiết *",
  className = "input w-full",
}: Props) {
  const [inputValue, setInputValue] = useState(value);
  const [searchText, setSearchText] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const buildSearchText = useCallback(
    (text: string): string => {
      if (!text.trim()) return "";

      const parts: string[] = [text.trim()];

      if (wardName) parts.push(wardName);
      if (provinceName) parts.push(provinceName);

      return parts.join(", ");
    },
    [provinceName, wardName]
  );

  const { data, isFetching } = useLocationAutocomplete(
    searchText ? { text: searchText } : undefined
  );
const response = data as LocationSearchResponse | undefined;

const results: AddressResult[] =
  response?.data?.results?.map((item: LocationItem) => ({
    label:
      item.rawProperties?.address_line1 ||
      [item.houseNumber , item.street]
        .filter(Boolean)
        .join(" ") ||
      item.formatted ||
      "",
    lat: item.lat,
    lng: item.lon,
  })) ?? [];
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const text = e.target.value;

    setInputValue(text);

    onChange(text);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      setSearchText(buildSearchText(text));
      setIsOpen(true);
    }, 350);
  };

  const handleSelect = (result: AddressResult): void => {
    setInputValue(result.label);

    onChange(result.label);

    onSelect(result);

    setSearchText("");

    setIsOpen(false);
  };

  useEffect(() => {
    const handler = (e: MouseEvent): void => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  return (
  <div ref={containerRef} className="relative w-full mt-6">
    {/* Input */}
    <div className="relative">
      <input
        className={`
          w-full rounded-2xl border border-gray-300 bg-white
          px-4 py-3 pr-24 text-sm text-gray-800
          shadow-sm outline-none transition-all duration-200
          focus:border-red-500 focus:ring-4 focus:ring-red-100
          placeholder:text-gray-400
          ${className || ""}
        `}
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onFocus={() => {
          if (results.length > 0) {
            setIsOpen(true);
          }
        }}
        autoComplete="off"
      />

      {/* Loading */}
      {isFetching && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-xs text-red-500 font-medium">
          <div className="h-3 w-3 animate-spin rounded-full border-2 border-red-400 border-t-transparent"></div>
          Đang tìm...
        </div>
      )}
    </div>

    {/* Dropdown */}
    {isOpen && results.length > 0 && (
      <div
        className="
          absolute z-50 left-0 right-0 mt-2
          overflow-hidden rounded-2xl border border-gray-200
          bg-white shadow-xl
          animate-in fade-in slide-in-from-top-2 duration-200
        "
      >
        <ul className="max-h-72 overflow-y-auto py-2">
          {results.map((r, i) => (
            <li
              key={`${r.label}-${i}`}
              onMouseDown={() => handleSelect(r)}
              className="
                group flex items-start gap-3
                px-4 py-3 cursor-pointer
                transition-all duration-150
                hover:bg-red-50
              "
            >
              {/* Icon */}
              <div
                className="
                  mt-0.5 flex h-8 w-8 items-center justify-center
                  rounded-full bg-red-100 text-red-500
                  group-hover:bg-red-400 group-hover:text-white
                  transition-all
                "
              >
                📍
              </div>

              {/* Address */}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 line-clamp-2">
                  {r.label}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Chọn địa chỉ này
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* Empty state */}
    {isOpen && !isFetching && searchText && results.length === 0 && (
      <div
        className="
          absolute z-50 left-0 right-0 mt-2
          rounded-2xl border border-gray-200
          bg-white px-4 py-6 shadow-lg
          text-center
        "
      >
        <div className="text-3xl mb-2">🔍</div>
        <p className="text-sm font-medium text-gray-700">
          Không tìm thấy địa chỉ phù hợp
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Hãy thử nhập chi tiết hơn
        </p>
      </div>
    )}
  </div>
);
}