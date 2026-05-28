export default function AboutContent() {
  return (
    <div className="rounded-3xl bg-white p-10 shadow-xl">
      <h2 className="mb-6 text-3xl font-bold text-gray-900">
        Giới thiệu hệ thống
      </h2>

      <div className="space-y-5 text-lg leading-9 text-gray-600">
        <p>
          Hệ thống vận đơn được xây dựng nhằm hỗ trợ doanh nghiệp quản lý
          quy trình giao nhận hàng hóa nhanh chóng và hiệu quả.
        </p>

        <p>
          Nền tảng cho phép theo dõi trạng thái đơn hàng theo thời gian thực,
          quản lý kho vận, tài xế, COD và lịch sử vận chuyển trên cùng
          một hệ thống.
        </p>

        <p>
          Với giao diện hiện đại và khả năng mở rộng linh hoạt, hệ thống
          phù hợp cho doanh nghiệp logistics, thương mại điện tử và vận tải.
        </p>
      </div>

      <div className="mt-8 h-1 w-24 rounded-full bg-red-500" />
    </div>
  );
}