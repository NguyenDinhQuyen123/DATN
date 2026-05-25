"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

import { shipmentData } from "../../shipment/data/shipment.data";

const tabs = [
  "Tra cứu đơn hàng",
  "Tra cứu bưu cục",
  "Bảng giá",
];

export default function TrackingSearch() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState(0);
  const [trackingCode, setTrackingCode] = useState("");

  const handleSearch = () => {
    if (!trackingCode.trim()) {
      alert("Vui lòng nhập mã vận đơn");
      return;
    }

    // tìm shipment theo trackingCode
    const shipment = shipmentData.find(
      (item) =>
        item.trackingCode.toLowerCase() ===
        trackingCode.trim().toLowerCase()
    );

    if (!shipment) {
      alert("Không tìm thấy vận đơn");
      return;
    }

    // chuyển trang
    router.push(`/tracking/${shipment.trackingCode}`);
  };

  return (
    <div className="relative z-20 -mt-16 flex w-full justify-center">
      <div className="w-[90%] max-w-5xl rounded-2xl bg-white p-4 shadow-lg">
        
        {/* Tabs */}
        <div className="mb-4 flex gap-2">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`rounded-xl px-6 py-3 text-sm transition md:text-base ${
                activeTab === index
                  ? "bg-gray-100 font-semibold"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex flex-col gap-3 md:flex-row">
          
          <div className="flex flex-1 items-center rounded-lg border px-3 py-3">
            <Search className="mr-2 text-gray-400" size={18} />

            <input
              type="text"
              value={trackingCode}
              onChange={(e) => setTrackingCode(e.target.value)}
              placeholder="Nhập mã vận đơn..."
              className="w-full text-sm outline-none md:text-base"
            />
          </div>

          <button
            onClick={handleSearch}
            className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white transition hover:bg-red-700"
          >
            Tìm kiếm
          </button>
        </div>
      </div>
    </div>
  );
}