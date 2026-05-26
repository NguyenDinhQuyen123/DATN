"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Plus, Edit2, MapPin } from "lucide-react";
import { usePostOffice } from "../hooks/usePostOffice";
import { useRegion } from "@/src/features/region/hooks/useRegion";
import { CreatePostOfficeRequest } from "../types/postOffice.type";
import FormModal from "@/src/shared/components/ui/form-modal";
import AddressAutocomplete from "../../auth/register/components/AddressAutocomplete";

type Props = {
  open: boolean;
  onClose: () => void;
  editId: string | null;
};

type Form = Omit<CreatePostOfficeRequest, "province"> & {
  province: string;
  district: string;
  // provinceName để truyền vào AddressAutocomplete (search scope)
  provinceName: string;
  districtName: string;
};

type FieldError = Partial<Record<keyof Form, string>>;

const INITIAL: Form = {
  code: "",
  name: "",
  province: "",
  provinceName: "",
  district: "",
  districtName: "",
  address: "",
  phone: "",
  latitude: undefined,
  longitude: undefined,
};

function validate(form: Form): FieldError {
  const e: FieldError = {};
  if (!form.code.trim())     e.code     = "Mã bưu cục không được để trống";
  if (!form.name.trim())     e.name     = "Tên bưu cục không được để trống";
  if (!form.province)        e.province = "Vui lòng chọn tỉnh/thành";
  if (!form.district)        e.district = "Vui lòng chọn quận/huyện";
  if (!form.address?.trim()) e.address  = "Địa chỉ không được để trống";
  if (!form.phone?.trim())   e.phone    = "Số điện thoại không được để trống";
  else if (!/^(0|\+84)[0-9]{8,10}$/.test(form.phone ?? ""))
    e.phone = "Số điện thoại không hợp lệ";
  return e;
}

