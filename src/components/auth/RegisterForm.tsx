"use client";

import { useState } from "react";
import { useAuth } from "@/src/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useRegion } from "@/src/hooks/useRegion";

type ApiError = {
  response?: {
    data?: {
      error?: string;
    };
  };
  message?: string;
};

export default function RegisterForm() {
  const { register, loading } = useAuth();
  const router = useRouter();

  const { provinces, wards, onSelectProvince, onSelectWard } = useRegion();

  const [form, setForm] = useState({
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
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Mật khẩu xác nhận không khớp");
      return;
    }

    if (!form.phone || !form.email || !form.password) {
      setErrorMessage("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (!form.provinceName || !form.wardName) {
      setErrorMessage("Vui lòng chọn đầy đủ địa chỉ");
      return;
    }

    if (!form.agree) {
      setErrorMessage("Bạn phải đồng ý chính sách");
      return;
    }

    const payload = {
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,

      customerType:
        form.customerType === "BUSINESS" ? "Business" : "Individual",

      storeName:
        form.customerType === "BUSINESS"
          ? form.shopName.trim()
          : form.fullName.trim(),

      fullName:
        form.customerType === "INDIVIDUAL"
          ? form.fullName.trim()
          : form.shopName.trim(),

      introduceCode: form.referralCode || "",
      address: form.addressDetail,

      customerRegionProvince: form.provinceName,
      customerRegionWard: form.wardName,
    };

    try {
      await register(payload);

      setSuccessMessage("Đăng ký thành công! Đang chuyển trang...");

      setTimeout(() => {
        router.replace("/login");
      }, 1000);
    } catch (err: unknown) {
      console.error(err);

      const e = err as ApiError;

      const message =
        e?.response?.data?.error ||
        e?.message ||
        "Đăng ký thất bại";

      setErrorMessage(message);
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100 min-h-screen px-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-xl shadow-lg w-full max-w-6xl"
      >
        <h2 className="text-3xl font-bold text-center mb-4">
          Đăng ký tài khoản
        </h2>

        {/* MESSAGE */}
        {errorMessage && (
          <p className="text-red-500 text-center mb-4 font-medium">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md text-center mb-4 font-medium">
            {successMessage}
          </div>
        )}

        {/* CUSTOMER TYPE */}
        <div className="mb-6">
          <label className="font-medium mr-4">Loại khách hàng *</label>

          <label className="mr-6">
            <input
              type="radio"
              checked={form.customerType === "BUSINESS"}
              onChange={() =>
                setForm({ ...form, customerType: "BUSINESS" })
              }
            />{" "}
            Doanh nghiệp
          </label>

          <label>
            <input
              type="radio"
              checked={form.customerType === "INDIVIDUAL"}
              onChange={() =>
                setForm({ ...form, customerType: "INDIVIDUAL" })
              }
            />{" "}
            Cá nhân
          </label>
        </div>

        {/* INPUTS */}
        <div className="grid grid-cols-2 gap-6">
          {form.customerType === "BUSINESS" ? (
            <input
              className="input"
              placeholder="Tên shop *"
              value={form.shopName}
              onChange={(e) =>
                setForm({ ...form, shopName: e.target.value })
              }
            />
          ) : (
            <input
              className="input"
              placeholder="Họ tên *"
              value={form.fullName}
              onChange={(e) =>
                setForm({ ...form, fullName: e.target.value })
              }
            />
          )}

          <input
            className="input"
            placeholder="Số điện thoại"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            className="input"
            placeholder="Mã giới thiệu"
            value={form.referralCode}
            onChange={(e) =>
              setForm({ ...form, referralCode: e.target.value })
            }
          />

          {/* PASSWORD */}
          <div className="relative">
            <input
              className="input w-full pr-10"
              type={showPassword ? "text" : "password"}
              placeholder="Mật khẩu"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative">
            <input
              className="input w-full pr-10"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Xác nhận mật khẩu"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({
                  ...form,
                  confirmPassword: e.target.value,
                })
              }
            />
            <span
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          </div>
        </div>

        {/* ADDRESS */}
        <input
          className="input w-full mt-6"
          placeholder="Địa chỉ chi tiết"
          value={form.addressDetail}
          onChange={(e) =>
            setForm({ ...form, addressDetail: e.target.value })
          }
        />

        {/* LOCATION */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <select
            className="input"
            value={form.provinceCode}
            onChange={(e) => {
              const code = e.target.value;
              const selected = provinces.find((p) => p.code === code);

              setForm((prev) => ({
                ...prev,
                provinceCode: code,
                provinceName: selected?.name || "",
                wardCode: "",
                wardName: "",
              }));

              if (code) onSelectProvince(code);
            }}
          >
            <option value="">Tỉnh/Thành</option>
            {provinces.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            className="input"
            value={form.wardCode}
            onChange={(e) => {
              const code = e.target.value;
              const selected = wards.find((w) => w.code === code);

              setForm((prev) => ({
                ...prev,
                wardCode: code,
                wardName: selected?.name || "",
              }));

              if (code) onSelectWard(code);
            }}
            disabled={!wards.length}
          >
            <option value="">Phường/Xã</option>
            {wards.map((w) => (
              <option key={w.code} value={w.code}>
                {w.name}
              </option>
            ))}
          </select>
        </div>

        {/* POLICY */}
        <div className="mt-6 flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.agree}
            onChange={(e) =>
              setForm({ ...form, agree: e.target.checked })
            }
          />
          <span className="text-sm">
            Tôi đồng ý với chính sách bảo mật
          </span>
        </div>

        {/* BUTTON */}
        <button
          disabled={loading}
          className="w-full bg-red-500 text-white py-3 mt-6 rounded-lg hover:bg-red-600 transition"
        >
          {loading ? "Đang đăng ký..." : "Đăng ký"}
        </button>
      </form>
    </div>
  );
}