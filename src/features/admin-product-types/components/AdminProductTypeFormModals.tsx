"use client";

import { useEffect, useRef, useState } from "react";
import FormModal from "@/src/components/admin/FormModal";
import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";
import { CreateProductTypeRequest } from "../types/productType.type";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

type FieldError = Partial<Record<keyof CreateProductTypeRequest, string>>;

const INITIAL_FORM: CreateProductTypeRequest = {
  code: "",
  name: "",
  weightMin: 0,
  weightMax: 0,
};

function validate(form: CreateProductTypeRequest): FieldError {
  const errors: FieldError = {};
  if (!form.code.trim()) errors.code = "Mã loại sản phẩm không được để trống";
  if (!form.name.trim()) errors.name = "Tên loại sản phẩm không được để trống";
  if (form.weightMin < 0) errors.weightMin = "Trọng lượng tối thiểu phải ≥ 0";
  if (form.weightMax <= 0) errors.weightMax = "Trọng lượng tối đa phải > 0";
  if (form.weightMax <= form.weightMin)
    errors.weightMax = "Trọng lượng tối đa phải lớn hơn tối thiểu";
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
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs text-red-500">
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError: boolean) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition-all
   placeholder:text-slate-400 focus:ring-2
   ${
     hasError
       ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
       : "border-slate-200 bg-slate-50 focus:border-red-400 focus:ring-red-100 hover:border-slate-300"
   }`;

const EditIcon = (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const AddIcon = (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default function ProductTypeFormModal({ open, onClose, editId }: Props) {
  const { useCreate, useUpdate, useGetById } = useProductType();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { data } = useGetById(editId ?? undefined);

  const [form, setForm] = useState<CreateProductTypeRequest>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(INITIAL_FORM);
        setErrors({});
        setSubmitted(false);
      }, 200);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => firstInputRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (data?.data) setForm(data.data);
  }, [data]);

  useEffect(() => {
    if (submitted) setErrors(validate(form));
  }, [form, submitted]);

  const set = <K extends keyof CreateProductTypeRequest>(key: K, value: CreateProductTypeRequest[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editId) {
      update({ id: editId, data: form });
    } else {
      create(form);
    }
    onClose();
  };

  const footer = (
    <>
      <button
        onClick={onClose}
        disabled={isLoading}
        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
      >
        Huỷ
      </button>

      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-95 disabled:opacity-60"
      >
        {isLoading ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Đang lưu...
          </>
        ) : (
          <>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {editId ? "Cập nhật" : "Thêm mới"}
          </>
        )}
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật loại sản phẩm" : "Thêm loại sản phẩm"}
      icon={editId ? EditIcon : AddIcon}
      footer={footer}
    >
      <Field label="Mã loại sản phẩm" error={errors.code}>
        <input
          ref={firstInputRef}
          placeholder="VD: SP001"
          className={inputCls(!!errors.code)}
          value={form.code}
          onChange={(e) => set("code", e.target.value)}
        />
      </Field>

      <Field label="Tên loại sản phẩm" error={errors.name}>
        <input
          placeholder="VD: Điện tử"
          className={inputCls(!!errors.name)}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Trọng lượng tối thiểu (kg)" error={errors.weightMin}>
          <div className="relative">
            <input
              type="number"
              min={0}
              placeholder="0"
              className={inputCls(!!errors.weightMin) + " pr-10"}
              value={form.weightMin}
              onChange={(e) => set("weightMin", Number(e.target.value))}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
              kg
            </span>
          </div>
        </Field>

        <Field label="Trọng lượng tối đa (kg)" error={errors.weightMax}>
          <div className="relative">
            <input
              type="number"
              min={0}
              placeholder="0"
              className={inputCls(!!errors.weightMax) + " pr-10"}
              value={form.weightMax}
              onChange={(e) => set("weightMax", Number(e.target.value))}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
              kg
            </span>
          </div>
        </Field>
      </div>

      {/* Weight range preview */}
      {form.weightMin >= 0 && form.weightMax > form.weightMin && (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2.5 text-xs text-amber-700 ring-1 ring-amber-200">
          <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3a4 4 0 014 4H8a4 4 0 014-4zm7 5H5l-1 13h16L19 8zm-7 3a1 1 0 011 1v4a1 1 0 01-2 0v-4a1 1 0 011-1z" />
          </svg>
          Khoảng trọng lượng:{" "}
          <span className="font-semibold">
            {form.weightMin} – {form.weightMax} kg
          </span>
        </div>
      )}
    </FormModal>
  );
}