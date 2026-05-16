"use client";

import Image from "next/image";
import RegisterForm from "@/src/features/auth/components/RegisterForm";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import type { RegisterRequest } from "@/src/features/auth/types/auth.type";

type ApiError = {
  response?: { data?: { error?: string } };
  message?: string;
};

export default function RegisterPage() {
  const { register, loading } = useAuth();

  const handleRegister = async (data: RegisterRequest) => {
    try {
      await register(data);
    } catch (err: unknown) {
      const apiErr = err as ApiError;
      console.error("REGISTER ERROR:", apiErr);
      throw err;
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      <Image
        src="/images/nen.jpg"
        alt="background"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative min-h-screen flex items-center justify-center px-8 mb-10 mt-10">
        <div className="w-full max-w-4xl bg-white/95 backdrop-blur rounded-2xl shadow-xl p-6">
          <RegisterForm
            onSubmit={handleRegister}
            loading={loading}
            error={null}
            success={null}
          />
        </div>
      </div>
    </div>
  );
}