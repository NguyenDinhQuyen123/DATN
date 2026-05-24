"use client";

import { useState } from "react";

import { X } from "lucide-react";

import { useCreateProduct} from "../../hooks/useProduct";


import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { ProductForm } from "../../types/product.type";
import { useProductTypes } from "@/src/features/admin-product-types/hooks/useProductType";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateProductModal({
  open,
  onClose,
}: Props) {

  const [form, setForm] =useState<ProductForm>({
      productCode: "",
      productName: "",
      weightKg: 0,
      productTypeCode: "",
    });

  const {mutate,isPending} = useCreateProduct();

  const { data: productTypeData } = useProductTypes();

  const productTypes = productTypeData?.data || [];
  const selectedProductType = productTypes.find(
    (type) => type.code === form.productTypeCode
  );
  const { data: profileData } = useProfile();

  const handleCreate = () => {
    if (
      !form.productCode ||
      !form.productName ||
      !form.productTypeCode
    ) {
      alert(
        "Vui lòng nhập đầy đủ thông tin"
      );

      return;
    }
    mutate( { ...form, userId: String( profileData?.id|| ""),},
      {
        onSuccess: () => {
          onClose();

          setForm({
            productCode: "",
            productName: "",
            weightKg: 0,
            productTypeCode: "",
          });
        },
      }
    );
  };

  if (!open) return null;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Thêm sản phẩm
          </h2>

          <button
            onClick={onClose}
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* FORM */}
        <div className="grid grid-cols-2 gap-4">
          {/* PRODUCT CODE */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Mã sản phẩm
            </label>

            <input
              value={
                form.productCode
              }
              onChange={(e) =>
                setForm(
                  (prev) => ({
                    ...prev,
                    productCode:
                      e.target.value,
                  })
                )
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
              placeholder="FURN001"
            />
          </div>

          {/* PRODUCT NAME */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Tên sản phẩm
            </label>

            <input
              value={
                form.productName
              }
              onChange={(e) =>
                setForm(
                  (prev) => ({
                    ...prev,
                    productName:
                      e.target.value,
                  })
                )
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
              placeholder="Bàn học gỗ"
            />
          </div>

          {/* WEIGHT */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Trọng lượng (kg)
            </label>

            <input
              type="number"
              min={0}
              value={form.weightKg}
              onChange={(e) =>
                setForm(
                  (prev) => ({
                    ...prev,
                    weightKg:
                      Number(
                        e.target.value
                      ),
                  })
                )
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
            />
          </div>

         {/* PRODUCT TYPE */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Loại hàng
            </label>

            <select
              value={form.productTypeCode}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  productTypeCode: e.target.value,
                }))
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none transition focus:border-red-400"
            >
              <option value="">
                Chọn loại hàng
              </option>

              {productTypes.map((type) => (
                <option
                  key={type.id}
                  value={type.code}
                >
                  {type.name}
                </option>
              ))}
            </select>

            {selectedProductType && (
            <div className="mt-2 text-sm text-gray-600">
              KL cho phép: {" "}
              <span className="text-blue-600">
                {selectedProductType.weightMin}kg
              </span>
              {" "}-{" "}
              <span className=" text-blue-600">
                {selectedProductType.weightMax}kg
              </span>
            </div>
          )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-12 rounded-lg border border-gray-300 px-5 transition hover:bg-gray-100"
          >
            Huỷ
          </button>

          <button
            disabled={isPending}
            onClick={
              handleCreate
            }
            className="h-12 rounded-lg bg-red-500 px-5 text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending
              ? "Đang tạo..."
              : "Tạo sản phẩm"}
          </button>
        </div>
      </div>
    </div>
  );
}
