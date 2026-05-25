"use client";

import Image from "next/image";

const countries = [
  { code: "id", name: "Indonesia" },
  { code: "my", name: "Malaysia" },
  { code: "ph", name: "Philippines" },
  { code: "th", name: "Thailand" },
  { code: "sg", name: "Singapore" },
  { code: "kh", name: "Cambodia" },
  { code: "vn", name: "Vietnam" },
  { code: "mx", name: "Mexico" },
  { code: "sa", name: "Saudi Arabia" },
  { code: "ae", name: "UAE" },
];

export default function Countries() {
  return (
    <section className="py-16 bg-gray-100 text-center">
      
      {/* Title */}
      <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
        MẠNG LƯỚI PHỦ SÓNG CÁC NƯỚC
      </h2>

      <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
        J&T Express tự hào đã & đang mở rộng mạng lưới quốc tế để mang đến trải nghiệm tốt nhất
      </p>

      {/* Grid flags */}
      <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-10 justify-items-center max-w-5xl mx-auto">
        
        {countries.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            
            {/* Flag */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden shadow-lg hover:scale-110 transition">
              <Image
                src={`https://flagcdn.com/w80/${item.code}.png`}
                alt={item.name}
                width={80}
                height={80}
                className="object-cover w-full h-full"
              />
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}