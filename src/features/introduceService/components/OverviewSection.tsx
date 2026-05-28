
import { BarChart3, PackageCheck, Truck } from "lucide-react";
import ServiceCard from "./ServiceCard";
const services = [
  {
    icon: Truck,
    title: "Vận chuyển nội thành",
    description:
      "Giao hàng nhanh trong ngày với hệ thống điều phối hiện đại và theo dõi realtime.",
    image:
      "https://image.luatvietnam.vn/uploaded/twebp/images/original/2024/03/08/giao-hang-truoc-thoi-han_0803131236.jpg",
  },
  {
    icon: PackageCheck,
    title: "Quản lý vận đơn",
    description:
      "Theo dõi trạng thái đơn hàng, cập nhật lịch sử và xử lý vận chuyển dễ dàng.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    icon: BarChart3,
    title: "Tối ưu chi phí vận chuyển",
    description:
      "Hệ thống hỗ trợ tối ưu tuyến giao hàng, giảm chi phí vận hành và nâng cao hiệu quả xử lý đơn hàng.",
    image:
      "https://suno.vn/blog/wp-content/uploads/2018/11/meo-ship-hang-an-toan-cho-cac-shop-online-707x400.jpg",
  },
];
export default function OverviewSection() {
  return (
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
          theo dõi trạng thái giao hàng và tối ưu vận chuyển.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            image={service.image}
          />
        ))}
      </div>
    </section>
  );
}