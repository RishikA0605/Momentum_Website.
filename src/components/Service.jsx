"use client"
import React, { useRef } from 'react'

import Link from 'next/link';
import {
    Cloud,
    UserCog,
    ServerCog,
    Server,
    Shield,
    Lock,
    DatabaseBackup,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';

const servicesData = [
    {
        title: "Cloud Storage",
        description: "Cloud storage is a type of data storage in which the digital data is stored on remote servers that are maintained and managed by a cloud storage provider.",
        icon: Cloud,
        path: "/cloud-storage"
    },
    {
        title: "System Administration",
        description: "System administration is a field of IT services that involves the management, maintenance, and support of computer systems and networks.",
        icon: UserCog,
        path: "/system-administration"
    },
    {
        title: "Infrastructure Management",
        description: "Infrastructure management is a branch of IT services that deals with the maintenance, operation, and administration of an organization's critical information systems.",
        icon: ServerCog,
        path: "/infrastructure-management"
    },
    {
        title: "Server Maintenance",
        description: "Server maintenance is a crucial aspect of IT services that involves the regular upkeep and management of server systems to ensure their optimal performance and reliability.",
        icon: Server,
        path: "/server-maintenance"
    },
    {
        title: "Network Monitoring & Security",
        description: "Network monitoring and security are critical components of IT services that focus on ensuring the availability, performance.",
        icon: Shield,
        path: "/network-monitoring-security"
    },
    {
        title: "Authentication",
        description: "Authentication is a process in IT services that is used to verify the identity of a user, device, or system before granting access to resources or data.",
        icon: Lock,
        path: "/authentication"
    },
    {
        title: "Data Backup & Disaster Recovery",
        description: "Data backup and disaster recovery are two important aspects of IT services that help organizations ensure the safety and availability of their data.",
        icon: DatabaseBackup,
        path: "/data-backup-disaster-recovery"
    }
];

export default function Service() {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left'
                ? scrollLeft - clientWidth
                : scrollLeft + clientWidth;

            scrollRef.current.scrollTo({
                left: scrollTo,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="services" className="py-24 bg-[#d6e2f3] relative font-sans overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 right-0 w-full h-full opacity-10 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#4b6cb7 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <div className="max-w-3xl">
                        <span className="text-3xl md:text-5xl font-extrabold text-[#1a233a] leading-tight ">
                            Our Services
                        </span>
                        <p className="text-gray-600 tracking-wider text-sm  mb-4 block">
                            We provide customers an extensive set of ITIL -based infrastructure management services with a combination of US and off -shor team members concentrate on continuous advancement.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="w-12 h-12 rounded-full bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
                            aria-label="Previous services"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-12 h-12 rounded-full bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
                            aria-label="Next services"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Services Slider */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-12 pt-8"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1.5rem)] snap-center"
                        >
                            <div className="bg-white rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.06)] p-8 pt-16 relative flex flex-col items-center text-center h-full transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] border border-blue-50/50">
                                {/* Overlapping Icon Badge */}
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-xl border-4 border-white rotate-3 group-hover:rotate-0 transition-transform duration-500">
                                    <service.icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-bold text-[#1a233a] mb-5 hover:text-blue-600 transition-colors">
                                    <Link href={service.path}>
                                        {service.title}
                                    </Link>
                                </h3>
                                <p className="text-gray-500 text-base leading-relaxed mb-6">
                                    {service.description}
                                </p>

                                <div className="mt-auto">
                                    <Link
                                        href={service.path}
                                        className="inline-flex items-center text-blue-600 font-bold text-sm hover:gap-2 transition-all duration-300"
                                    >
                                        LEARN MORE <ChevronRight size={16} className="ml-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
}

