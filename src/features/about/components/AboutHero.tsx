export default function AboutHero() {
  return (
    <section
      className="relative h-[450px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <h1 className="text-5xl font-roboto font-bold text-white md:text-6xl">
            HỆ THỐNG VẬN ĐƠN
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
            Nền tảng quản lý vận chuyển thông minh giúp theo dõi đơn hàng,
            tối ưu giao nhận và quản lý logistics toàn diện.
          </p>
        </div>
      </div>
    </section>
  );
}