"use client";

import { useEffect, useRef, useState } from "react";
import { UserPlus, Edit2 } from "lucide-react";
import { useUser } from "../hooks/useUser";
import { CreateUserRequest, UpdateUserRequest, UserRole, UserStatus } from "../types/user.type";
import { USER_ROLES, USER_ROLE_LABELS, USER_STATUSES, USER_STATUS_LABELS } from "../constants/user.constant";
import FormModal from "@/src/shared/components/ui/form-modal";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

// ─── Create form ──────────────────────────────────────────────────────────────

type CreateForm = CreateUserRequest & { confirmPassword: string };
type CreateError = Partial<Record<keyof CreateForm, string>>;

const INITIAL_CREATE: CreateForm = {
  fullName: "", email: "", phone: "", role: "CUSTOMER", password: "", confirmPassword: "",
};

function validateCreate(form: CreateForm): CreateError {
  const e: CreateError = {};
  if (!form.fullName.trim())     e.fullName        = "Họ tên không được để trống";
  if (!form.email.trim())        e.email           = "Email không được để trống";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email không hợp lệ";
  if (form.phone && !/^(0|\+84)[0-9]{8,10}$/.test(form.phone)) e.phone = "Số điện thoại không hợp lệ";
  if (!form.password)            e.password        = "Mật khẩu không được để trống";
  else if (form.password.length < 6) e.password    = "Mật khẩu phải ≥ 6 ký tự";
  if (form.password !== form.confirmPassword) e.confirmPassword = "Mật khẩu xác nhận không khớp";
  return e;
}

// ─── Update form ──────────────────────────────────────────────────────────────

type UpdateError = Partial<Record<keyof UpdateUserRequest, string>>;

function validateUpdate(form: UpdateUserRequest): UpdateError {
  const e: UpdateError = {};
  if (!form.fullName?.trim()) e.fullName = "Họ tên không được để trống";
  if (form.phone && !/^(0|\+84)[0-9]{8,10}$/.test(form.phone)) e.phone = "Số điện thoại không hợp lệ";
  return e;
}

// ─── Shared UI ────────────────────────────────────────────────────────────────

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

// ─── Modal ────────────────────────────────────────────────────────────────────

