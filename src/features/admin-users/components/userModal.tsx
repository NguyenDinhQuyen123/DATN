"use client";

import { useMemo, useState } from "react";
import FormModal from "@/src/shared/components/ui/form-modal";

import {
  CreateUserRequest,
  CustomerType,
  UpdateUserRequest,
  User,
  UserRole,
} from "../types/user.type";

import {
  useCreateUser,
  useUpdateUser,
  useUpdateBusinessCustomer,
  useUpdateIndividualCustomer,
  useUpdateStaff,
  useUpdateDeliveryStaff,
} from "../hooks/useUser";

type Props = {
  open: boolean;
  onClose: () => void;
  editUser: User | null;
};

type FormType = CreateUserRequest & {
  confirmPassword: string;
  // business extra
  companyName?: string | null;
  taxCode?: string | null;
  // staff extra
  position?: string | null;
  department?: string | null;
  // delivery extra
  vehicleType?: string | null;
  licenseNumber?: string | null;
};

type FieldError = Partial<Record<keyof FormType, string>>;

const INITIAL_FORM: FormType = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  role: "USER",
  customerType: "INDIVIDUAL",

  address: "",
  customerRegionProvince: "",
  customerRegionWard: "",

  storeName: null,
  introduceCode: null,
  citizenId: null,
  dateOfBirth: null,
  nationality: null,
  taxId: null,
  businessLicense: null,
  businessRegistrationDate: null,
  contactPerson: null,
  contactPersonPhone: null,
  postOfficeId: null,

  companyName: null,
  taxCode: null,
  position: null,
  department: null,
  vehicleType: null,
  licenseNumber: null,
};

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "USER", label: "USER" },
  { value: "ADMIN", label: "ADMIN" },
  { value: "STAFF", label: "STAFF" },
  { value: "DELIVERY", label: "DELIVERY" },
];

const CUSTOMER_TYPE_OPTIONS = [
  { value: "INDIVIDUAL", label: "Cá nhân" },
  { value: "BUSINESS", label: "Doanh nghiệp" },
];

// ─── Validate theo mode ───────────────────────────────────────────────────────

function validateCreate(form: FormType): FieldError {
  const errors: FieldError = {};

  if (!form.fullName.trim()) errors.fullName = "Họ tên không được để trống";
  if (!form.email.trim()) errors.email = "Email không được để trống";
  if (!form.phone.trim()) errors.phone = "Số điện thoại không được để trống";
  if (!form.address.trim()) errors.address = "Địa chỉ không được để trống";
  if (!form.customerRegionProvince)
    errors.customerRegionProvince = "Tỉnh/thành không được để trống";
  if (!form.customerRegionWard)
    errors.customerRegionWard = "Phường/xã không được để trống";
  if (!form.password.trim()) errors.password = "Mật khẩu không được để trống";
  if (!form.confirmPassword.trim()) {
    errors.confirmPassword = "Vui lòng xác nhận mật khẩu";
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = "Mật khẩu không khớp";
  }

  return errors;
}

function validateEdit(
  form: FormType,
  profileType: User["profileType"]
): FieldError {
  const errors: FieldError = {};

  // ── Validate chung: luôn kiểm tra khi edit ──
  if (!form.fullName.trim()) errors.fullName = "Họ tên không được để trống";
  if (!form.email.trim()) errors.email = "Email không được để trống";
  if (!form.phone.trim()) errors.phone = "Số điện thoại không được để trống";
  if (!form.address.trim()) errors.address = "Địa chỉ không được để trống";

  // ── Validate đặc thù theo profileType ──
  // (hiện tại không có field bắt buộc thêm cho từng loại)

  return errors;
}

// ─── Extended User types (fields bổ sung chưa có trong User base) ────────────

interface BusinessUser extends User {
  profileType: "business-customer";
  companyName?: string | null;
  taxCode?: string | null;
}

