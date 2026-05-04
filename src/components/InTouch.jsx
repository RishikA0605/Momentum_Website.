"use client";

import React from 'react';
import Image from 'next/image';

export default function InTouch() {
    return (
        <section className="relative font-sans py-12 bg-[#f0f0f0]">
            {/* Blue Background Top Half */}
            <div className="absolute top-0 left-0 w-full h-[55%] md:h-[450px] bg-[#224ee3] -z-10 overflow-hidden">
                {/* Circuit board pattern (CSS based) */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                    }}
                ></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <div className="flex flex-col lg:flex-row items-center justify-center relative">

                    {/* Left Image Section */}
                    <div className="hidden lg:block w-full lg:w-[50%] relative h-[400px] md:h-[500px] lg:h-[550px] shadow-lg">
                        <Image
                            src="/smartphone.webp"
                            alt="Cyber Security Smartphone"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 55vw"
                        />
                    </div>

                    {/* Right Form Card Section */}
                    <div className="w-full lg:w-[40%] bg-white p-5 md:p-8 shadow-[0px_20px_50px_rgba(0,0,0,0.1)] z-10 lg:-ml-12 mt-8 lg:mt-0 relative border border-gray-100 rounded-xl">

                        {/* Get In Touch Badge */}
                        <div className="inline-flex border border-gray-100 shadow-sm rounded-3xl px-4 py-1.5 mb-6 bg-white">
                            <span className="text-[11px] font-bold tracking-[0.2em] text-gray-800 uppercase">
                                GET IN TOUCH
                            </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl md:text-3xl font-semibold text-[#111827] mb-3 tracking-tight">
                            Bringing Your <span className="text-[#224ee3]">Vision</span>
                        </h2>

                        {/* Description text */}
                        <p className="text-gray-500 text-xs leading-relaxed mb-6 pr-4">
                            For your car we will do everything advice design in us repairs and maintenance. We are the some.
                        </p>

                        {/* Form */}
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full px-4 py-2 border border-gray-200 text-xs text-gray-700 outline-none focus:border-[#224ee3] focus:ring-1 focus:ring-[#224ee3] transition-colors"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full px-4 py-2 border border-gray-200 text-xs text-gray-700 outline-none focus:border-[#224ee3] focus:ring-1 focus:ring-[#224ee3] transition-colors"
                                />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="tel"
                                    placeholder="Your Phone"
                                    className="w-full px-4 py-2 border border-gray-200 text-xs text-gray-700 outline-none focus:border-[#224ee3] focus:ring-1 focus:ring-[#224ee3] transition-colors"
                                />
                                <input
                                    type="text"
                                    placeholder="Your Subject"
                                    className="w-full px-4 py-2 border border-gray-200 text-xs text-gray-700 outline-none focus:border-[#224ee3] focus:ring-1 focus:ring-[#224ee3] transition-colors"
                                />
                            </div>
                            <div>
                                <textarea
                                    placeholder="Message"
                                    rows={3}
                                    className="w-full px-4 py-2 border border-gray-200 text-xs text-gray-700 outline-none focus:border-[#224ee3] focus:ring-1 focus:ring-[#224ee3] transition-colors resize-y"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-white hover:bg-gray-50 text-[#0f172a] border border-[#0f172a] font-medium py-2.5 text-xs transition-colors duration-200 shadow-md"
                            >
                                Submit now
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
