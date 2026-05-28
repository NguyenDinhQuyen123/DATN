
import {
  Truck,
  PackageCheck,
  Clock3,
  BarChart3,
  Users,
} from "lucide-react";

const services = [
  {
    icon: <Truck size={30} />,
    title: "Vận chuyển nội thành",
    description:
      "Giao hàng nhanh trong ngày với hệ thống điều phối hiện đại và theo dõi realtime.",
    image:
      "https://image.luatvietnam.vn/uploaded/twebp/images/original/2024/03/08/giao-hang-truoc-thoi-han_0803131236.jpg",
  },
  {
    icon: <PackageCheck size={30} />,
    title: "Quản lý vận đơn",
    description:
      "Theo dõi trạng thái đơn hàng, cập nhật lịch sử và xử lý vận chuyển dễ dàng.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: <BarChart3 size={30} />,
    title: "Tối ưu chi phí vận chuyển",
    description:
        "Hệ thống hỗ trợ tối ưu tuyến giao hàng, giảm chi phí vận hành và nâng cao hiệu quả xử lý đơn hàng.",
    image:
        "https://suno.vn/blog/wp-content/uploads/2018/11/meo-ship-hang-an-toan-cho-cac-shop-online-707x400.jpg",
    },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#f4f7fb] mb-20">
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2000&auto=format&fit=crop"
            alt="hero"
            className="h-full w-full object-cover"
            loading="lazy"
        
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        <div className="relative mx-auto grid min-h-[560px] max-w-7xl items-center gap-16 px-6 py-16 lg:grid-cols-2">
          {/* LEFT */}
          <div className="text-white">
            <div className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              🚚 Hệ thống quản lý vận đơn hiện đại
            </div>

            <h1 className="text-2xl font-semibold leading-tight md:text-6xl">
              Hệ thống vận đơn 
              
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
              Hỗ trợ doanh nghiệp quản lý vận đơn, theo dõi giao hàng,
              tối ưu vận chuyển và nâng cao trải nghiệm khách hàng với
              nền tảng realtime hiện đại.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-red-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:bg-red-700">
                Khám phá dịch vụ
              </button>

              <button className="rounded-2xl border border-white/30 bg-white/10 px-8 py-4 font-semibold backdrop-blur transition duration-300 hover:bg-white/20">
                Liên hệ tư vấn
              </button>
            </div>

            {/* INFO */}
            <div className="mt-14 grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <Clock3 className="mb-3 text-red-400" size={28} />

                <h3 className="font-bold">Realtime</h3>

                <p className="mt-2 text-sm text-gray-300">
                  Cập nhật trạng thái liên tục
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <BarChart3 className="mb-3 text-red-400" size={28} />

                <h3 className="font-bold">Thống kê</h3>

                <p className="mt-2 text-sm text-gray-300">
                  Theo dõi hiệu suất vận chuyển
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                <Users className="mb-3 text-red-400" size={28} />

                <h3 className="font-bold">Hỗ trợ</h3>

                <p className="mt-2 text-sm text-gray-300">
                  Đội ngũ hỗ trợ 24/7
                </p>
              </div>
            </div>
          </div>

         
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="font-semibold uppercase tracking-[4px] text-red-500">
            Tổng quan dịch vụ
          </p>

          <h2 className="mt-4 text-4xl font-semibold text-gray-900">
            Hệ thống vận hành hiện đại cho doanh nghiệp
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-500">
            Chúng tôi cung cấp nền tảng quản lý vận đơn giúp doanh nghiệp
            theo dõi trạng thái giao hàng, quản lý tài xế, xử lý đơn hàng
            và tối ưu quá trình vận chuyển nhanh chóng, chính xác.
          </p>
        </div>

        {/* SERVICES */}
        <div className="grid gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-[32px] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <div className="relative h-[260px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-red-600 shadow-lg">
                  {service.icon}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-500">
                  {service.description}
                </p>
     
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=2000&auto=format&fit=crop"
            alt="cta"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/75" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-5xl font-semibold leading-tight">
            Tối ưu vận chuyển
            <span className="block text-red-500">
              nâng cao hiệu suất giao hàng
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Hệ thống quản lý vận đơn thông minh giúp doanh nghiệp vận hành
            hiệu quả, giảm thời gian xử lý và nâng cao trải nghiệm khách hàng.
          </p>

          <button className="mt-10 rounded-2xl bg-red-600 px-10 py-4 text-lg font-bold text-white transition duration-300 hover:scale-105 hover:bg-red-700">
            Bắt đầu ngay
          </button>
        </div>
      </section>
    </main>
  );
}