"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { Check, ChevronDown, ImagePlus, Plus, X } from "lucide-react";
import { useProducts } from "@/src/features/product/hooks/useProduct";
import type { Product } from "@/src/features/product/types/product.type";
import { PackageForm } from "../../../types/shipment.type";
import { ProductType } from "@/src/features/admin-product-types/types/productType.type";
import { useProductType } from "../../../hooks/useProductType";

type Props = {
  onChange?: (data: PackageForm) => void;
};

export default function PackageProductInfo({ onChange }: Props) {
  
    const { useGetAll } = useProductType();

  const { data: productTypeRes } = useGetAll();
  const { data: productRes } = useProducts();

  const productTypes: ProductType[] = useMemo(
    () => productTypeRes?.data ?? [],
    [productTypeRes?.data]
  );

  const products: Product[] = useMemo(() => {
    const data = productRes?.data;
    if (!data) return [];
    return Array.isArray(data) ? (data as Product[]) : [];
  }, [productRes?.data]);

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [lockedProductType, setLockedProductType] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<PackageForm>({
    productName: "",
    productType: "",
    productCode: null,
    productImageUrl: null,
    packageCount: 1,
    lengthCm: 0,
    widthCm: 0,
    heightCm: 0,
    weightKg: 0,
  });

  useEffect(() => {
    onChange?.(form);
  }, [form, onChange]);

  // Close picker on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowProductPicker(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectProduct = (product: Product) => {
    setForm((prev) => ({
      ...prev,
      productCode: product.productCode ?? null,
      productName: product.productName ?? "",
      weightKg: product.weightKg ?? 0,
      productType: product.productTypeCode ?? "",
    }));
    setLockedProductType(!!product.productTypeCode);
    setShowProductPicker(false);
  };

  const handleChange = <K extends keyof PackageForm>(
    key: K,
    value: PackageForm[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    handleChange("productImageUrl", imageUrl);
  };

  const volumetricWeight = useMemo(() => {
    const { lengthCm, widthCm, heightCm } = form;
    if (!lengthCm || !widthCm || !heightCm) return 0;
    return (lengthCm * widthCm * heightCm) / 5000;
  }, [form.lengthCm, form.widthCm, form.heightCm]);

  const chargeableWeight = useMemo(() => {
    return Math.max(form.weightKg || 0, volumetricWeight);
  }, [form.weightKg, volumetricWeight]);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-2xl text-red-500">3. Sản phẩm</h2>

        {/* PRODUCT PICKER BUTTON */}
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={() => setShowProductPicker((prev) => !prev)}
            className="flex items-center gap-2 border border-emerald-400 text-emerald-500 px-5 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition"
          >
            <Plus size={18} />
            <span>Sản phẩm sẵn có</span>
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${showProductPicker ? "rotate-180" : ""}`}
            />
          </button>

          {/* DROPDOWN PICKER */}
          {showProductPicker && (
            <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
              {/* List */}
              <ul className="max-h-60 overflow-y-auto divide-y divide-gray-50">
                {products.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-gray-400">
                    Không có sản phẩm
                  </li>
                ) : (
                  products.map((product: Product) => {
                    const isSelected = form.productCode === product.productCode;
                    return (
                      <li
                        key={product.productCode}
                        onClick={() => handleSelectProduct(product)}
                        className={`flex items-center justify-between gap-3 px-4 py-3 cursor-pointer hover:bg-emerald-50 transition ${
                          isSelected ? "bg-emerald-50" : ""
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {product.productName}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {product.productCode}
                            {product.weightKg != null && (
                              <span className="ml-2">· {product.weightKg} kg</span>
                            )}
                          </p>
                        </div>
                        {isSelected && (
                          <Check size={16} className="text-emerald-500 shrink-0" />
                        )}
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* TOP INFO */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* PRODUCT IMAGE */}
        <div className="shrink-0">
          <label className="text-sm font-medium text-gray-700 block mb-3">
            Hình ảnh sản phẩm
          </label>

          <label className="group relative w-48 h-48 rounded-3xl border-2 border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-white flex items-center justify-center overflow-hidden cursor-pointer hover:border-red-400 transition-all duration-300 shadow-sm">
            {previewImage ? (
              <>
                <img
                  src={previewImage}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white">
                  <ImagePlus size={28} />
                  <span className="text-sm mt-2 font-medium">Đổi ảnh</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-gray-500">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-sm border border-gray-200 flex items-center justify-center">
                  <ImagePlus size={34} />
                </div>
                <span className="mt-4 text-sm font-medium">Tải ảnh sản phẩm</span>
                <span className="text-xs text-gray-400 mt-1">PNG, JPG</span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* PRODUCT INFO */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* PRODUCT CODE */}
          <div>
            <label className="text-sm font-medium text-gray-700">Mã sản phẩm</label>
            <input
              className="w-full mt-2 h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition"
              placeholder="VD: SP001"
              value={form.productCode ?? ""}
              onChange={(e) => handleChange("productCode", e.target.value)}
            />
          </div>

          {/* PRODUCT NAME */}
          <div>
            <label className="text-sm font-medium text-gray-700">Tên sản phẩm</label>
            <input
              className="w-full mt-2 h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition"
              placeholder="Nhập tên sản phẩm"
              value={form.productName}
              onChange={(e) => handleChange("productName", e.target.value)}
            />
          </div>

          {/* PRODUCT TYPE */}
          <div className="md:col-span-2">
            <label className="text-sm font-medium text-gray-700">Loại sản phẩm</label>
            {lockedProductType ? (
              <div className="w-full mt-2 h-12 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 flex items-center justify-between">
                <span className="text-sm text-emerald-700 font-medium">
                  {productTypes.find((t) => t.code === form.productType)?.name ?? form.productType}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLockedProductType(false);
                    handleChange("productType", "");
                  }}
                >
                  <X size={15} className="text-emerald-400 hover:text-red-400 transition" />
                </button>
              </div>
            ) : (
              <select
                className="w-full mt-2 h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
                value={form.productType}
                onChange={(e) => handleChange("productType", e.target.value)}
              >
                <option value="">-- Chọn loại sản phẩm --</option>
                {productTypes.map((type) => (
                  <option key={type.code} value={type.code}>
                    {type.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* PACKAGE INFO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* PACKAGE COUNT */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <label className="text-sm font-medium text-gray-700">Số kiện hàng</label>
          <input
            type="number"
            className="w-full mt-3 h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
            value={form.packageCount}
            onChange={(e) => handleChange("packageCount", Number(e.target.value))}
          />
        </div>

        {/* WEIGHT */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
          <label className="text-sm font-medium text-gray-700">Trọng lượng (kg)</label>
          <input
            type="number"
            className="w-full mt-3 h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
            value={form.weightKg}
            onChange={(e) => handleChange("weightKg", Number(e.target.value))}
          />
        </div>
      </div>

      {/* DIMENSIONS */}
      <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold text-gray-700">
            Kích thước kiện hàng (cm)
          </label>
          <span className="text-xs text-gray-400">Dài × Rộng × Cao</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <input
            type="number"
            className="h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
            placeholder="Chiều dài"
            value={form.lengthCm || ""}
            onChange={(e) => handleChange("lengthCm", Number(e.target.value))}
          />
          <input
            type="number"
            className="w-full h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
            placeholder="Chiều rộng"
            value={form.widthCm || ""}
            onChange={(e) => handleChange("widthCm", Number(e.target.value))}
          />
          <input
            type="number"
            className="h-12 rounded-2xl border border-gray-200 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 transition bg-white"
            placeholder="Chiều cao"
            value={form.heightCm || ""}
            onChange={(e) => handleChange("heightCm", Number(e.target.value))}
          />
        </div>
      </div>

      {/* RESULT */}
      <div className="rounded-xl bg-white p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-sm text-gray-500">Khối lượng quy đổi</p>
            <h3 className="text-sm text-gray-800 mt-1">
              {volumetricWeight.toFixed(2)} kg
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}