interface StaffUser extends User {
  profileType: "staff";
  position?: string | null;
  department?: string | null;
}

interface DeliveryUser extends User {
  profileType: "delivery-staff";
  vehicleType?: string | null;
  licenseNumber?: string | null;
}

type ExtendedUser = BusinessUser | StaffUser | DeliveryUser | User;

function asBusinessUser(u: User): u is BusinessUser {
  return u.profileType === "business-customer";
}
function asStaffUser(u: User): u is StaffUser {
  return u.profileType === "staff";
}
function asDeliveryUser(u: User): u is DeliveryUser {
  return u.profileType === "delivery-staff";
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
      : "border-slate-200 bg-slate-50 focus:border-blue-400"
  }`;

// ─── Inner component ──────────────────────────────────────────────────────────

function UserFormModalInner({ onClose, editUser }: Omit<Props, "open">) {
  const { mutateAsync: create, isPending: creating } = useCreateUser();
  const { mutateAsync: updateUser, isPending: updatingUser } = useUpdateUser();
  const { mutateAsync: updateIndividual, isPending: updatingIndividual } =
    useUpdateIndividualCustomer();
  const { mutateAsync: updateBusiness, isPending: updatingBusiness } =
    useUpdateBusinessCustomer();
  const { mutateAsync: updateStaff, isPending: updatingStaff } =
    useUpdateStaff();
  const { mutateAsync: updateDelivery, isPending: updatingDelivery } =
    useUpdateDeliveryStaff();

  const isLoading =
    creating ||
    updatingUser ||
    updatingIndividual ||
    updatingBusiness ||
    updatingStaff ||
    updatingDelivery;

  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<FormType>(() =>
    editUser
      ? {
          fullName: editUser.fullName,
          email: editUser.email ?? "",
          phone: editUser.phone,
          password: "",
          confirmPassword: "",
          role: (editUser.roles?.[0] as UserRole) ?? "USER",
          customerType: editUser.customerType,
          address: editUser.address ?? "",
          customerRegionProvince: editUser.customerRegionProvince ?? "",
          customerRegionWard: editUser.customerRegionWard ?? "",
          storeName: editUser.storeName ?? null,
          introduceCode: editUser.introduceCode ?? null,
          citizenId: editUser.citizenId ?? null,
          dateOfBirth: editUser.dateOfBirth ?? null,
          nationality: editUser.nationality ?? null,
          taxId: null,
          businessLicense: null,
          businessRegistrationDate: null,
          contactPerson: null,
          contactPersonPhone: null,
          postOfficeId: null,

          companyName: asBusinessUser(editUser) ? (editUser.companyName ?? null) : null,
          taxCode: asBusinessUser(editUser) ? (editUser.taxCode ?? null) : null,
          position: asStaffUser(editUser) ? (editUser.position ?? null) : null,
          department: asStaffUser(editUser) ? (editUser.department ?? null) : null,
          vehicleType: asDeliveryUser(editUser) ? (editUser.vehicleType ?? null) : null,
          licenseNumber: asDeliveryUser(editUser) ? (editUser.licenseNumber ?? null) : null,
        }
      : INITIAL_FORM
  );

  const errors = useMemo(() => {
    if (!submitted) return {};
    if (!editUser) return validateCreate(form);
    return validateEdit(form, editUser.profileType);
  }, [form, submitted, editUser]);

  const set = <K extends keyof FormType>(key: K, value: FormType[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    setSubmitted(true);

    const errs = editUser
      ? validateEdit(form, editUser.profileType)
      : validateCreate(form);

    if (Object.keys(errs).length > 0) return;

    try {
      if (!editUser) {
        await create(form);
        onClose();
        return;
      }

      switch (editUser.profileType) {
        case "individual-customer":
          await Promise.all([
            updateUser({
              id: editUser.id,
              data: { email: form.email, phone: form.phone, role: form.role },
            }),
            updateIndividual({
              id: editUser.id,
              data: { fullName: form.fullName, address: form.address },
            }),
          ]);
          break;

        case "business-customer":
          await Promise.all([
            updateUser({
              id: editUser.id,
              data: { email: form.email, phone: form.phone, role: form.role },
            }),
            updateBusiness({
              id: editUser.id,
              data: {
                address: form.address,
                companyName: form.companyName ?? undefined,
                taxCode: form.taxCode ?? undefined,
              },
            }),
          ]);
          break;

        case "staff":
          await Promise.all([
            updateUser({
              id: editUser.id,
              data: { email: form.email, phone: form.phone, role: form.role },
            }),
            updateStaff({
              id: editUser.id,
              data: {
                postion: form.position ?? undefined, // typo kept to match UpdateStaffRequest
                department: form.department ?? undefined,
              },
            }),
          ]);
          break;

        case "delivery-staff":
          await Promise.all([
            updateUser({
              id: editUser.id,
              data: { email: form.email, phone: form.phone, role: form.role },
            }),
            updateDelivery({
              id: editUser.id,
              data: {
                vehicleType: form.vehicleType ?? undefined,
                licenseNumber: form.licenseNumber ?? undefined,
              },
            }),
          ]);
          break;

        default:
          await updateUser({
            id: editUser.id,
            data: { email: form.email, phone: form.phone, role: form.role },
          });
      }

      onClose();
    } catch (err) {
      console.error("Submit failed", err);
    }
  };


  const renderEditFields = () => {
    if (!editUser) return null;

    const commonFields = (
      <>
        <Field label="Họ và tên" error={errors.fullName}>
          <input
            className={inputCls(!!errors.fullName)}
            value={form.fullName}
            onChange={(e) => set("fullName", e.target.value)}
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            className={inputCls(!!errors.email)}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </Field>

        <Field label="Số điện thoại" error={errors.phone}>
          <input
            className={inputCls(!!errors.phone)}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </Field>

        <Field label="Địa chỉ" error={errors.address}>
          <input
            className={inputCls(!!errors.address)}
            value={form.address}
            onChange={(e) => set("address", e.target.value)}
          />
        </Field>

        <Field label="Vai trò">
          <select
            className={inputCls()}
            value={form.role}
            onChange={(e) => set("role", e.target.value as UserRole)}
          >
            {ROLE_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </Field>
      </>
    );

    const extraFields = () => {
      switch (editUser.profileType) {
        case "individual-customer":
          return null;

        case "business-customer":
          return (
            <>
              <Field label="Tên công ty" error={errors.companyName}>
                <input
                  className={inputCls(!!errors.companyName)}
                  value={form.companyName ?? ""}
                  onChange={(e) => set("companyName", e.target.value)}
                />
              </Field>

              <Field label="Mã số thuế" error={errors.taxCode}>
                <input
                  className={inputCls(!!errors.taxCode)}
                  value={form.taxCode ?? ""}
                  onChange={(e) => set("taxCode", e.target.value)}
                />
              </Field>
            </>
          );

        case "staff":
          return (
            <>
              <Field label="Chức vụ" error={errors.position}>
                <input
                  className={inputCls(!!errors.position)}
                  value={form.position ?? ""}
                  onChange={(e) => set("position", e.target.value)}
                />
              </Field>

              <Field label="Phòng ban" error={errors.department}>
                <input
                  className={inputCls(!!errors.department)}
                  value={form.department ?? ""}
                  onChange={(e) => set("department", e.target.value)}
                />
              </Field>
            </>
          );

        case "delivery-staff":
          return (
            <>
              <Field label="Loại phương tiện" error={errors.vehicleType}>
                <input
                  className={inputCls(!!errors.vehicleType)}
                  value={form.vehicleType ?? ""}
                  onChange={(e) => set("vehicleType", e.target.value)}
                />
              </Field>

              <Field label="Biển số xe" error={errors.licenseNumber}>
                <input
                  className={inputCls(!!errors.licenseNumber)}
                  value={form.licenseNumber ?? ""}
                  onChange={(e) => set("licenseNumber", e.target.value)}
                />
              </Field>
            </>
          );

        default:
          return null;
      }
    };

    return (
      <>
        {commonFields}
        {extraFields()}
      </>
    );
  };

  const renderCreateFields = () => (
    <>
      <Field label="Họ và tên" error={errors.fullName}>
        <input
          className={inputCls(!!errors.fullName)}
          value={form.fullName}
          onChange={(e) => set("fullName", e.target.value)}
        />
      </Field>

      <Field label="Email" error={errors.email}>
        <input
          className={inputCls(!!errors.email)}
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </Field>

      <Field label="Số điện thoại" error={errors.phone}>
        <input
          className={inputCls(!!errors.phone)}
          value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>

      <Field label="Địa chỉ" error={errors.address}>
        <input
          className={inputCls(!!errors.address)}
          value={form.address}
          onChange={(e) => set("address", e.target.value)}
        />
      </Field>

      <Field label="Tỉnh / Thành" error={errors.customerRegionProvince}>
        <input
          className={inputCls(!!errors.customerRegionProvince)}
          value={form.customerRegionProvince}
          onChange={(e) => set("customerRegionProvince", e.target.value)}
        />
      </Field>

      <Field label="Phường / Xã" error={errors.customerRegionWard}>
        <input
          className={inputCls(!!errors.customerRegionWard)}
          value={form.customerRegionWard}
          onChange={(e) => set("customerRegionWard", e.target.value)}
        />
      </Field>

      <Field label="Mật khẩu" error={errors.password}>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className={inputCls(!!errors.password)}
            value={form.password}
            onChange={(e) => set("password", e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
          >
            {showPassword ? "Ẩn" : "Hiện"}
          </button>
        </div>
      </Field>

      <Field label="Xác nhận mật khẩu" error={errors.confirmPassword}>
        <input
          type={showPassword ? "text" : "password"}
          className={inputCls(!!errors.confirmPassword)}
          value={form.confirmPassword}
          onChange={(e) => set("confirmPassword", e.target.value)}
        />
      </Field>

      <Field label="Vai trò">
        <select
          className={inputCls()}
          value={form.role}
          onChange={(e) => set("role", e.target.value as UserRole)}
        >
          {ROLE_OPTIONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Loại khách hàng">
        <select
          className={inputCls()}
          value={form.customerType}
          onChange={(e) =>
            set("customerType", e.target.value as CustomerType)
          }
        >
          {CUSTOMER_TYPE_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      </Field>
    </>
  );

  const footer = (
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
        className="rounded-xl bg-blue-500 px-5 py-2 text-sm text-white disabled:opacity-60"
      >
        {isLoading ? "Đang lưu..." : editUser ? "Cập nhật" : "Thêm mới"}
      </button>
    </div>
  );

  // ─── Label phụ hiển thị profileType ─────────────────────────────────────

  const profileLabel: Record<User["profileType"], string> = {
    "individual-customer": "Khách hàng cá nhân",
    "business-customer": "Khách hàng doanh nghiệp",
    staff: "Nhân viên",
    "delivery-staff": "Nhân viên giao hàng",
  };

  return (
    <FormModal
      open
      onClose={onClose}
      title={
        editUser
          ? `Cập nhật · ${profileLabel[editUser.profileType] ?? editUser.profileType}`
          : "Thêm người dùng"
      }
      footer={footer}
    >
      {editUser ? renderEditFields() : renderCreateFields()}
    </FormModal>
  );
}

// ─── Public wrapper ───────────────────────────────────────────────────────────

export default function UserFormModal({ open, onClose, editUser }: Props) {
  if (!open) return null;

  return (
    <UserFormModalInner
      key={editUser?.id ?? "create"}
      onClose={onClose}
      editUser={editUser}
    />
  );
}