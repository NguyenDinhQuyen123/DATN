"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRegion } from "@/src/features/region/hooks/useRegion";
import type { RegisterRequest } from "../types/register.type";
import AddressAutocomplete from "./AddressAutocomplete";

type ApiError = {
  response?: { data?: { error?: string } };
  message?: string;
};

type FormState = {
  customerType: "BUSINESS" | "INDIVIDUAL";
  shopName: string;
  fullName: string;
  phone: string;
  email: string;
  referralCode: string;
  password: string;
  confirmPassword: string;
  provinceCode: string;
  provinceName: string;
  wardCode: string;
  wardName: string;
  addressDetail: string;
  agree: boolean;
  lat: number | null;
  lng: number | null;
};

const initialForm: FormState = {
  customerType: "BUSINESS",
  shopName: "",
  fullName: "",
  phone: "",
  email: "",
  referralCode: "",
  password: "",
  confirmPassword: "",
  provinceCode: "",
  provinceName: "",
  wardCode: "",
  wardName: "",
  addressDetail: "",
  agree: false,
  lat: null,
  lng: null,
};

type Props = {
  onSubmit: (data: RegisterRequest) => Promise<void>;
  loading: boolean;
  error: string | null;
  success: string | null;
};

export default function RegisterForm({ onSubmit, loading, error, success }: Props) {
  const { provinces, wards, onSelectProvince, onSelectWard } = useRegion();

  const [form, setForm] = useState<FormState>(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [localError, setLocalError] = useState<string>("");
  const [localSuccess, setLocalSuccess] = useState<string>("");
  const [isRedirecting, setIsRedirecting] = useState(false);

  const updateForm = (data: Partial<FormState>) =>
    setForm((prev) => ({ ...prev, ...data }));

  const validate = (): string | null => {
    if (!form.phone.trim() || !form.email.trim() || !form.password) {
      return "Vui lòng nhập đầy đủ thông tin";
    }
    if (form.customerType === "BUSINESS" && !form.shopName.trim()) {
      return "Vui lòng nhập tên shop";
    }
    if (form.customerType === "INDIVIDUAL" && !form.fullName.trim()) {
      return "Vui lòng nhập họ tên";
    }
    if (!form.addressDetail.trim()) {
      return "Vui lòng nhập địa chỉ chi tiết";
    }
    if (form.password !== form.confirmPassword) {
      return "Mật khẩu xác nhận không khớp";
    }
    if (!form.provinceName || !form.wardName) {
      return "Vui lòng chọn đầy đủ địa chỉ";
    }
    if (!form.agree) {
      return "Bạn phải đồng ý chính sách";
    }
    return null;
  };

  const buildPayload = (): RegisterRequest => ({
    email: form.email.trim(),
    phone: form.phone.trim(),
    password: form.password,
    customerType: form.customerType,
    storeName: form.customerType === "BUSINESS"
      ? form.shopName.trim()
      : form.fullName.trim(),
    introduceCode: form.referralCode.trim() || "",
    address: form.addressDetail.trim(),
    customerRegionProvince: form.provinceName,
    customerRegionWard: form.wardName,
    latitude: form.lat || 0,
    longitude: form.lng || 0,
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLocalError("");
    setLocalSuccess("");

    const validationErr = validate();
    if (validationErr) {
      setLocalError(validationErr);
      return;
    }

    try {
      await onSubmit(buildPayload());
      setLocalSuccess("Đăng ký thành công! Đang chuyển trang...");
      setIsRedirecting(true);
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (err: unknown) {
      setIsRedirecting(false);
      const apiErr = err as ApiError;
      const message =
        apiErr?.response?.data?.error ||
        apiErr?.message ||
        "Đăng ký thất bại";
      setLocalError(message);
    }
  };

  const displayError = localError || error;
  const displaySuccess = localSuccess || success;

  return (
    <div className="w-full max-w-6xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white w-full rounded-xl p-4">
        <h2 className="text-3xl font-bold text-center mb-4">Đăng ký tài khoản</h2>

        {displayError && (
          <p className="text-red-500 text-center mb-4 font-medium">{displayError}</p>
        )}
        {displaySuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md text-center mb-4 font-medium">
            {displaySuccess}
          </div>
        )}

        {/* CUSTOMER TYPE */}
        <div className="mb-6 flex items-center gap-4">
          <label className="font-medium mr-4">Loại khách hàng *</label>
          <label className="mr-6">
            <input
              type="radio"
              checked={form.customerType === "BUSINESS"}
              onChange={() => updateForm({ customerType: "BUSINESS", shopName: "", fullName: "" })}
            />{" "}
            Doanh nghiệp
          </label>
          <label>
            <input
              type="radio"
              checked={form.customerType === "INDIVIDUAL"}
              onChange={() => updateForm({ customerType: "INDIVIDUAL", shopName: "", fullName: "" })}
            />{" "}
            Cá nhân
          </label>
        </div>

        {/* INPUT GRID */}
        <div className="grid grid-cols-2 gap-8">
          {form.customerType === "BUSINESS" ? (
            <input
              className="input"
              placeholder="Tên shop *"
              value={form.shopName}
              onChange={(e) => updateForm({ shopName: e.target.value })}
            />
          ) : (
            <input
              className="input"
              placeholder="Họ tên *"
              value={form.fullName}
              onChange={(e) => updateForm({ fullName: e.target.value })}
            />
          )}

          <input
            className="input"
            placeholder="Số điện thoại *"
            value={form.phone}
            onChange={(e) => updateForm({ phone: e.target.value })}
          />

          <input
            className="input"
            placeholder="Email *"
            value={form.email}
            onChange={(e) => updateForm({ email: e.target.value })}
          />

          <input
            className="input"
            placeholder="Mã giới thiệu"
            value={form.referralCode}
            onChange={(e) => updateForm({ referralCode: e.target.value })}
          />
        </div>

        {/* PASSWORD */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="relative">
            <input
              className="input w-full pr-10"
              type={showPassword ? "text" : "password"}
              placeholder="Mật khẩu *"
              value={form.password}
              onChange={(e) => updateForm({ password: e.target.value })}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          <div className="relative">
            <input
              className="input w-full pr-10"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Xác nhận mật khẩu *"
              value={form.confirmPassword}
              onChange={(e) => updateForm({ confirmPassword: e.target.value })}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
        </div>

     

        {/* LOCATION */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <select
            className="input"
            value={form.provinceCode}
            onChange={(e) => {
              const code = e.target.value;
              const selected = provinces.find((p) => p.code === code);
              updateForm({
                provinceCode: code,
                provinceName: selected?.name || "",
                wardCode: "",
                wardName: "",
              });
              if (code) onSelectProvince(code);
            }}
          >
            <option value="">Tỉnh/Thành *</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>{p.name}</option>
            ))}
          </select>

          <select
            className="input"
            value={form.wardCode}
            disabled={!wards.length}
            onChange={(e) => {
              const code = e.target.value;
              const selected = wards.find((w) => w.code === code);
              updateForm({ wardCode: code, wardName: selected?.name || "" });
              if (code) onSelectWard(code);
            }}
          >
            <option value="">Phường/Xã *</option>
            {wards.map((w) => (
              <option key={w.code} value={w.code}>{w.name}</option>
            ))}
          </select>
        </div>
        <AddressAutocomplete
          value={form.addressDetail}
          provinceName={form.provinceName}
          wardName={form.wardName}
          className="input w-full mt-6"
          onChange={(text) => updateForm({ addressDetail: text, lat: null, lng: null })}
          onSelect={({ label, lat, lng }) =>
            updateForm({ addressDetail: label, lat, lng })
          }
        />

        {/* POLICY */}
        <div className="mt-6 flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) => updateForm({ agree: e.target.checked })}
          />
          <span className="text-sm">Tôi đồng ý với chính sách bảo mật</span>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading || isRedirecting}
          className="w-full bg-red-500 text-white py-3 mt-6 rounded-lg hover:bg-red-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isRedirecting ? "Đang chuyển trang..." : loading ? "Đang đăng ký..." : "Đăng ký"}
        </button>

        <p className="text-center text-sm mt-4">
          Bạn đã có tài khoản?{" "}
          <a href="/login" className="text-blue-500 font-bold hover:underline">
            Đăng nhập
          </a>
        </p>
      </form>
    </div>
  );
}