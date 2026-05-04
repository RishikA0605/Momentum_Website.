"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const products = [
    { id: 1, title: 'Antivirus', image: '/Antivirus.jpg', path: '/products/antiviruses' },
    { id: 2, title: 'Data Security', image: '/data.jpeg', path: '/products/storage-solutions' },
    { id: 3, title: 'Email Protection', image: '/email.png', path: '/products/email-services' },
    { id: 4, title: 'License Setup', image: '/license.jpg', path: '/products/software-licenses' },
    { id: 5, title: 'Networking', image: '/networkingresize.jpg', path: '/products/network-devices' },
];

export default function Products() {
    // Triple the data for a smooth infinite scroll
    const tripledProducts = [...products, ...products, ...products];

    return (
        <section id="products" className="py-13 bg-[#f0f0f0] relative font-sans overflow-hidden">
            {/* Background decoration (optional, keeping consistent with Service) */}
            <div className="absolute bottom-0 left-0 w-full h-full opacity-10 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#4b6cb7 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                <div className="text-center mb-16">
                    <span className="text-3xl md:text-5xl font-bold text-blue-600 leading-tight block mb-4">
                        Our Products
                    </span>
                </div>

                <div className="relative w-full flex items-center group">
                    <div className="flex animate-marquee group-hover:pause-animation py-8">
                        {tripledProducts.map((product, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 px-4 w-[280px] md:w-[320px] lg:w-[350px]"
                            >
                                <Link
                                    href={product.path}
                                    className="group relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white h-[350px] w-full block cursor-pointer transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                                >
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={product.image}
                                            alt={product.title}
                                            fill
                                            sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 350px"
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    </div>

                                    <div className="absolute inset-0 flex flex-col justify-end items-center p-6 text-white text-center pb-10">
                                        <h3 className="text-xl font-bold transition-colors duration-300 group-hover:text-blue-400">
                                            {product.title}
                                        </h3>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee 35s linear infinite;
                    display: flex;
                    width: max-content;
                }
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
                @media (max-width: 768px) {
                    .animate-marquee {
                        animation-duration: 20s;
                    }
                }
            `}</style>
        </section>
    );
}
