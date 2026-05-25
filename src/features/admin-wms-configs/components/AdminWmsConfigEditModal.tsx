"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useWmsConfig } from "../hooks/useWmsConfig";
import { WmsConfig } from "../types/config.type";
import { CONFIG_CATEGORY_LABELS } from "../constants/config.constant";

interface Props {
  open: boolean;
  onClose: () => void;
  config: WmsConfig | null;
}

export default function AdminWmsConfigEditModal({ open, onClose, config }: Props) {
  const { useUpdate } = useWmsConfig();
  const { mutate, isPending, reset } = useUpdate();

  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (config) {
      setValue(config.value);
      setError("");
    }
  }, [config]);

  const isBool = config?.value === "true" || config?.value === "false";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    if (value.trim() === "") {
      setError("Giá trị không được để trống.");
      return;
    }
    setError("");
    mutate(
      { key: config.key, data: { newValue: value.trim() } },
      {
        onSuccess: () => {
          reset();
          setValue("");
          onClose();
        },
      }
    );
  };

  const handleClose = () => {
    reset();
    setValue("");
    setError("");
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Sửa cấu hình</h2>
            <p className="mt-0.5 text-sm text-slate-500">{CONFIG_CATEGORY_LABELS[config?.category ?? "SystemSettings"]}</p>
          </div>
          <button
            onClick={handleClose}
            className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="px-6 py-5">
          {/* Key */}
          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Key</label>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-sm text-slate-600">
              {config?.key}
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Mô tả</label>
            <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600">
              {config?.description}
            </p>
          </div>

          {/* Value */}
          <div className="mb-1">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Giá trị</label>
            {isBool ? (
              <div className="flex gap-4">
                {["true", "false"].map((v) => (
                  <label key={v} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 transition-colors has-[:checked]:border-blue-400 has-[:checked]:bg-blue-50">
                    <input
                      type="radio"
                      name="bool-value"
                      value={v}
                      checked={value === v}
                      onChange={() => setValue(v)}
                      className="accent-blue-500"
                    />
                    <span className="text-sm font-medium text-slate-700">{v === "true" ? "Bật" : "Tắt"}</span>
                  </label>
                ))}
              </div>
            ) : (
              <input
                type="text"
                value={value}
                onChange={(e) => { setValue(e.target.value); setError(""); }}
                className={`w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 focus:ring-blue-100 ${
                  error ? "border-red-300 focus:border-red-400" : "border-slate-200 focus:border-blue-400"
                }`}
                placeholder="Nhập giá trị mới"
              />
            )}
            {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-5">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
            >
              Huỷ
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition-all hover:bg-blue-600 active:scale-95 disabled:opacity-60"
            >
              {isPending ? "Đang lưu…" : "Lưu thay đổi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
