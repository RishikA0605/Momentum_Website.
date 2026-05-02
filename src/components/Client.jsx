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
    return (
        <section className="py-24 bg-[#1a4cd3] relative overflow-hidden">
            {/* Optional Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center mb-16 flex flex-col items-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">Our Clients</h2>
                </div>

                {/* Grid - Simplified Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                    {clients.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-3xl p-8 md:p-10 flex items-center justify-center aspect-square md:aspect-auto md:h-48 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] shadow-xl group cursor-pointer"
                        >
                            <div className="relative w-full h-full transition-all duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 20vw, 250px"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Client;
