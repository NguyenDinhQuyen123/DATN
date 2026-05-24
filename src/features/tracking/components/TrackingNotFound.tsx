import { Package } from "lucide-react";

export default function TrackingNotFound() {
  return (
    <div className="rounded-[28px] bg-white p-20 text-center shadow-sm">
      <Package
        size={70}
        className="mx-auto mb-5 text-red-500"
      />

      <h2 className="text-3xl font-bold text-gray-800">
        Không tìm thấy vận đơn
      </h2>

      <p className="mt-3 text-gray-500">
        Vui lòng kiểm tra lại mã vận đơn
      </p>
    </div>
  );
}