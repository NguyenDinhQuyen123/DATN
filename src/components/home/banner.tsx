"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/banner1.jpg",
    title: "Giao hàng siêu tốc",
    desc: "Nhanh chóng - An toàn - Toàn quốc",
  },
  {
    id: 2,
    image: "/images/banner2.jpg",
    title: "Dịch vụ chuyên nghiệp",
    desc: "Đảm bảo hàng hóa luôn an toàn",
  },
  {
    id: 3,
    image: "/images/banner3.jpg",
    title: "Kết nối toàn cầu",
    desc: "Vận chuyển quốc tế dễ dàng",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // Auto slide (FIX không bị giật)
  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Reset timer khi click
  const handleNext = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    nextSlide();
  };

  const handlePrev = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    prevSlide();
  };

  return (
    <div className="relative w-full h-[520px] overflow-hidden">
      
      {/* Slides */}
      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.18,1)]"
        style={{
          transform: `translateX(-${current * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="min-w-full h-full relative">
            
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start px-10 md:px-20 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl mb-6 animate-fadeInUp delay-100">
                {slide.desc}
              </p>

              <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition animate-fadeInUp delay-200">
                Gửi hàng ngay
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Prev */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
      >
        <ChevronLeft />
      </button>

      {/* Next */}
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow"
      >
        <ChevronRight />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === current ? "bg-red-500 w-6" : "bg-white w-3"
            }`}
          />
        ))}
      </div>
    </div>
  );
}