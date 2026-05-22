"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import banner from "../../public/Momentum-Banners3-1.png";

export default function Hero() {
  const router = useRouter();

  const handleExploreClick = () => {
    // This will cause the home page to re-render/refresh
    router.refresh();
  };

  return (
    <div className="relative w-full h-auto bg-[#101423]">
      <div className="relative w-full aspect-[21/9] min-h-[400px]">
        {/* Banner Image */}
        <Image
          src={banner}
          alt="Momentum IT Banner"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Transparent Overlay Button */}
        <div className="absolute inset-0 flex items-center justify-start px-[10%] sm:px-[15%]">
          <div className="flex flex-col items-start mt-[70%] sm:mt-[40%] md:mt-[30%] lg:mt-[25%]">
            <button
              onClick={handleExploreClick}
              className="relative overflow-hidden bg-transparent border-2 border-blue-500/50 text-white font-bold py-3 px-8 sm:py-4 sm:px-10 rounded-full transition-all duration-300 hover:bg-blue-500/10 shadow-[0_0_20px_rgba(59,91,219,0.3)] hover:shadow-[0_0_30px_rgba(59,91,219,0.6)] transform hover:-translate-y-1 hover:scale-105 hover:ring-4 hover:ring-blue-500/20 group text-sm sm:text-base whitespace-nowrap"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Now
                <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
