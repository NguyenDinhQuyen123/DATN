"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const tabs = [
  "Tra cứu đơn hàng",
  "Tra cứu bưu cục",
  "Bảng giá",
];

export default function TrackingSearch() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="w-full flex justify-center -mt-16 z-20 relative">
      
      <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-5xl p-4">
        
        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-xl text-sm md:text-base transition ${
                activeTab === index
                  ? "bg-gray-100 font-semibold"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search box */}
        <div className="flex items-center gap-3">
          
          {/* Input */}
          <div className="flex items-center flex-1 border rounded-lg px-3 py-3">
            <Search className="text-gray-400 mr-2" size={18} />
            <input
              type="text"
              placeholder="Nhập mã vận đơn của bạn (cách nhau bởi dấu phẩy), tối đa 10 vận đơn."
              className="w-full outline-none text-sm md:text-base"
            />
          </div>

          {/* Button */}
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition">
            Tìm kiếm
          </button>
        </div>
      </div>
    </div>
  );
}