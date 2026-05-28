"use client";

import {
  X,
  Store,
  User,
  Mail,
  Phone,
  Map,
  MapPin,
  Edit3,
  Check,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRegion } from "@/src/features/region/hooks/useRegion";
import { EditProfile, FullProfile } from "../types/profile.type";
import AddressAutocomplete from "../../auth/register/components/AddressAutocomplete";

interface Props {
  open: boolean;
  onClose: () => void;
  profile: FullProfile;
  onSave: (data: EditProfile) => void;
}

export default function EditProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: Props) {
  const [form, setForm] = useState<EditProfile | null>(null);
  const [editRegion, setEditRegion] = useState(false);

  const {
    provinces,
    wards,
    onSelectProvince,
    onSelectWard,
    selectedProvince,
    selectedWard,
    fetchWards,
  } = useRegion();

  /* ================= INIT FORM ================= */
  useEffect(() => {
    if (open && profile) {
      setForm({
        id: profile.id || "",
        storeName: profile.storeName,
        address: profile.address,
        customerRegionProvince: profile.customerRegionProvince,
        customerRegionWard: profile.customerRegionWard,
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
        lat: profile.lat ?? null,
        lng: profile.lng ?? null,
      });
      setEditRegion(false);
    }
  }, [open, profile]);

  /* ================= INIT REGION ================= */
  useEffect(() => {
    if (!open || !profile?.customerRegionProvince || provinces.length === 0) return;
    const found = provinces.find((p) => p.name === profile.customerRegionProvince);
    if (found) {
      onSelectProvince(found.code);
      fetchWards(found.code);
    }
  }, [open, profile?.customerRegionProvince, provinces]);

  useEffect(() => {
    if (!open || !profile?.customerRegionWard || wards.length === 0) return;
    const found = wards.find((w) => w.name === profile.customerRegionWard);
    if (found) onSelectWard(found.code);
  }, [open, profile?.customerRegionWard, wards]);

  /* ================= MEMO ================= */
  const selectedProvinceName = useMemo(
    () => provinces.find((p) => p.code === selectedProvince)?.name || "",
    [selectedProvince, provinces]
  );

  const selectedWardName = useMemo(
    () => wards.find((w) => w.code === selectedWard)?.name || "",
    [selectedWard, wards]
  );

  // Province/ward name hiển thị cho AddressAutocomplete:
  // - Khi đang editRegion → dùng tên từ selectedProvince/Ward (user đang chọn mới)
  // - Khi không editRegion → dùng tên từ form (dữ liệu hiện tại)
  const provinceForSearch = editRegion
    ? selectedProvinceName
    : form?.customerRegionProvince || "";

  const wardForSearch = editRegion
    ? selectedWardName
    : form?.customerRegionWard || "";

  /* ================= HELPERS ================= */
  const handleChange = (key: keyof EditProfile, value: string) => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSave = () => {
    if (!form) return;
    onSave({
      ...form,
      customerRegionProvince: editRegion ? selectedProvinceName : form.customerRegionProvince,
      customerRegionWard: editRegion ? selectedWardName : form.customerRegionWard,
    });
  };

  // Khi confirm thay đổi region → sync tên vào form, reset lat/lng vì địa chỉ cũ không còn hợp lệ
  const handleToggleEditRegion = () => {
    if (editRegion) {
      setForm((prev) =>
        prev
          ? {
              ...prev,
              customerRegionProvince: selectedProvinceName,
              customerRegionWard: selectedWardName,
              address: "",
              lat: null,
              lng: null,
            }
          : prev
      );
    }
    setEditRegion((v) => !v);
  };

  const initials =
    form?.fullName
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?";

  if (!open || !form) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between p-5 border-b bg-gradient-to-r from-indigo-50 to-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-600 text-white flex items-center justify-center font-semibold">
              {initials}
            </div>
            <div>
              <h2 className="font-semibold text-gray-800 text-lg">Sửa thông tin</h2>
              <p className="text-xs text-gray-500">Cập nhật thông tin của bạn</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-5 space-y-6 max-h-[70vh] overflow-y-auto">

          {/* STORE */}
          <Section title="Store info">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                icon={<Store size={16} />}
                label="Tên cửa hàng"
                value={form.storeName || ""}
                onChange={(v) => handleChange("storeName", v)}
              />
              <Input
                icon={<User size={16} />}
                label="Họ và tên"
                value={form.fullName || ""}
                onChange={(v) => handleChange("fullName", v)}
              />
            </div>
          </Section>

          {/* CONTACT */}
          <Section title="Contact">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Input
                icon={<Mail size={16} />}
                label="Email"
                value={form.email || ""}
                onChange={(v) => handleChange("email", v)}
              />
              <Input
                icon={<Phone size={16} />}
                label="Số điện thoại"
                value={form.phone || ""}
                onChange={(v) => handleChange("phone", v)}
              />
            </div>
          </Section>

          {/* ADDRESS */}
          <Section title="Địa chỉ">
            <div className="space-y-3">

              {/* PROVINCE */}
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  {editRegion ? (
                    <Select
                      label="Tỉnh"
                      value={selectedProvince || ""}
                      options={provinces}
                      onChange={onSelectProvince}
                    />
                  ) : (
                    <ReadOnlyField
                      icon={<Map size={16} />}
                      label="Tỉnh"
                      value={form.customerRegionProvince || "-"}
                    />
                  )}
                </div>

                <button
                  onClick={handleToggleEditRegion}
                  className="h-10 px-3 text-xs border rounded-lg hover:bg-gray-50 flex items-center gap-1"
                >
                  {editRegion ? <Check size={14} /> : <Edit3 size={14} />}
                  {editRegion ? "Done" : "Change"}
                </button>
              </div>

              {/* WARD */}
              {editRegion ? (
                <Select
                  label="Phường"
                  value={selectedWard || ""}
                  options={wards}
                  onChange={onSelectWard}
                  disabled={!selectedProvince}
                />
              ) : (
                <ReadOnlyField
                  icon={<MapPin size={16} />}
                  label="Phường"
                  value={form.customerRegionWard || "-"}
                />
              )}

              {/* ADDRESS — tích hợp AddressAutocomplete */}
              <div className="flex flex-col">
                <label className="text-sm text-gray-600">Địa chỉ chi tiết</label>
                <AddressAutocomplete
                  value={form.address || ""}
                  provinceName={provinceForSearch}
                  wardName={wardForSearch}
                  placeholder="Nhập địa chỉ chi tiết..."
                  // Override className để khớp style modal (bỏ mt-6 mặc định)
                  className="!mt-0"
                  onChange={(value) => {
                    setForm((prev) =>
                      prev ? { ...prev, address: value, lat: null, lng: null } : prev
                    );
                  }}
                  onSelect={({ label, lat, lng }) => {
                    // Khi user chọn gợi ý → cập nhật đủ address + toạ độ
                    setForm((prev) =>
                      prev ? { ...prev, address: label, lat, lng } : prev
                    );
                  }}
                />
              </div>
            </div>
          </Section>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-2 p-4 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover box-gray-300"
          >
            Huỷ
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= UI COMPONENTS ================= */

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">{title}</p>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export function Input({
  label, icon, value, onChange,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-gray-600 flex items-center gap-2">
        <span className="text-gray-400">{icon}</span>
        {label}
      </label>
      <input
        className="h-11 px-3 rounded-xl border border-gray-200 bg-white text-gray-700
          focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function ReadOnlyField({ label, icon, value }: { label: string; icon: React.ReactNode; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-gray-600 flex items-center gap-2">
        <span className="text-gray-400">{icon}</span>
        {label}
      </label>
      <div className="h-11 px-3 rounded-xl border bg-gray-50 flex items-center">
        {value || <span className="text-gray-400">Chưa có dữ liệu</span>}
      </div>
    </div>
  );
}

export function Select({
  label, value, options, onChange, disabled,
}: {
  label: string;
  value: string;
  options: { code: string; name: string }[];
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-gray-600">{label}</label>
      <select
        className="h-11 px-3 rounded-xl border bg-white disabled:bg-gray-100"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">-- Chọn --</option>
        {options.map((o) => (
          <option key={o.code} value={o.code}>{o.name}</option>
        ))}
      </select>
    </div>
  );
}