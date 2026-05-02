"use client";

import React from "react";
import Image from "next/image";

interface PageLayoutProps {
  title: string;
  breadcrumb: string;
  description: string | React.ReactNode;
  imageSrc: string;
  bannerImage?: string;
  children?: React.ReactNode;
}

/**
 * PageLayout Component
 * 
 * A reusable layout template for interior pages.
 * Includes a styled banner, content grid (text + image), and integrated Navbar/Footer.
 * 
 * @param title - The main heading of the page.
 * @param breadcrumb - The navigation path string (e.g., "HOME / ABOUT US").
 * @param description - The main body text or custom React elements.
 * @param imageSrc - The featured image for the content section.
 * @param bannerImage - Optional custom background for the banner.
 * @param children - Optional additional sections to render below the main content.
 */
export default function PageLayout({
  title,
  breadcrumb,
  description,
  imageSrc,
  bannerImage = "/Momentum-IT-Banners3-1.png",
  children
}: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">


      {/* Banner Section */}
      <div className="relative w-full h-[350px] md:h-[450px] bg-[#101423] overflow-hidden">
        {/* Background Image with Overlay */}
        <Image
          src={bannerImage}
          alt={title}
          fill
          className="object-cover opacity-40 select-none"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r transparent" />

        {/* Banner Content */}
        <div className="container mx-auto px-4 md:px-8 max-w-7xl relative h-full flex flex-col justify-center">
          <div className="max-w-3xl">
            <nav className="flex mb-4 animate-in fade-in slide-in-from-left duration-700">
              <p className="text-blue-400 text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
                {breadcrumb}
              </p>
            </nav>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight animate-in fade-in slide-in-from-left duration-1000 delay-100">
              {title}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow py-16 md:py-28">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

            {/* Content Column (Text) */}
            <div className="flex flex-col animate-in fade-in slide-in-from-bottom duration-1000">
              <div className="prose prose-lg prose-slate max-w-none">
                {typeof description === "string" ? (
                  <p className="text-gray-600 leading-relaxed text-lg md:text-xl">
                    {description}
                  </p>
                ) : (
                  description
                )}
              </div>
            </div>

            {/* Visual Column (Image) */}
            <div className="relative group animate-in fade-in slide-in-from-right duration-1000 delay-200">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-[12px] border-white ring-1 ring-gray-100 transition-transform duration-500 group-hover:scale-[1.02]">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl -z-10" />
            </div>

          </div>

          {/* Optional Extended Content */}
          {children && (
            <div className="mt-20 md:mt-32 animate-in fade-in duration-1000 delay-500">
              {children}
            </div>
          )}
        </div>
      </main>

    </div>
  );
}
