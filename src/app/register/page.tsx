import Image from "next/image";
import RegisterForm from "@/src/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Background image */}
      <Image
        src="/images/nen.jpg"
        alt="background"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Overlay */}
      <div className="absolute inset-0  z-10" />

      {/* Form */}
      <div className="relative z-10 w-full flex justify-center">
        <RegisterForm />
      </div>

    </div>
  );
}