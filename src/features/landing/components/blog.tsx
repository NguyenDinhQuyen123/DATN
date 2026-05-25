"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = ["Tin tức nổi bật", "Báo chí nói về chúng tôi", "J-Magazine"];

const blogs = [
  {
    title: "Thông báo ngừng chương trình khách hàng thành...",
    desc: "Kể từ tháng 4/2026, chương trình khách hàng thành viên sẽ chính thức ngừng hoạt động.",
    date: "01/04/2026",
    image: "/images/banner1.jpg",
  },
  {
    title: "Lên đơn quốc tế nhanh chóng - dễ dàng trên...",
    desc: "Với thao tác đơn giản, tính năng lên đơn gửi hàng quốc tế giúp bạn dễ dàng thực hiện.",
    date: "01/04/2026",
    image: "/images/banner2.jpg",
  },
  {
    title: "Địa phương hóa - Chiến lược mũi nhọn của J&T Express",
    desc: "J&T Express mang yếu tố quốc tế hòa nhập vào từng địa phương.",
    date: "22/05/2023",
    image: "/images/banner3.jpg",
  },
];

export default function Blog() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            BLOG
          </h2>

          {/* Tabs */}
          <div className="flex gap-3 mt-4 md:mt-0">
            {tabs.map((tab, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-full text-sm transition ${
                  activeTab === index
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Blog list */}
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
            >
              
              {/* Image */}
              <div className="relative h-56">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                
                {/* Date */}
                <p className="text-sm text-gray-500 mb-2">
                  📅 {item.date}
                </p>

                {/* Title */}
                <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-2">
                  {item.title}
                </h3>

                {/* Desc */}
                <p className="text-gray-600 text-sm line-clamp-3">
                  {item.desc}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}