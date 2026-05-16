"use client";

import Banner from "@/src/components/home/banner";
import TrackingSearch from "@/src/components/home/TrackingSearch";
import Countries from "@/src/components/home/countries";
import About from "@/src/components/home/about";
import Blog from "@/src/components/home/Blog";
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