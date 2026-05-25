"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import RoleDropdown from "./RoleDropdown";
import type { AuthRoleValue } from "../constants/auth-role.constant";

type Props = {
  onSubmit: (identifier: string, password: string, role: AuthRoleValue) => void;
  onGoRegister: () => void;
  loading: boolean;
  error?: string | null;
  selectedRole: AuthRoleValue;
  onRoleChange: (role: AuthRoleValue) => void;
};

export default function LoginForm({
  onSubmit,
  onGoRegister,
  loading,
  error,
  selectedRole,
  onRoleChange,
}: Props) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(identifier, password, selectedRole);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl"
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-red-500">
        Đăng nhập
      </h2>

      {/* Role Selector */}
      <RoleDropdown value={selectedRole} onChange={onRoleChange} />

      {/* Identifier */}
      <div className="mb-4">
        <label className="text-sm md:text-base font-bold text-gray-700">
          Số điện thoại / Mã khách hàng / Email
        </label>

        <input
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="Nhập thông tin đăng nhập"
          className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 text-black"
        />
      </div>

      {/* Password */}
      <div className="mb-2 relative">
        <label className="text-sm md:text-base font-bold text-gray-700">
          Mật khẩu
        </label>

        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Nhập mật khẩu"
          className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 pr-10 text-black"
        />

        <span
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9.5 cursor-pointer text-gray-500"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </span>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm mb-3 mt-2">{error}</p>
      )}

      {/* Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg mt-2 transition disabled:opacity-60"
      >
        {loading ? "Đang đăng nhập..." : "Đăng nhập"}
      </button>

      {/* Register */}
      <p className="text-center text-sm mt-4 text-gray-600">
        Bạn chưa có tài khoản?{" "}
        <span
          onClick={onGoRegister}
          className="text-blue-500 cursor-pointer hover:underline"
        >
          Đăng ký
        </span>
      </p>
    </form>
  );
}