"use client";

import Countries from "@/src/features/landing/components/Countries";
import About from "../../../features/landing/components/About";
import Blog from "../../../features/landing/components/Blog";
import Banner from "@/src/features/landing/components/HeroSlider";
import TrackingSearch from "@/src/features/landing/components/TrackingSearch";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Banner />
      <div className="flex justify-center mt-40  px-4">
        <TrackingSearch />
      </div>
      <div className="w-full h-px bg-gray-300 mb-20" />
      <Countries />
      <div className="w-full h-px bg-gray-300 mb-20" />
      <About />
      <div className="w-full h-px bg-gray-300 mb-20" />
      <Blog />
    </div>

  );
}