"use client";

import Banner from "@/src/features/landing/components/banner";
import TrackingSearch from "@/src/features/landing/components/tracking-search";
import Countries from "@/src/features/landing/components/countries";
import About from "@/src/features/landing/components/about";
import Blog from "@/src/features/landing/components/blog";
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