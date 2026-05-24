"use client";

import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { AUTH_ROLE_OPTIONS } from "../constants/auth-role.constant";
import type { AuthRoleValue } from "../constants/auth-role.constant";

type Props = {
  value: AuthRoleValue;
  onChange: (role: AuthRoleValue) => void;
};

export default function RoleDropdown({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected = AUTH_ROLE_OPTIONS.find((r) => r.value === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mb-4" ref={ref}>
      <label className="text-sm md:text-base font-bold text-gray-700">
        Bạn là ai?
      </label>

      <div className="relative mt-1">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full px-4 py-2 border rounded-lg bg-white text-left text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-400 flex items-center justify-between"
        >
          <span>
            {selected ? (
              <>
                <span className="font-semibold">{selected.label}</span>
                <span className="text-gray-400 text-sm ml-2">
                  — {selected.description}
                </span>
              </>
            ) : (
              "Chọn vai trò"
            )}
          </span>
          <ChevronDown
            size={18}
            className={`text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <ul className="absolute z-20 w-full bg-white border rounded-lg mt-1 shadow-lg overflow-hidden">
            {AUTH_ROLE_OPTIONS.map((role) => (
              <li key={role.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(role.value as AuthRoleValue);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-red-50 transition flex flex-col ${
                    value === role.value ? "bg-red-50 text-red-600" : "text-gray-800"
                  }`}
                >
                  <span className="font-semibold">{role.label}</span>
                  <span className="text-xs text-gray-400">{role.description}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
