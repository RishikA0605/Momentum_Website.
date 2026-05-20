"use client";
import React from 'react';
import Image from 'next/image';

const solutions = [
    { id: 1, title: 'Microsoft', image: '/client/Microsoft.png' },
    { id: 2, title: 'SonicWall', image: '/client/Sonicwall.png' },
    { id: 3, title: 'Sophos', image: '/client/Sophos.png' },
    { id: 4, title: 'Symantec', image: '/client/Symentec.png' },
    { id: 5, title: 'Adobe', image: '/client/abobe.png' },
    { id: 6, title: 'Autodesk', image: '/client/autodesk.webp' },
    { id: 7, title: 'CorelDRAW', image: '/client/coreldraw.png' },
    { id: 8, title: 'Dell', image: '/client/dell.png' },
    { id: 9, title: 'Google Workspace', image: '/client/google-workspace.webp' },
    { id: 10, title: 'HP', image: '/client/hp.webp' },
    { id: 11, title: 'Lenovo', image: '/client/lenovo.png' },
    { id: 12, title: 'Seqrite', image: '/client/seqrite.png' }
];

const Solution = () => {
    // Clone the list to ensure a smooth infinite scroll
    const doubledSolutions = [...solutions, ...solutions];

    return (
        <section className="py-10 bg-[#f8fafc] overflow-hidden relative">
            {/* Background elements for premium feel */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50 rounded-full blur-[120px] opacity-60 -z-10" />
            <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-indigo-50 rounded-full blur-[100px] opacity-50 -z-10" />

            <div className="container mx-auto px-4 max-w-7xl relative z-10 mb-16">
                {/* Header */}
                <div className="text-center flex flex-col items-center">
                    <span className="text-3xl md:text-5xl font-bold text-blue-600 leading-tight block mb-4">Our Solutions</span>

                    <p className="text-gray-600 tracking-wider text-sm md:text-base max-w-2xl mx-auto">
                        By being partners with IT World Leaders we help our customer access the latest technologies. Momentum IT Services LLP adds value to these publishers by providing implementation Services & Solutions. World class solution providers, partner with world class products. Momentum IT Services LLP has forged alliance with IT world leaders.
                    </p>
                </div>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full flex items-center group">
                {/* Gradient Masks for smooth fade edges */}
                <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#f8fafc] to-transparent z-20" />
                <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#f8fafc] to-transparent z-20" />

                <div className="flex animate-marquee group-hover:pause-animation">
                    {doubledSolutions.map((item, index) => (
                        <div
                            key={`${item.id}-${index}`}
                            className="flex-shrink-0 px-4 w-[280px] md:w-[320px] lg:w-[calc(100vw/4)] xl:w-[calc(1280px/4)]"
                        >
                            <div className="relative group/card flex flex-col items-center mb-6 mt-2">
                                {/* Main Card */}
                                <div className="bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-gray-100 w-full h-72 flex flex-col items-center justify-center relative z-0 group-hover/card:shadow-[0_20px_50px_-10px_rgba(37,99,235,0.15)] group-hover/card:border-blue-200 transition-all duration-500">
                                    <div className="relative w-32 h-32 transition-all duration-700 ease-in-out group-hover/card:rotate-[360deg] group-hover/card:scale-110">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-contain"
                                            sizes="150px"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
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
};

export default Solution;

