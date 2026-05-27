"use client";

import { Dispatch, RefObject, SetStateAction } from "react";
import {
  CreateShipmentDto,
  ShipmentStatus,
} from "../../../types/shipment.type";

import Field, { cls } from "../Field";
import { FieldError } from "../AdminShipmentFormModal";
import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";
import { ProductType } from "@/src/features/admin-product-types/types/productType.type";


type Form = CreateShipmentDto & {
  status?: ShipmentStatus;
};

type Props = {
  form: Form;
  errors: FieldError;
  firstRef: RefObject<HTMLInputElement | null>;
  setForm: Dispatch<SetStateAction<Form>>;
};

export default function ReceiverTab({
  form,
  errors,
  firstRef,
  setForm,
}: Props) {
  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const { useGetAll } = useProductType();

  const { data: productTypesData } = useGetAll();

  const productTypes: ProductType[] = productTypesData?.data ?? [];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-4 text-sm font-semibold text-gray-700">
          Thông tin kiện hàng
        </h3>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Tên sản phẩm">
            <input
              placeholder="Tên sản phẩm"
              className={cls()}
              value={form.productName ?? ""}
              onChange={(e) => set("productName", e.target.value)}
            />
          </Field>

          <Field label="Mã sản phẩm">
            <input
              placeholder="SP001"
              className={cls()}
              value={form.productCode ?? ""}
              onChange={(e) => set("productCode", e.target.value)}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Loại hàng hóa">
            <select
              className={cls()}
              value={form.productType ?? ""}
              onChange={(e) =>
                set("productType", e.target.value as ProductType["code"])
              }
            >
              <option value="">Chọn loại hàng hóa</option>

              {productTypes.map((item) => (
                <option key={item.id} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Số kiện">
            <input
              type="number"
              placeholder="1"
              className={cls()}
              value={form.packageCount ?? ""}
              onChange={(e) =>
                set(
                  "packageCount",
                  e.target.value
                    ? Number(e.target.value)
                    : undefined
                )
              }
            />
          </Field>
        </div>

      <Field label="Ảnh sản phẩm">
          <div className="space-y-3">
            <div className="flex overflow-hidden rounded-xl border border-gray-300 focus-within:ring-2 focus-within:ring-black">
              <input
                type="text"
                placeholder="https://example.com/image.jpg"
                className="flex-1 border-0 bg-transparent px-3 py-2 text-sm outline-none"
                value={form.productImageUrl ?? ""}
                onChange={(e) =>
                  set("productImageUrl", e.target.value || null)
                }
              />

              <label className="flex cursor-pointer items-center border-l bg-gray-100 px-4 text-sm font-medium hover:bg-gray-200">
                Chọn tệp

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (!file) return;

                    const previewUrl = URL.createObjectURL(file);

                    set("productImageUrl", previewUrl);
                  }}
                />
              </label>
            </div>

            {form.productImageUrl && (
              <img
                src={form.productImageUrl}
                alt="preview"
                className="h-32 w-32 rounded-lg border object-cover"
              />
            )}
          </div>
        </Field>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 mt-3">
          <Field label="Dài (cm)">
            <input
              type="number"
              placeholder="20"
              className={cls()}
              value={form.lengthCm ?? ""}
              onChange={(e) =>
                set(
                  "lengthCm",
                  e.target.value
                    ? Number(e.target.value)
                    : undefined
                )
              }
            />
          </Field>

          <Field label="Rộng (cm)">
            <input
              type="number"
              placeholder="15"
              className={cls()}
              value={form.widthCm ?? ""}
              onChange={(e) =>
                set(
                  "widthCm",
                  e.target.value
                    ? Number(e.target.value)
                    : undefined
                )
              }
            />
          </Field>

          <Field label="Cao (cm)">
            <input
              type="number"
              placeholder="10"
              className={cls()}
              value={form.heightCm ?? ""}
              onChange={(e) =>
                set(
                  "heightCm",
                  e.target.value
                    ? Number(e.target.value)
                    : undefined
                )
              }
            />
          </Field>

          <Field label="Khối lượng (kg)">
            <input
              type="number"
              placeholder="1.5"
              className={cls()}
              value={form.weightKg ?? ""}
              onChange={(e) =>
                set(
                  "weightKg",
                  e.target.value
                    ? Number(e.target.value)
                    : null
                )
              }
            />
          </Field>
        </div>
      </div>
    </div>
  );
}