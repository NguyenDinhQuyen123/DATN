"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FormModal from "@/src/shared/components/ui/form-modal";
import type {
  CreatePostOfficeRequest,
  UpdatePostOfficeRequest,
} from "../types/postOffice.type";
import { usePostOffice } from "../hooks/usePostOffice";
import { useRegion } from "@/src/features/region/hooks/useRegion";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

type FormType = CreatePostOfficeRequest;
type FieldError = Partial<Record<keyof FormType, string>>;

const INITIAL_FORM: FormType = {
  name: "",
  code: "",
  description: "",
  province: "",
  address: "",
  phone: "",
  latitude: 0,
  longitude: 0,
  isActive: true,
};

function validate(form: FormType): FieldError {
  const errors: FieldError = {};
  if (!form.name.trim()) errors.name = "Tên bưu cục không được để trống";
  if (!form.code.trim()) errors.code = "Mã bưu cục không được để trống";
  if (!form.address.trim()) errors.address = "Địa chỉ không được để trống";
  if (!form.phone.trim()) errors.phone = "Số điện thoại không được để trống";
  if (!form.province.trim()) errors.province = "Tỉnh/Thành không được để trống";
  if (Number.isNaN(form.latitude)) errors.latitude = "Vĩ độ không hợp lệ";
  if (Number.isNaN(form.longitude)) errors.longitude = "Kinh độ không hợp lệ";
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

const inputCls = (err?: boolean) =>
  `w-full rounded-xl border px-4 py-2 text-sm outline-none transition
  ${
    err
      ? "border-red-300 bg-red-50"
      : "border-slate-200 bg-slate-50 focus:border-red-400"
  }`;

export default function PostOfficeFormModal({
  open,
  onClose,
  editId,
}: Props) {
  const { useGetById, useCreate, useUpdate } = usePostOffice();
  const {
    provinces,
    onSelectProvince,
    loadingProvinces,
  } = useRegion();

  const { data: existing } = useGetById(editId ?? undefined);
  const { mutateAsync: create, isPending: creating } = useCreate();
  const { mutateAsync: update, isPending: updating } = useUpdate();

  const isLoading = creating || updating;

  const [form, setForm] = useState<FormType>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(
    () => (submitted ? validate(form) : {}),
    [form, submitted]
  );

  const firstRef = useRef<HTMLInputElement>(null);
  const prevOpenRef = useRef<boolean>(open);

  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    if (!wasOpen && open) {
      setTimeout(() => firstRef.current?.focus(), 100);
    }

    if (wasOpen && !open) {
      setTimeout(() => {
        setForm(INITIAL_FORM);
        setSubmitted(false);
      }, 200);
    }
  }, [open]);

  useEffect(() => {
    if (!existing) return;

    setForm({
      name: existing.name,
      code: existing.code,
      description: existing.description ?? "",
      province: existing.province,
      address: existing.address,
      phone: existing.phone,
      latitude: existing.latitude,
      longitude: existing.longitude,
      isActive: existing.isActive,
    });
  }, [existing]);

  const set = <K extends keyof FormType>(key: K, value: FormType[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    if (Object.keys(validate(form)).length > 0) return;

    try {
      if (editId) {
        await update({
          id: editId,
          data: form as UpdatePostOfficeRequest,
        });
      } else {
        await create(form);
      }
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật bưu cục" : "Thêm bưu cục"}
      footer={
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="rounded-xl border px-4 py-2 text-sm"
          >
            Huỷ
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="rounded-xl bg-blue-500 px-5 py-2 text-sm text-white"
          >
            {isLoading ? "Đang lưu..." : editId ? "Cập nhật" : "Thêm mới"}
          </button>
        </div>
      }
    >
      {/* NAME */}
      <Field label="Tên bưu cục" error={errors.name}>
        <input
          ref={firstRef}
          className={inputCls(!!errors.name)}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
        />
      </Field>

      {/* CODE */}
      <Field label="Mã bưu cục" error={errors.code}>
        <input
          className={inputCls(!!errors.code)}
          value={form.code}
          onChange={(e) => set("code", e.target.value)}
        />
      </Field>
       <Field label="Mô tả" error={errors.description}>
        <input
          className={inputCls(!!errors.description)}
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </Field>

      {/* PROVINCE (NEW) */}
      <Field label="Tỉnh/Thành" error={errors.province}>
        <select
          className={inputCls(!!errors.province)}
          value={
            provinces.find((p) => p.name === form.province)?.code || ""
          }
          onChange={(e) => {
            const code = e.target.value;
            const selected = provinces.find((p) => p.code === code);

            if (!selected) return;

            set("province", selected.name);
            onSelectProvince(code);
          }}
          disabled={loadingProvinces}
        >
          <option value="">-- Chọn tỉnh/thành --</option>
          {provinces.map((p) => (
            <option key={p.code} value={p.code}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>

      {/* ADDRESS */}
      <Field label="Địa chỉ" error={errors.address}>
        <input
          className={inputCls(!!errors.address)}
          value={form.address}
          onChange={(e) => set("address", e.target.value)}
        />
      </Field>

      {/* PHONE */}
      <Field label="Số điện thoại" error={errors.phone}>
        <input
          className={inputCls(!!errors.phone)}
          value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>

      {/* LAT/LNG */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Latitude" error={errors.latitude}>
          <input
            type="number"
            className={inputCls(!!errors.latitude)}
            value={form.latitude}
            onChange={(e) => set("latitude", Number(e.target.value) || 0)}
          />
        </Field>

        <Field label="Longitude" error={errors.longitude}>
          <input
            type="number"
            className={inputCls(!!errors.longitude)}
            value={form.longitude}
            onChange={(e) => set("longitude", Number(e.target.value) || 0)}
          />
        </Field>
      </div>

      {/* ACTIVE */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={(e) => set("isActive", e.target.checked)}
        />
        <span className="text-sm">Hoạt động</span>
      </div>
    </FormModal>
  );
}