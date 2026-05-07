"use client";

import { useEffect, useState } from "react";

type CargoType = "GOODS" | "DOCUMENT" | "FRESH";

type Props = {
  onChange?: (data: {
    weightKg: number;
    volumetricWeight: number;
    chargeableWeight: number;
    packageCount: number;
    cargoType: CargoType;

    productName: string;

    lengthCm: number;
    widthCm: number;
    heightCm: number;
  }) => void;
};

export default function PackageInfo({ onChange }: Props) {
  const [form, setForm] = useState({
    productName: "",
    packageCount: 1,
    cargoType: "GOODS" as CargoType,

    weightKg: "",
    lengthCm: "",
    widthCm: "",
    heightCm: "",
  });

  const num = (v: string) => Number(v) || 0;

  const volumetricWeight = (() => {
    const l = num(form.lengthCm);
    const w = num(form.widthCm);
    const h = num(form.heightCm);

    if (!l || !w || !h) return 0;
    return (l * w * h) / 5000;
  })();

  const chargeableWeight = Math.max(
    num(form.weightKg),
    volumetricWeight
  );

  useEffect(() => {
    onChange?.({
      weightKg: num(form.weightKg),
      volumetricWeight,
      chargeableWeight,
      packageCount: form.packageCount,
      cargoType: form.cargoType,

      productName: form.productName,

      lengthCm: num(form.lengthCm),
      widthCm: num(form.widthCm),
      heightCm: num(form.heightCm),
    });
  }, [form]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg space-y-5">

      <div className="border-b pb-3">
        <h1 className="font-bold text-xl text-red-500">
          4. Thông tin kiện hàng
        </h1>
      </div>

      {/* PRODUCT NAME */}
      <div>
        <label className="text-lg font-medium text-gray-600">
          Tên sản phẩm
        </label>
        <input
          className="input mt-1"
          placeholder="Fashion Clothes"
          value={form.productName}
          onChange={(e) =>
            setForm({ ...form, productName: e.target.value })
          }
        />
      </div>

      {/* PACKAGE COUNT + TYPE */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-lg font-medium text-gray-600">
            Số kiện
          </label>
          <input
            type="number"
            className="input mt-1"
            value={form.packageCount}
            onChange={(e) =>
              setForm({
                ...form,
                packageCount: Number(e.target.value),
              })
            }
          />
        </div>

        <div>
          <label className="text-lg font-medium text-gray-600">
            Loại hàng
          </label>
          <select
            className="input mt-1"
            value={form.cargoType}
            onChange={(e) =>
              setForm({
                ...form,
                cargoType: e.target.value as CargoType,
              })
            }
          >
            <option value="GOODS">Hàng hóa</option>
            <option value="DOCUMENT">Tài liệu</option>
            <option value="FRESH">Fresh</option>
          </select>
        </div>
      </div>

      {/* WEIGHT */}
      <div>
        <label className="text-lg font-medium text-gray-600">
          Trọng lượng thực (kg)
        </label>
        <input
          type="number"
          step="0.1"
          className="input mt-1"
          placeholder="2.5"
          value={form.weightKg}
          onChange={(e) =>
            setForm({ ...form, weightKg: e.target.value })
          }
        />
      </div>

      {/* DIMENSIONS */}
      <div>
        <label className="text-lg font-medium text-gray-600">
          Kích thước (cm)
        </label>

        <div className="grid grid-cols-3 gap-3 mt-1">
          <input
            type="number"
            className="input"
            placeholder="Dài"
            value={form.lengthCm}
            onChange={(e) =>
              setForm({ ...form, lengthCm: e.target.value })
            }
          />

          <input
            type="number"
            className="input"
            placeholder="Rộng"
            value={form.widthCm}
            onChange={(e) =>
              setForm({ ...form, widthCm: e.target.value })
            }
          />

          <input
            type="number"
            className="input"
            placeholder="Cao"
            value={form.heightCm}
            onChange={(e) =>
              setForm({ ...form, heightCm: e.target.value })
            }
          />
        </div>
      </div>

      {/* VOLUMETRIC WEIGHT */}
      <div className="bg-gray-50 p-4 rounded-xl">
        <p className="text-lg font-medium text-gray-600">
          Khối lượng quy đổi
        </p>
        <p className="text-sm font-bold text-red-500">
          {volumetricWeight.toFixed(2)} kg
        </p>
      </div>

      {/* FILE */}
      <div>
        <label className="text-lg font-medium text-gray-600">
          Hình ảnh / chứng từ
        </label>
        <input className="mt-2" type="file" />
      </div>
    </div>
  );
}