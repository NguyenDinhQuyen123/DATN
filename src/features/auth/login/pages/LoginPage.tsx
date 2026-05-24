"use client";

import { useLogin } from "../hooks/useLogin";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LoginForm from "../components/LoginForm";
import { useState } from "react";
import { AUTH_ROLES } from "../constants/auth-role.constant";
import type { AuthRoleValue } from "../constants/auth-role.constant";

export default function LoginPage() {
  const { login, error, loading, clearError } = useLogin();
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<AuthRoleValue>(AUTH_ROLES.USER.value);

  const handleLogin = async (identifier: string, password: string, role: AuthRoleValue) => {
    try {
      clearError();
      await login(identifier, password, role);
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div className="relative h-screen w-full">
      <Image
        src="/images/nen.jpg"
        alt="background"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute top-6 left-10 text-red-500 text-2xl font-bold z-10">
        Hệ thống vận đơn
      </div>

      <div className="absolute inset-0 flex items-center justify-end z-10">
        <div className="w-full max-w-md mr-60">
          <LoginForm
            onSubmit={handleLogin}
            loading={loading}
            error={error}
            onGoRegister={() => router.push("/auth/register")}
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
          />
        </div>
      </div>
    </div>
  );
}