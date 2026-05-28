"use client";

import { useRouter } from "next/navigation";

type Props = {
  onSubmit?: () => Promise<boolean> | boolean;
  loading?: boolean;
};

export default function FooterActions({
  onSubmit,
  loading = false,
}: Props) {
  const router = useRouter();

  // refresh page
  const handleReset = () => {
    window.location.reload();
  };

  // submit + redirect
  const handleSubmit = async () => {
    const success = await onSubmit?.();

    if (success) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex justify-end gap-3 bg-white p-4 rounded-xl shadow-sm">
      {/* RESET */}
      <button
        type="button"
        onClick={handleReset}
        disabled={loading}
        className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
      >
        Làm mới
      </button>

      {/* SUBMIT */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
      >
        {loading ? "Đang tạo..." : "Đăng đơn"}
      </button>
    </div>
  );
}