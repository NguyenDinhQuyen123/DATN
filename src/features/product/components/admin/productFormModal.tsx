"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FormModal from "@/src/shared/components/ui/form-modal";
import type { CreateProductRequest } from "@/src/features/product/types/product.type";
import type { ProductType } from "@/src/features/admin-product-types/types/productType.type";

import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { useProduct } from "@/src/features/product/hooks/useProduct";
import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

type FieldError = Partial<Record<keyof CreateProductRequest, string>>;

const INITIAL_FORM: CreateProductRequest = {
  productCode: "",
  productName: "",
  weightKg: 0,
  productTypeCode: "",
  userId: "",
};

function validate(form: CreateProductRequest): FieldError {
  const errors: FieldError = {};

  if (!form.productCode.trim())
    errors.productCode = "Mã sản phẩm không được để trống";

  if (!form.productName.trim())
    errors.productName = "Tên sản phẩm không được để trống";

  if (form.weightKg <= 0)
    errors.weightKg = "Trọng lượng phải lớn hơn 0";

  if (!form.productTypeCode.trim())
    errors.productTypeCode = "Loại sản phẩm không được để trống";

  return errors;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase text-slate-500">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

const inputCls = (hasError: boolean) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm outline-none
  ${
    hasError
      ? "border-red-300 bg-red-50"
      : "border-slate-200 bg-slate-50 focus:border-red-400"
  }`;

export default function ProductFormModal({
  open,
  onClose,
  editId,
}: Props) {
  const { data: profile } = useProfile();
  const { useGetById, useCreate, useUpdate } = useProduct();
  const { useGetAll } = useProductType();

  const { data: productTypes } = useGetAll();
  const { data: productDetail } = useGetById(editId ?? undefined);
  const { mutate: create } = useCreate();
  const { mutate: update } = useUpdate();

  const [form, setForm] = useState<CreateProductRequest>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(
    () => (submitted ? validate(form) : {}),
    [form, submitted]
  );

  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setForm(INITIAL_FORM);
      setSubmitted(false);
      return;
    }

    if (editId && productDetail?.data) {
      setForm({
        productCode: productDetail.data.productCode,
        productName: productDetail.data.productName,
        weightKg: productDetail.data.weightKg,
        productTypeCode: productDetail.data.productTypeCode,
        userId: profile?.id || "",
      });
    } else {
      setForm(INITIAL_FORM);
    }

    setTimeout(() => firstInputRef.current?.focus(), 100);
  }, [open, editId, productDetail, profile]);

  const set = <K extends keyof CreateProductRequest>(
    key: K,
    value: CreateProductRequest[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);

    const errs = validate(form);
    if (Object.keys(errs).length > 0) return;

    const payload: CreateProductRequest = {
      ...form,
      userId: profile?.id || "",
    };

    if (editId) {
      update({ id: editId, data: payload });
    } else {
      create(payload);
    }

    onClose();
  };

  const isEdit = !!editId;

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
    >
      {/* Mã sản phẩm */}
      <Field label="Mã sản phẩm" error={errors.productCode}>
        <input
          ref={firstInputRef}
          className={inputCls(!!errors.productCode)}
          value={form.productCode}
          onChange={(e) => set("productCode", e.target.value)}
        />
      </Field>

      {/* Tên sản phẩm */}
      <Field label="Tên sản phẩm" error={errors.productName}>
        <input
          className={inputCls(!!errors.productName)}
          value={form.productName}
          onChange={(e) => set("productName", e.target.value)}
        />
      </Field>

      {/* Trọng lượng */}
      <Field label="Trọng lượng (kg)" error={errors.weightKg}>
        <input
          type="number"
          className={inputCls(!!errors.weightKg)}
          value={form.weightKg}
          onChange={(e) => set("weightKg", Number(e.target.value))}
        />
      </Field>

      {/* Loại sản phẩm (NO ANY + TYPE SAFE) */}
      <Field label="Loại sản phẩm" error={errors.productTypeCode}>
        <select
          className={inputCls(!!errors.productTypeCode)}
          value={form.productTypeCode}
          onChange={(e) => set("productTypeCode", e.target.value)}
        >
          <option value="">-- Chọn loại sản phẩm --</option>

          {(productTypes?.data ?? []).map((type: ProductType) => (
            <option key={type.code} value={type.code}>
              {type.name}
            </option>
          ))}
        </select>
      </Field>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4">
        <button
          onClick={onClose}
          className="rounded-xl border px-4 py-2 text-sm"
        >
          Huỷ
        </button>

        <button
          onClick={handleSubmit}
          className="rounded-xl bg-blue-500 px-5 py-2 text-sm text-white"
        >
          {isEdit ? "Cập nhật" : "Thêm mới"}
        </button>
      </div>
    </FormModal>
  );
}