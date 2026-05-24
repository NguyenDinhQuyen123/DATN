"use client";

import { ChevronDown, ChevronRight, Pencil } from "lucide-react";
import { useState } from "react";
import { WmsConfig, WmsConfigGrouped } from "../types/config.type";

interface Props {
  data: WmsConfigGrouped[];
  isLoading: boolean;
  onEdit: (config: WmsConfig) => void;
}

function BooleanBadge({ value }: { value: boolean }) {
  return value ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-green-700">
      <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
      Bật
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
      Tắt
    </span>
  );
}

function ConfigRow({ config, onEdit }: { config: WmsConfig; onEdit: (c: WmsConfig) => void }) {
  const isBoolValue = config.value === "true" || config.value === "false";

  return (
    <tr className="border-b border-slate-50 transition-colors hover:bg-slate-50/50">
      <td className="px-4 py-3">
        <span className="font-mono text-xs text-slate-500">{config.key}</span>
      </td>
      <td className="px-4 py-3">
        {isBoolValue ? (
          <BooleanBadge value={config.value === "true"} />
        ) : (
          <span className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-sm text-slate-700">
            {config.value.length > 40 ? config.value.slice(0, 40) + "…" : config.value}
          </span>
        )}
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-slate-500">{config.description}</span>
      </td>
      <td className="px-4 py-3 text-right">
        <button
          onClick={() => onEdit(config)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 active:scale-95"
        >
          <Pencil className="h-3.5 w-3.5" />
          Sửa
        </button>
      </td>
    </tr>
  );
}

export default function AdminWmsConfigTable({ data, isLoading, onEdit }: Props) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["ShippingPricing", "SlaSettings"]));

  const toggle = (cat: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white py-8 text-center">
        <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
        <p className="mt-2 text-sm text-slate-500">Đang tải cấu hình…</p>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white py-16 text-center">
        <p className="text-slate-500">Không có cấu hình nào.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((group) => {
        const isOpen = expanded.has(group.category);
        return (
          <div key={group.category} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              onClick={() => toggle(group.category)}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-slate-50"
            >
              <div className="flex items-center gap-3">
                {isOpen ? (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-slate-400" />
                )}
                <h3 className="text-base font-semibold text-slate-800">{group.categoryDisplayName}</h3>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                  {group.items.length}
                </span>
              </div>
            </button>

            {isOpen && (
              <div className="border-t border-slate-100">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-medium uppercase tracking-wide text-slate-500">
                      <th className="px-4 py-3 text-left">Key</th>
                      <th className="px-4 py-3 text-left">Giá trị</th>
                      <th className="px-4 py-3 text-left">Mô tả</th>
                      <th className="px-4 py-3 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.items.map((config) => (
                      <ConfigRow key={config.id} config={config} onEdit={onEdit} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
