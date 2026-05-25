export default function CTASection() {
  return (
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
          Hệ thống quản lý vận đơn thông minh giúp doanh nghiệp vận hành hiệu quả.
        </p>

        <button className="mt-10 rounded-2xl bg-red-600 px-10 py-4 text-lg font-bold text-white transition hover:bg-red-700">
          Bắt đầu ngay
        </button>
      </div>
    </section>
  );
}