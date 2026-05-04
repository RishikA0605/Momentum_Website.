"use client";
import React from 'react';
import Image from 'next/image';

const clients = [
    { id: 1, title: 'Emparic', image: '/OurClient/Emparic.png' },
    { id: 2, title: 'Endure', image: '/OurClient/Endure.png' },
    { id: 3, title: 'Partner', image: '/OurClient/Partner-removebg.png' },
    { id: 4, title: 'SaaS', image: '/OurClient/Saas.png' },
    { id: 5, title: 'USHA', image: '/OurClient/USHA.png' }
];

const Client = () => {
    // Clone the list to ensure a smooth infinite scroll
    const doubledClients = [...clients, ...clients, ...clients]; // Triple for smoother loop if items are few

    return (
        <section className="py-24 bg-[#1a4cd3] relative overflow-hidden">
            {/* Optional Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10 mb-12">
                {/* Header */}
                <div className="text-center flex flex-col items-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">Our Clients</h2>
                    <div className="w-20 h-1 bg-white/30 rounded-full mt-4"></div>
                </div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full flex items-center group">
                {/* Gradient Masks for smooth fade edges */}
                <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#1a4cd3] to-transparent z-20" />
                <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#1a4cd3] to-transparent z-20" />

                <div className="flex animate-marquee group-hover:pause-animation">
                    {doubledClients.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="flex-shrink-0 px-4 w-[200px] md:w-[250px]"
                        >
                            <div className="bg-white rounded-3xl p-8 flex items-center justify-center aspect-square transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] shadow-xl group/card cursor-pointer">
                                <div className="relative w-full h-full transition-all duration-500 group-hover/card:scale-110 grayscale group-hover/card:grayscale-0 opacity-70 group-hover/card:opacity-100">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-contain"
                                        sizes="200px"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                    display: flex;
                    width: max-content;
                }
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
                @media (max-width: 768px) {
                    .animate-marquee {
                        animation-duration: 15s;
                    }
                }
            `}</style>
        </section>
    );
};

export default Client;