export default function AdminUserFormModal({ open, onClose, editId }: Props) {
  const { useCreate, useUpdate, useGetById } = useUser();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { data } = useGetById(editId ?? undefined);

  const isEdit    = !!editId;
  const isLoading = isCreating || isUpdating;
  const firstRef  = useRef<HTMLInputElement>(null);

  // Create state
  const [createForm, setCreateForm] = useState<CreateForm>(INITIAL_CREATE);
  const [createErrors, setCreateErrors] = useState<CreateError>({});

  // Update state
  const [updateForm, setUpdateForm] = useState<UpdateUserRequest>({});
  const [updateErrors, setUpdateErrors] = useState<UpdateError>({});

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setCreateForm(INITIAL_CREATE);
        setUpdateForm({});
        setCreateErrors({});
        setUpdateErrors({});
        setSubmitted(false);
      }, 200);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => firstRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (data?.data && isEdit) {
      const u = data.data;
      setUpdateForm({ fullName: u.fullName, phone: u.phone, role: u.role, status: u.status });
    }
  }, [data, isEdit]);

  useEffect(() => {
    if (!submitted) return;
    if (isEdit) setUpdateErrors(validateUpdate(updateForm));
    else        setCreateErrors(validateCreate(createForm));
  }, [createForm, updateForm, submitted, isEdit]);

  const handleSubmit = () => {
    setSubmitted(true);
    if (isEdit) {
      const errs = validateUpdate(updateForm);
      setUpdateErrors(errs);
      if (Object.keys(errs).length) return;
      update({ id: editId!, data: updateForm }, { onSuccess: onClose });
    } else {
      const errs = validateCreate(createForm);
      setCreateErrors(errs);
      if (Object.keys(errs).length) return;
      const { confirmPassword, ...payload } = createForm;
      create(payload, { onSuccess: onClose });
    }
  };

  const footer = (
    <>
      <button onClick={onClose} disabled={isLoading} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50">
        Huỷ
      </button>
      <button onClick={handleSubmit} disabled={isLoading} className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-60">
        {isLoading
          ? "Đang lưu..."
          : isEdit
            ? <><Edit2 className="h-4 w-4" />Cập nhật</>
            : <><UserPlus className="h-4 w-4" />Thêm người dùng</>
        }
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={isEdit ? "Chỉnh sửa người dùng" : "Thêm người dùng"}
      icon={isEdit ? <Edit2 className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
      footer={footer}
    >
      {isEdit ? (
        // ── Update form ──
        <>
          <Field label="Họ và tên" error={updateErrors.fullName}>
            <input
              ref={firstRef}
              placeholder="Nguyễn Văn A"
              className={cls(updateErrors.fullName)}
              value={updateForm.fullName ?? ""}
              onChange={(e) => setUpdateForm((p) => ({ ...p, fullName: e.target.value }))}
            />
          </Field>

          <Field label="Số điện thoại" error={updateErrors.phone}>
            <input
              placeholder="0901234567"
              className={cls(updateErrors.phone)}
              value={updateForm.phone ?? ""}
              onChange={(e) => setUpdateForm((p) => ({ ...p, phone: e.target.value }))}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Vai trò" error={updateErrors.role}>
              <select className={cls(updateErrors.role)} value={updateForm.role ?? ""} onChange={(e) => setUpdateForm((p) => ({ ...p, role: e.target.value as UserRole }))}>
                {USER_ROLES.map((r: UserRole) => <option key={r} value={r}>{USER_ROLE_LABELS[r]}</option>)}
              </select>
            </Field>
            <Field label="Trạng thái" error={updateErrors.status}>
              <select className={cls(updateErrors.status)} value={updateForm.status ?? ""} onChange={(e) => setUpdateForm((p) => ({ ...p, status: e.target.value as UserStatus }))}>
                {USER_STATUSES.map((s: UserStatus) => <option key={s} value={s}>{USER_STATUS_LABELS[s]}</option>)}
              </select>
            </Field>
          </div>

          {data?.data && (
            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500 space-y-1">
              <p>Email: <span className="font-medium text-slate-700">{data.data.email}</span></p>
              <p>ID: <span className="font-mono text-slate-700">{data.data.id}</span></p>
              <p>Xác minh:{" "}
                <span className={data.data.isEmailVerified ? "font-medium text-green-600" : "font-medium text-amber-600"}>
                  {data.data.isEmailVerified ? "✅ Đã xác minh" : "⏳ Chưa xác minh"}
                </span>
              </p>
            </div>
          )}
        </>
      ) : (
        // ── Create form ──
        <>
          <Field label="Họ và tên" error={createErrors.fullName}>
            <input
              ref={firstRef}
              placeholder="Nguyễn Văn A"
              className={cls(createErrors.fullName)}
              value={createForm.fullName}
              onChange={(e) => setCreateForm((p) => ({ ...p, fullName: e.target.value }))}
            />
          </Field>

          <Field label="Email" error={createErrors.email}>
            <input
              type="email"
              placeholder="email@example.com"
              className={cls(createErrors.email)}
              value={createForm.email}
              onChange={(e) => setCreateForm((p) => ({ ...p, email: e.target.value }))}
            />
          </Field>

          <Field label="Số điện thoại" error={createErrors.phone}>
            <input
              placeholder="0901234567"
              className={cls(createErrors.phone)}
              value={createForm.phone}
              onChange={(e) => setCreateForm((p) => ({ ...p, phone: e.target.value }))}
            />
          </Field>

          <Field label="Vai trò" error={createErrors.role}>
            <select className={cls(createErrors.role)} value={createForm.role} onChange={(e) => setCreateForm((p) => ({ ...p, role: e.target.value as UserRole }))}>
              {USER_ROLES.map((r: UserRole) => <option key={r} value={r}>{USER_ROLE_LABELS[r]}</option>)}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Mật khẩu" error={createErrors.password}>
              <input
                type="password"
                placeholder="••••••"
                className={cls(createErrors.password)}
                value={createForm.password}
                onChange={(e) => setCreateForm((p) => ({ ...p, password: e.target.value }))}
              />
            </Field>
            <Field label="Xác nhận mật khẩu" error={createErrors.confirmPassword}>
              <input
                type="password"
                placeholder="••••••"
                className={cls(createErrors.confirmPassword)}
                value={createForm.confirmPassword}
                onChange={(e) => setCreateForm((p) => ({ ...p, confirmPassword: e.target.value }))}
              />
            </Field>
          </div>
        </>
      )}
    </FormModal>
  );
}