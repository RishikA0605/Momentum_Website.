import Image from "next/image";
import Link from "next/link";
import React from "react";
import aboutimg from "../../public/about-us2.jpg";

export default function About() {
  return (
    <section
      id="about"
      className="py-14 md:py-20 bg-white font-sans text-gray-800"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Image */}
          <div className="relative w-full aspect-square md:aspect-4/3 lg:aspect-square rounded-xl overflow-hidden shadow-lg">
            <Image
              src={aboutimg}
              alt="About Us"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Right Column - Content */}
          <div className="flex flex-col text-center lg:text-left">
            <span className="text-blue-600 font-bold tracking-wider text-2xl md:text-3xl uppercase mb-4">
              ABOUT US
            </span>

            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
              Momentum IT Services is a Microsoft & Google Cloud Partner with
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
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-200 transform hover:-translate-y-1">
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
