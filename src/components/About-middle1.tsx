"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { FaCheck, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const AccordionItem = ({ title, content }: { title: string, content: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex justify-between items-center text-left hover:text-orange-400 transition-colors"
            >
                <span className="text-lg md:text-xl font-bold text-orange-400 uppercase tracking-tight">{title}</span>
                {isOpen ? <FaChevronUp className="text-white" /> : <FaChevronDown className="text-white" />}
            </button>
            {isOpen && (
                <div className="pb-8 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                        {content}
                    </p>
                </div>
            )}
        </div>
    );
};

export default function AboutMiddle1() {
    return (
        <div className="w-full">
            {/* Section 1: Who We Are */}
            <section className="py-20 bg-[#D6E2F3] overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        <div className="w-full lg:w-1/2 space-y-8">
                            <h2 className="text-4xl font-extrabold text-[#1a233a] tracking-tight uppercase">
                                WHO WE ARE
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Momentum IT Services LLP is a leading global information technology, consulting and cloud services company. Our global technology partners – Microsoft, Amazon & Google Workspace with customer success experience & helping their client to transform their business. We do not only help you to grow your business but also help you out completely transform your business in a new way to utilize the power of latest offerings.
                            </p>
                            <button className="bg-[#fbbf24] hover:bg-orange-400 text-gray-900 font-bold py-4 px-10 rounded-full transition-all shadow-lg hover:shadow-orange-200 transform hover:-translate-y-1 uppercase text-sm tracking-widest">
                                Get Started
                            </button>
                        </div>
                        <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/AboutPg/about6.png"
                                alt="Who We Are"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Networking Solutions (Accordion) */}
            <section className="py-24 bg-[#0b0e1a] text-white">
                <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl md:text-3xl font-medium leading-relaxed max-w-4xl mx-auto">
                            We provide you complete networking solutions. Customers should be able to focus on their core business, not their technology.
                        </h2>
                    </div>
                    <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">
                        <AccordionItem
                            title="Computer Annual Maintenance Contract (AMC) Service"
                            content="This Division is engaged in providing cost-effective Computer Hardware & Networking AMC solutions to its valued clients in various sector such as Corporate, Hospitality, Academic etc. We help you to extend your enterprise through intelligent network, security and applications services that maximize your employee productivity with the collaborative efficiency."
                        />
                        <AccordionItem
                            title="Cloud Backup Solution & How do it Works"
                            content="Cloud backup is the process of protecting your organisation's data by encrypting information and sending it over the internet to a secure offsite server. Backing up to the cloud mitigates the risk of onsite threats like fire, flood, hardware issues, user error and most commonly now – ransomware attacks."
                        />
                        <AccordionItem
                            title="Networking Solutions"
                            content="That's why we take the time to fully understand your business and accompanying technological needs so we can provide custom tailored solutions that meet your specific business. We pride ourselves on creating cost-effective solutions, not just delivering technology. We aim to always offer the highest possible standard of service, and we do that by giving you our undivided attention whenever you need us. We are so confident in our work that we guarantee absolute 100% satisfaction. We provide here Network installation, Wi-Fi solutions, managed IT service, IT consulting."
                        />
                    </div>
                </div>
            </section>

            {/* Section 3: Why Microsoft 365 is Required? */}
            <section className="py-24 bg-[#D6E2F3] overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-16 items-start">
                        <div className="w-full lg:w-1/2 space-y-10">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#1a233a] leading-tight">
                                Why Microsoft 365 is Required?
                            </h2>
                            <ul className="space-y-8">
                                {[
                                    "As long as you have a working internet connection, you and your workforce will have the ability to work from anywhere. As it's entirely cloud-based, you can access emails, files and Office programs from any location on any device.",
                                    "With Office 365, it's Microsoft taking on all of the responsibility for security and reliability.",
                                    "Office 365 features mix and match plans so you don't need to compromise to settle for a particular plan. Our expert sales team will help you to choose best suitable plan that suits your requirement"
                                ].map((text, i) => (
                                    <li key={i} className="flex gap-4 items-start group">
                                        <div className="mt-1.5 p-1 bg-orange-400 rounded-sm text-white group-hover:scale-110 transition-transform">
                                            <FaCheck size={12} />
                                        </div>
                                        <p className="text-gray-600 leading-relaxed font-medium">
                                            {text}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="w-full lg:w-1/2 flex flex-col gap-8">
                            <div className="relative h-[300px] rounded-3xl overflow-hidden shadow-xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                                <Image src="/AboutPg/about4.jpg" alt="M365" fill className="object-cover" />
                            </div>
                            <div className="relative h-[250px] rounded-3xl overflow-hidden shadow-xl transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                                <Image src="/AboutPg/about5.jpg" alt="Microsoft Services" fill className="object-cover" />
                                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg border border-white/50">
                                    <div className="w-8 h-8 relative">
                                        <Image src="/vercel.svg" alt="MS" fill className="object-contain" />
                                    </div>
                                    <span className="font-bold text-gray-800">Microsoft</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission Bar */}
                <div className="mt-20 flex flex-col md:flex-row min-h-[160px]">
                    <div className="w-full md:w-1/4 bg-white flex items-center justify-center py-8">
                        <h3 className="text-5xl md:text-6xl font-bold text-orange-400 tracking-tighter italic">mission</h3>
                    </div>
                    <div className="w-full md:w-3/4 bg-[#fbbf24] flex items-center px-8 md:px-16 py-12">
                        <p className="text-gray-900 text-lg md:text-xl font-medium leading-relaxed max-w-5xl">
                            Our mission is we can make your job easier for our clients we focus on deploying cloud services with a mixture of advanced technology in scalable manner combined with value of investment which brings value to the small or big business this change. Developing a team of dedicated and motivated task force with high ethical norms.
                        </p>
                    </div>
                </div>
            </section>

            {/* Section 4: Our IT Services */}
            <section className="py-24 bg-[#D6E2F3] text-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                    <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                        <div className="w-full lg:w-1/2 flex flex-col gap-6">
                            <div className="relative h-[300px] rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
                                <Image src="/AboutPg/about2.jpg" alt="Interface" fill className="object-cover" />
                            </div>
                            <div className="relative h-[300px] rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl">
                                <Image src="/AboutPg/about3.jpg" alt="Connectivity" fill className="object-cover" />
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2 space-y-12">
                            <h2 className="text-5xl md:text-6xl font-bold text-black tracking-tight">
                                Our IT Services
                            </h2>
                            <ul className="space-y-8">
                                {[
                                    "Momentum IT Services LLP is a Microsoft & Google Cloud Partner with customer success experience & helping their client to transform their business",
                                    "We do not only help you to grow your business but also help you out completely transform your business in a new way to utilize the power of latest offerings.",
                                    "The company's areas of expertise include Systems and Network Installation, Computer Hardware and Peripherals, Security, Software Support, Server Support, Project Management and Messaging Solution.",
                                    "We deliver a wide range of IT services, all of them designed with our customers' needs in mind to provide the right technical and business assistance.",
                                    "Outsource your it systems and services to us to drive better business results and reduce operating costs"
                                ].map((text, i) => (
                                    <li key={i} className="flex gap-4 items-start group">
                                        <div className="mt-1 p-1 bg-[#2563eb] rounded-sm text-white group-hover:bg-orange-400 transition-colors">
                                            <FaCheck size={14} />
                                        </div>
                                        <p className="text-gray-400 leading-relaxed text-base md:text-lg group-hover:text-white transition-colors font-medium">
                                            {text}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
