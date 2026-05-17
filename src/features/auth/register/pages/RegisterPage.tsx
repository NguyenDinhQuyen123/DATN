"use client";

import Image from "next/image";
import RegisterForm from "../components/RegisterForm";
import type { RegisterRequest } from "../types/register.type";
import { useRegister } from "../hooks/useRegister";

type ApiError = {
  response?: { data?: { error?: string } };
  message?: string;
};

export default function RegisterPage() {
  const { register, loading } = useRegister();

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