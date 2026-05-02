"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
    { id: 1, title: 'Antivirus', image: '/Antivirus.jpg' },
    { id: 2, title: 'Data Security', image: '/data.jpeg' },
    { id: 3, title: 'Email Protection', image: '/email.png' },
    { id: 4, title: 'License Setup', image: '/license.jpg' },
    { id: 5, title: 'Networking', image: '/networkingresize.jpg' },
];

export default function Products() {
    const [startIndex, setStartIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            let newCardsToShow = 3;
            if (window.innerWidth < 768) {
                newCardsToShow = 1;
            } else if (window.innerWidth < 1024) {
                newCardsToShow = 2;
            }

            setCardsToShow(newCardsToShow);

            // Adjust start index if it's now out of bounds
            const newMaxIndex = Math.max(0, products.length - newCardsToShow);
            setStartIndex(prev => Math.min(prev, newMaxIndex));
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const maxIndex = Math.max(0, products.length - cardsToShow);

    const handlePrev = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
        }
    };

    const handleNext = () => {
        if (startIndex < maxIndex) {
            setStartIndex(startIndex + 1);
        }
    };

    return (
        <section id="products" className="py-20 bg-white font-sans relative">
            <div className="container mx-auto px-4 md:px-12 max-w-7xl">
                <div className="text-center mb-16">
                    <span className="text-blue-600 font-medium tracking-wider text-3xl mb-4 block uppercase">
                        Our Products
                    </span>
                </div>

                <div className="relative">
                    {/* Left Arrow */}
                    <button
                        onClick={handlePrev}
                        disabled={startIndex === 0}
                        className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-10 p-3 rounded-full shadow-lg border transition-all ${startIndex === 0
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-50'
                            : 'bg-white text-blue-600 border-gray-200 hover:bg-blue-50 hover:border-blue-200 cursor-pointer'
                            }`}
                        aria-label="Previous"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Cards Container */}
                    <div className="overflow-hidden mx-auto px-2 md:px-4">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${startIndex * (100 / cardsToShow)}%)` }}
                        >
                            {products.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex-shrink-0 px-2 md:px-4"
                                    style={{ width: `${100 / cardsToShow}%` }}
                                >
                                    <div className="group relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white h-[400px] w-full">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={product.image}
                                                alt={product.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        </div>

                                        <div className="absolute inset-0 flex flex-col justify-end items-center p-6 text-white text-center pb-8">
                                            <h3 className="text-2xl font-bold mb-0 transition-transform duration-300 group-hover:-translate-y-10 group-hover:mb-4">
                                                {product.title}
                                            </h3>

                                            <button className="absolute bottom-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-full text-sm font-semibold shadow-lg">
                                                View More
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Arrow */}
                    <button
                        onClick={handleNext}
                        disabled={startIndex === maxIndex}
                        className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-10 p-3 rounded-full shadow-lg border transition-all ${startIndex === maxIndex
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-50'
                            : 'bg-white text-blue-600 border-gray-200 hover:bg-blue-50 hover:border-blue-200 cursor-pointer'
                            }`}
                        aria-label="Next"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}
