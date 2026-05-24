"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Plus, Edit2 } from "lucide-react";
import { usePostOffice } from "../hooks/usePostOffice";
import {
  CreatePostOfficeRequest,
  PostOfficeStatus,
  UpdatePostOfficeRequest,
} from "../types/postOffice.type";
import FormModal from "@/src/shared/components/ui/form-modal";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

type Form = CreatePostOfficeRequest & { status?: PostOfficeStatus };
type FieldError = Partial<Record<keyof Form, string>>;

const INITIAL: Form = {
  code: "",
  name: "",
  address: "",
  province: "",
  district: "",
  phone: "",
  email: "",
  managerName: "",
};

const PROVINCES = ["TP.HCM", "Hà Nội", "Đà Nẵng", "Cần Thơ", "Hải Phòng", "Bình Dương", "Đồng Nai", "Khác"];

function validate(form: Form): FieldError {
  const e: FieldError = {};
  if (!form.code.trim())        e.code        = "Mã bưu cục không được để trống";
  if (!form.name.trim())        e.name        = "Tên bưu cục không được để trống";
  if (!form.address.trim())     e.address     = "Địa chỉ không được để trống";
  if (!form.province.trim())    e.province    = "Vui lòng chọn tỉnh/thành";
  if (!form.district.trim())    e.district    = "Quận/huyện không được để trống";
  if (!form.phone.trim())       e.phone       = "Số điện thoại không được để trống";
  else if (!/^(0|\+84)[0-9]{8,10}$/.test(form.phone)) e.phone = "Số điện thoại không hợp lệ";
  if (!form.email.trim())       e.email       = "Email không được để trống";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email không hợp lệ";
  if (!form.managerName.trim()) e.managerName = "Tên quản lý không được để trống";
  return e;
}

const cls = (err?: string) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
    err
      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 bg-slate-50 focus:border-blue-400 focus:ring-blue-100 hover:border-slate-300"
  }`;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function AdminPostOfficeFormModal({ open, onClose, editId }: Props) {
  const { useCreate, useUpdate, useGetById } = usePostOffice();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { data } = useGetById(editId ?? undefined);

  const [form, setForm] = useState<Form>(INITIAL);
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);
  const isLoading = isCreating || isUpdating;

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => { setForm(INITIAL); setErrors({}); setSubmitted(false); }, 200);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => firstRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (data?.data) setForm(data.data as Form);
  }, [data]);

  useEffect(() => {
    if (submitted) setErrors(validate(form));
  }, [form, submitted]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = () => {
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (editId) {
      update({ id: editId, data: form as UpdatePostOfficeRequest }, { onSuccess: onClose });
    } else {
      create(form, { onSuccess: onClose });
    }
  };

  const footer = (
    <>
      <button onClick={onClose} disabled={isLoading} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50">
        Huỷ
      </button>
      <button onClick={handleSubmit} disabled={isLoading} className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-60">
        {isLoading ? "Đang lưu..." : editId ? <><Edit2 className="h-4 w-4" />Cập nhật</> : <><Plus className="h-4 w-4" />Thêm mới</>}
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật bưu cục" : "Thêm bưu cục"}
      icon={editId ? <Edit2 className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
      footer={footer}
    >
      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Mã bưu cục" error={errors.code}>
          <input ref={firstRef} placeholder="VD: HCM001" className={cls(errors.code)} value={form.code} onChange={(e) => set("code", e.target.value)} />
        </Field>
        <Field label="Tỉnh / Thành phố" error={errors.province}>
          <select className={cls(errors.province)} value={form.province} onChange={(e) => set("province", e.target.value)}>
            <option value="">-- Chọn tỉnh/TP --</option>
            {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
      </div>

      {/* Name */}
      <Field label="Tên bưu cục" error={errors.name}>
        <input placeholder="VD: Bưu cục Quận 1" className={cls(errors.name)} value={form.name} onChange={(e) => set("name", e.target.value)} />
      </Field>

      {/* Address + District */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Địa chỉ" error={errors.address}>
          <input placeholder="Số nhà, tên đường" className={cls(errors.address)} value={form.address} onChange={(e) => set("address", e.target.value)} />
        </Field>
        <Field label="Quận / Huyện" error={errors.district}>
          <input placeholder="VD: Quận 1" className={cls(errors.district)} value={form.district} onChange={(e) => set("district", e.target.value)} />
        </Field>
      </div>

      {/* Phone + Email */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Số điện thoại" error={errors.phone}>
          <input placeholder="0901234567" className={cls(errors.phone)} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" placeholder="email@postoffice.vn" className={cls(errors.email)} value={form.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
      </div>

      {/* Manager */}
      <Field label="Tên quản lý" error={errors.managerName}>
        <input placeholder="Nguyễn Văn A" className={cls(errors.managerName)} value={form.managerName} onChange={(e) => set("managerName", e.target.value)} />
      </Field>

      {/* Status — chỉ hiện khi edit */}
      {editId && (
        <Field label="Trạng thái" error={errors.status}>
          <select className={cls(errors.status)} value={form.status ?? "ACTIVE"} onChange={(e) => set("status", e.target.value as PostOfficeStatus)}>
            <option value="ACTIVE">Hoạt động</option>
            <option value="INACTIVE">Ngừng hoạt động</option>
            <option value="MAINTENANCE">Đang bảo trì</option>
          </select>
        </Field>
      )}
    </FormModal>
  );
}