const cls = (err?: string) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 placeholder:text-slate-400 ${
    err
      ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-100"
      : "border-slate-200 bg-slate-50 focus:border-blue-400 focus:ring-blue-100 hover:border-slate-300"
  }`;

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
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function AdminPostOfficeFormModal({
  open,
  onClose,
  editId,
}: Props) {
  const { useCreate, useUpdate, useGetById } = usePostOffice();
  const { mutate: create, isPending: isCreating } = useCreate();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { data } = useGetById(editId ?? undefined);

  const {
    provinces,
    wards,
    loadingProvinces,
    loadingWards,
    onSelectProvince,
  } = useRegion();

  const [form, setForm] = useState<Form>(INITIAL);
  const [editStatus, setEditStatus] = useState(true);
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);
  const isLoading = isCreating || isUpdating;

  /* ================= RESET KHI ĐÓNG ================= */
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(INITIAL);
        setEditStatus(true);
        setErrors({});
        setSubmitted(false);
      }, 200);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => firstRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [open]);

  /* ================= POPULATE KHI EDIT ================= */
  useEffect(() => {
    if (data?.data && editId) {
      const raw = data.data;
      const commaIdx = raw.address?.lastIndexOf(",") ?? -1;
      const district =
        commaIdx > 0 ? raw.address!.slice(commaIdx + 1).trim() : "";
      const street =
        commaIdx > 0
          ? raw.address!.slice(0, commaIdx).trim()
          : (raw.address ?? "");

      // Tìm province code từ tên (useRegion lưu code, API trả tên)
      const foundProvince = provinces.find((p) => p.name === raw.province);

      setForm({
        code: raw.code,
        name: raw.name,
        province: foundProvince?.code ?? raw.province ?? "",
        provinceName: raw.province ?? "",
        district: district,
        districtName: district,
        address: street,
        phone: raw.phone ?? "",
        latitude: raw.latitude ?? undefined,
        longitude: raw.longitude ?? undefined,
      });

      setEditStatus(raw.status !== "INACTIVE");

      if (raw.province) {
        onSelectProvince(foundProvince?.code ?? raw.province);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, editId]);

  /* ================= LIVE VALIDATE ================= */
  useEffect(() => {
    if (submitted) setErrors(validate(form));
  }, [form, submitted]);

  /* ================= HELPERS ================= */
  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleProvinceChange = (provinceCode: string) => {
    const found = provinces.find((p) => p.code === provinceCode);
    setForm((p) => ({
      ...p,
      province: provinceCode,
      provinceName: found?.name ?? "",
      district: "",
      districtName: "",
      // Reset địa chỉ và toạ độ khi đổi tỉnh
      address: "",
      latitude: undefined,
      longitude: undefined,
    }));
    onSelectProvince(provinceCode);
  };

  const handleDistrictChange = (wardName: string) => {
    setForm((p) => ({
      ...p,
      district: wardName,
      districtName: wardName,
      // Reset địa chỉ và toạ độ khi đổi quận/huyện
      address: "",
      latitude: undefined,
      longitude: undefined,
    }));
  };

  const buildAddress = (f: Form) =>
    f.district ? `${f.address}, ${f.district}` : f.address;

  const handleSubmit = () => {
    setSubmitted(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const payload = { ...form, address: buildAddress(form) };
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { district: _d, districtName: _dn, provinceName: _pn, ...apiBody } = payload;

    if (editId) {
      update(
        { id: editId, data: { ...apiBody, isActive: editStatus } },
        { onSuccess: onClose }
      );
    } else {
      create(apiBody, { onSuccess: onClose });
    }
  };

  const hasCoords =
    form.latitude !== undefined && form.longitude !== undefined;

  const footer = (
    <>
      <button
        onClick={onClose}
        disabled={isLoading}
        className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
      >
        Huỷ
      </button>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600 active:scale-95 disabled:opacity-60"
      >
        {isLoading ? (
          "Đang lưu..."
        ) : editId ? (
          <>
            <Edit2 className="h-4 w-4" />
            Cập nhật
          </>
        ) : (
          <>
            <Plus className="h-4 w-4" />
            Thêm mới
          </>
        )}
      </button>
    </>
  );

  return (
    <FormModal
      open={open}
      onClose={onClose}
      title={editId ? "Cập nhật bưu cục" : "Thêm bưu cục"}
      icon={
        editId ? (
          <Edit2 className="h-4 w-4" />
        ) : (
          <Building2 className="h-4 w-4" />
        )
      }
      footer={footer}
    >
      {/* Row 1 — Mã + Tỉnh */}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Mã bưu cục" error={errors.code}>
          <input
            ref={firstRef}
            placeholder="VD: HCM001"
            className={cls(errors.code)}
            value={form.code}
            onChange={(e) => set("code", e.target.value)}
          />
        </Field>

        <Field label="Tên bưu cục" error={errors.name}>
          <input
            placeholder="VD: Bưu cục Quận 1"
            className={cls(errors.name)}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </Field>
      </div>

      {/* Row 2 — Quận + Tên bưu cục */}

      
      <div className="grid grid-cols-2 gap-3">

        <Field label="Tỉnh / Thành phố" error={errors.province}>
          <select
            className={cls(errors.province)}
            value={form.province}
            onChange={(e) => handleProvinceChange(e.target.value)}
            disabled={loadingProvinces}
          >
            <option value="">-- Tỉnh/TP --</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Quận / Huyện" error={errors.district}>
          <select
            className={cls(errors.district)}
            value={form.district}
            onChange={(e) => handleDistrictChange(e.target.value)}
            disabled={!form.province || loadingWards}
          >
            <option value="">-- Quận/Huyện --</option>
            {wards.map((w) => (
              <option key={w.code} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </Field>

      
      </div>

      {/* Address — AddressAutocomplete */}
      <Field label="Địa chỉ" error={errors.address}>
        {/* Toạ độ badge — hiện khi đã có lat/lng */}
        {hasCoords && (
          <div className="flex items-center gap-1.5 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 w-fit">
            <MapPin size={12} className="text-blue-500 shrink-0" />
            <span className="text-xs text-blue-600 font-medium tabular-nums">
              {form.latitude?.toFixed(6)}, {form.longitude?.toFixed(6)}
            </span>
          </div>
        )}

        <AddressAutocomplete
          value={form.address ?? ""}
          // Thu hẹp phạm vi tìm kiếm theo tỉnh + quận đã chọn
          provinceName={form.provinceName}
          wardName={form.districtName}
          placeholder="Số nhà, tên đường..."
          // Bỏ className mặc định của component để khớp style admin
          className=""
          onChange={(value) => {
            // Gõ tay → xoá toạ độ cũ (chưa confirm)
            setForm((p) => ({
              ...p,
              address: value,
              latitude: undefined,
              longitude: undefined,
            }));
          }}
          onSelect={({ label, lat, lng }) => {
            // Chọn gợi ý → lưu đầy đủ address + toạ độ
            setForm((p) => ({
              ...p,
              address: label,
              latitude: lat,
              longitude: lng,
            }));
          }}
        />
      </Field>

      {/* Phone */}
      <Field label="Số điện thoại" error={errors.phone}>
        <input
          placeholder="0901234567"
          className={cls(errors.phone)}
          value={form.phone ?? ""}
          onChange={(e) => set("phone", e.target.value)}
        />
      </Field>

      {/* Status — chỉ hiện khi edit */}
      {editId && (
        <Field label="Trạng thái" error={undefined}>
          <select
            className={cls()}
            value={String(editStatus)}
            onChange={(e) => setEditStatus(e.target.value === "true")}
          >
            <option value="true">Hoạt động</option>
            <option value="false">Ngừng hoạt động</option>
          </select>
        </Field>
      )}
    </FormModal>
  );
}