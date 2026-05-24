import {
  Clock3,
  BarChart3,
  Users,
} from "lucide-react";

import InfoCard from "./InfoCard";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2000&auto=format&fit=crop"
          alt="hero"
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-center gap-16 px-6 py-16 lg:grid-cols-2">
        <div className="text-white">
          <div className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
            🚚 Hệ thống quản lý vận đơn hiện đại
          </div>

          <h1 className="text-2xl font-semibold leading-tight md:text-6xl">
            Hệ thống vận đơn
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
            Hỗ trợ doanh nghiệp quản lý vận đơn, theo dõi giao hàng,
            tối ưu vận chuyển và nâng cao trải nghiệm khách hàng.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-2xl bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700">
              Khám phá dịch vụ
            </button>

            <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur hover:bg-white/20">
              Liên hệ tư vấn
            </button>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            <InfoCard
              icon={Clock3}
              title="Realtime"
              description="Cập nhật trạng thái liên tục"
            />

            <InfoCard
              icon={BarChart3}
              title="Thống kê"
              description="Theo dõi hiệu suất vận chuyển"
            />

            <InfoCard
              icon={Users}
              title="Hỗ trợ"
              description="Đội ngũ hỗ trợ 24/7"
            />
          </div>
        </div>
      </div>
    </section>
  );
}