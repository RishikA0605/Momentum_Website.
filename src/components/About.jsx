import Image from "next/image";
import Link from "next/link";
import React from "react";
import aboutimg from "../../public/about-us2.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="py-10 md:py-20 bg-white font-sans text-gray-800"
    >
      <div className="container mx-auto px-4 md:px-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Image */}
          <div className="relative w-full max-w-[550px] mx-auto lg:mx-0 aspect-square rounded-2xl overflow-hidden shadow-2xl border-[12px] border-gray-50">
            <Image
              src={aboutimg}
              alt="About Us"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 550px"
            />
          </div>

          {/* Right Column - Content */}
          <div className="flex flex-col text-center lg:text-left">
            <span className="text-3xl md:text-5xl font-bold text-blue-600 leading-tight block mb-4">
              ABOUT US
            </span>

            <p className="text-gray-600 tracking-wider text-sm md:text-base max-w-2xl mx-auto">
              Momentum IT Services LLP is a Microsoft & Google Cloud Partner with
              customer success experience & helping their client to transform
              their business. We do not only help you to grow your business but
              also help you out completely transform your business in a new way
              to utilize the power of latest offerings. The company’s areas of
              expertise include Systems and Network Installation, Computer
              Hardware and Peripherals, Security, Software Support, Server
              Support, Project Management and Messaging Solution. We deliver a
              wide range of IT services, all of them designed with our
              customers’ needs in mind to provide the right technical and
              business assistance.
            </p>

            <div className="flex justify-center lg:justify-start">
              <Link href="/about">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-200 transform hover:-translate-y-1 mt-5">
                  Explore Now
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
