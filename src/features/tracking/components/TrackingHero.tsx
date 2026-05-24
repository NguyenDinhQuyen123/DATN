"use client";

import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  trackingCode: string;
  setTrackingCode: (value: string) => void;
  handleSearch: () => void;
};

export default function TrackingHero({
  trackingCode,
  setTrackingCode,
  handleSearch,
}: Props) {
  const router = useRouter();

  return (
    <div className="relative w-full bg-gray-50 pb-12">
      <div className="relative flex h-[380px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-red-500 via-red-500 to-rose-600 px-6 text-center sm:px-12 md:h-[430px]">
  {/* BACKGROUND EFFECT */}
  <div className="absolute inset-0 opacity-[0.06]">
    <svg
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 40V0H40"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect
        width="100%"
        height="100%"
        fill="url(#grid)"
      />
    </svg>
  </div>

  {/* GLOW */}
  <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

  <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-rose-300/10 blur-3xl" />

  {/* CONTENT */}
  <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center text-center text-white">
    {/* BADGE */}
    <div className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
     Tra cứu vận đơn
    </div>

    {/* TITLE */}
    <h1 className="text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl font-bold font-roboto">
      Tra cứu đơn hàng
      <br />

      nhanh chóng & chính xác
    </h1>

    {/* DESCRIPTION */}
    <p className="mt-6 max-w-2xl text-base leading-relaxed text-red-50/90 md:text-lg">
      Theo dõi trạng thái vận chuyển,
      kiểm tra lịch sử đơn hàng và cập
      nhật vị trí giao hàng theo thời
      gian thực trên toàn quốc.
    </p>

    {/* FEATURES */}
    <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-red-50/90">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

        Cập nhật realtime
      </div>

      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/50" />

        Chính xác & bảo mật
      </div>

      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/50" />

        Hỗ trợ toàn quốc
      </div>
    </div>
  </div>
</div>

      <div className="relative z-10 mx-auto -mt-20 w-full max-w-4xl px-4 md:-mt-24">
        <div className="rounded-2xl bg-white p-4 shadow-xl sm:p-6 md:p-8">
          
          <div className="mb-6 flex items-center gap-2">
            <div className="cursor-default rounded-md bg-gray-100 px-6 py-2.5 text-sm font-bold text-gray-800">
              Tra cứu đơn hàng
            </div>
            
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* Input field */}
            <div className="flex flex-1 items-center rounded-lg border border-gray-300 bg-white px-4 py-3 transition-colors focus-within:border-red-500 focus-within:ring-1 focus-within:ring-red-500">
              <Search size={20} className="mr-3 text-gray-400" />
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => {
                  const value = e.target.value;
                  setTrackingCode(value);
                  if (!value.trim()) {
                    router.push("/tracking");
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && trackingCode.trim()) {
                    handleSearch();
                  }
                }}
                placeholder="Nhập mã vận đơn..."
                className="w-full bg-transparent text-gray-800 outline-none placeholder:text-gray-400 text-base"
              />
            </div>

            {/* Submit button */}
            <button
              onClick={handleSearch}
              disabled={!trackingCode.trim()}
              className="flex items-center justify-center rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              Tìm kiếm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}