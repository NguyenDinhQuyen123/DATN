"use client";

import {
  MapPin,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

const features = [
  {
    title: "34 TỈNH THÀNH",
    desc: "Dịch vụ phủ sóng khắp 34 tỉnh thành",
    icon: MapPin,
  },
  {
    title: "ĐA DẠNG PHƯƠNG TIỆN",
    desc: "Đa dạng phương tiện vận chuyển hàng hóa",
    icon: Truck,
  },
  {
    title: "NHÂN SỰ CHUYÊN NGHIỆP",
    desc: "Nhân sự được đào tạo bài bản & chuyên nghiệp",
    icon: Users,
  },
  {
    title: "BƯU CỤC RỘNG KHẮP",
    desc: "Mạng lưới bưu cục rộng khắp hoạt động trên toàn quốc",
    icon: Warehouse,
  },
];

export default function About() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
        
        {/* LEFT */}
        <div className="bg-gray-200 p-10 md:p-14 rounded">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            VỀ CHÚNG TÔI
          </h2>

          <p className="text-gray-700 leading-relaxed">
            J&T Express là thương hiệu chuyển phát nhanh dựa trên sự phát triển
            của công nghệ và Internet...
          </p>

          <div className="w-12 h-1 bg-red-500 mt-8"></div>
        </div>

        {/* RIGHT */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-4">
                
                {/* ICON */}
                <div className="w-16 h-16 rounded-full bg-white shadow flex items-center justify-center">
                  <Icon className="text-red-500" size={28} />
                </div>

                {/* TEXT */}
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {item.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}