"use client";

import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";
import Image from "next/image";
import LoginForm from "@/src/features/auth/components/LoginForm";

export default function LoginPage() {
  const { login, error, loading, clearError } = useAuth();
  const router = useRouter();

  const handleLogin = async (identifier: string, password: string) => {
    try {
      clearError?.();

      const res = await login(identifier, password);

      if (res?.accessToken) {
        router.replace("/main/dashboard");
      }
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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Logo */}
      <div className="absolute top-6 left-10 text-red-500 text-2xl font-bold z-10">
        J&T EXPRESS
      </div>

      {/* FORM */}
      <div className="absolute inset-0 flex items-center justify-end z-10">
        <div className="w-full max-w-md mr-60">
          <LoginForm
            onSubmit={handleLogin}
            loading={loading}
            error={error}
            onGoRegister={() => router.push("/auth/register")}
          />
        </div>
      </div>

    </div>
  );
}