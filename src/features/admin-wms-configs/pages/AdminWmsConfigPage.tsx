"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { useWmsConfig } from "../hooks/useWmsConfig";
import { WmsConfig, WmsConfigCategory } from "../types/config.type";
import { CONFIG_CATEGORIES, CONFIG_CATEGORY_LABELS } from "../constants/config.constant";
import AdminWmsConfigTable from "../components/AdminWmsConfigTable";
import AdminWmsConfigEditModal from "../components/AdminWmsConfigEditModal";

export default function AdminWmsConfigPage() {
  const { useGetAll } = useWmsConfig();

  const [category, setCategory] = useState<WmsConfigCategory | "">("");
  const [editConfig, setEditConfig] = useState<WmsConfig | null>(null);

  const { data, isLoading } = useGetAll(category);

  const groups = data?.data ?? [];
  const totalConfigs = groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="space-y-5 p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Cấu hình hệ thống</h1>
        <p className="mt-0.5 text-sm text-slate-500">Quản lý cấu hình WMS</p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-slate-600">Danh mục:</span>
        <button
          onClick={() => setCategory("")}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
            category === ""
              ? "bg-blue-500 text-white shadow-sm shadow-blue-200"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          Tất cả
        </button>
        {CONFIG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              category === cat
                ? "bg-blue-500 text-white shadow-sm shadow-blue-200"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {CONFIG_CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Summary */}
      <div className="flex items-center gap-2">
        <Settings className="h-4 w-4 text-slate-400" />
        <p className="text-sm text-slate-500">
          {category
            ? `${groups[0]?.items.length ?? 0} cấu hình trong danh mục`
            : `Tổng ${totalConfigs} cấu hình`}
        </p>
      </div>

      {/* Table */}
      <AdminWmsConfigTable
        data={groups}
        isLoading={isLoading}
        onEdit={(config) => setEditConfig(config)}
      />

      {/* Edit Modal */}
      <AdminWmsConfigEditModal
        open={!!editConfig}
        onClose={() => setEditConfig(null)}
        config={editConfig}
      />
    </div>
  );
}
