import { Package } from "lucide-react";

export default function TrackingEmpty() {
  return (
    <div className="rounded-[28px] bg-white p-20 text-center shadow-sm">
      <Package
        size={70}
        className="mx-auto mb-5 text-gray-300"
      />

      <h2 className="text-3xl font-bold text-gray-800">
        Nhập mã vận đơn để tra cứu
      </h2>

      <p className="mt-3 text-gray-500">
        Hệ thống sẽ hiển thị đầy đủ thông tin giao
        hàng và trạng thái đơn hàng
      </p>
    </div>
  );
}