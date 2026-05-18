
"use client";

import { useEffect, useState } from "react";

import { X } from "lucide-react";

import { useProduct } from "../../hooks/useProduct";
import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateProductModal({
  open,
  onClose,
}: Props) {
  const [form, setForm] = useState({
    productCode: "",
    productName: "",
    weightKg: 0,
    productTypeCode: "",
    userId: "",
  });

  const { useCreate } = useProduct();

  const { mutate, isPending } =
    useCreate();

  const {
    useGetAll: useGetAllProductTypes,
  } = useProductType();

  const { data: productTypeData } =
    useGetAllProductTypes({
      page: 1,
      pageSize: 100,
    });

  const productTypes =
    productTypeData?.data || [];

  const { data: profileData } =
    useProfile();

  useEffect(() => {
    if (profileData?.id) {
      setForm((prev) => ({
        ...prev,
        userId:
          profileData.id,
      }));
    }
  }, [profileData]);

  const handleCreate = () => {
    mutate(form, {
      onSuccess: () => {
        onClose();

        setForm({
          productCode: "",
          productName: "",
          weightKg: 0,
          productTypeCode: "",
          userId:
            profileData?.id ||
            "",
        });
      },
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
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

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Mã sản phẩm
            </label>

            <input
              value={form.productCode}
              onChange={(e) =>
                setForm({
                  ...form,
                  productCode:
                    e.target.value,
                })
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
              placeholder="FURN001"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Tên sản phẩm
            </label>

            <input
              value={form.productName}
              onChange={(e) =>
                setForm({
                  ...form,
                  productName:
                    e.target.value,
                })
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
              placeholder="Bàn học gỗ"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Trọng lượng (kg)
            </label>

            <input
              type="number"
              value={form.weightKg}
              onChange={(e) =>
                setForm({
                  ...form,
                  weightKg: Number(
                    e.target.value
                  ),
                })
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Loại hàng
            </label>

            <select
              value={
                form.productTypeCode
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  productTypeCode:
                    e.target.value,
                })
              }
              className="h-12 w-full rounded-lg border border-gray-300 px-4 outline-none focus:border-red-400"
            >
              <option value="">
                Chọn loại hàng
              </option>

              {productTypes.map(
                (type) => (
                  <option
                    key={type.id}
                    value={type.code}
                  >
                    {type.name}
                  </option>
                )
              )}
            </select>
          </div>
         
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-12 rounded-lg border border-gray-300 px-5"
          >
            Huỷ
          </button>

          <button
            disabled={isPending}
            onClick={handleCreate}
            className="h-12 rounded-lg bg-red-500 px-5 text-white transition hover:bg-red-600 disabled:opacity-50"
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