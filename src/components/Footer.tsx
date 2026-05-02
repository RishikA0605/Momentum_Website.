"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FaPhoneAlt,
  FaClock,
  FaMapMarkerAlt,
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaArrowRight,
  FaCalendarAlt
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { name: "Cloud Storage", href: "/cloud-storage" },
    { name: "System Administration", href: "/system-administration" },
    { name: "Infrastructure Management", href: "/infrastructure-management" },
    { name: "Server Maintenance", href: "/server-maintenance" },
    { name: "Network Monitoring & Security", href: "/network-monitoring-security" },
    { name: "Authenticate", href: "/authentication" },
    { name: "Data Backup & Disaster Recovery", href: "/data-backup-disaster-recovery" },
    { name: "Data Migration", href: "/data-migration" },
    { name: "Microsoft Azure Cloud Consulting", href: "/azure-cloud-consulting" }
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Contact us", href: "/contact" }
  ];

  const recentBlogs = [
    {
      id: 1,
      title: "A Beginner's Guide to Running a Successful IT Infrastructure",
      date: "May 1, 2024",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=200&h=150&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Cloud Migration: Strategies for a Seamless Transition",
      date: "Apr 25, 2024",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=200&h=150&auto=format&fit=crop"
    }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <footer className="w-full text-white font-sans bg-[#0b0e1a] mt-24">
      {/* Top Info Bar Container */}
      <div className="px-4 md:px-12 lg:px-24 relative z-20 -translate-y-1/2">
        <div className="max-w-7xl mx-auto bg-[#2563eb] py-10 px-8 md:px-12 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8 shadow-2xl">
          {/* Contacts Info */}
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-md">
              <FaPhoneAlt className="text-white text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Contacts Info</h3>
              <p className="text-white/90 text-sm font-medium">+91 9910744922</p>
              <p className="text-white/90 text-sm font-medium">info@momentumitservices.in</p>
            </div>
          </div>

          {/* Opening Hour */}
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-md">
              <FaClock className="text-white text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Opening Hour</h3>
              <p className="text-white/90 text-sm font-medium">Mon-Fri: 9:30AM - 6:30PM</p>
              <p className="text-white/90 text-sm font-medium">Sat-Sun: 1:30AM - 3:30PM</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4">
            <div className="bg-white/20 p-3 rounded-md">
              <FaMapMarkerAlt className="text-white text-xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Location</h3>
              <p className="text-white/90 text-sm font-medium leading-tight">
                F-9, 1st Floor, Philip Retreat, Cunchelim, St. Jose Vaddo Mapusa - 403507
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="bg-[#0b0e1a] pb-12 px-4 md:px-12 lg:px-24 -mt-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-12">
          {/* Column 1: Logo & Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Image
                src="/Momentum-logo-cc-02.png"
                alt="Momentum IT Logo"
                width={180}
                height={60}
                className="object-contain"
                sizes="(max-width: 768px) 180px, 180px"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              We deliver a wide range of IT services, all of them designed with our customers' needs in mind to provide the right technical and business assistance.
            </p>
            <div className="space-y-3">
              <form onSubmit={handleNewsletterSubmit} className="flex w-full">
                <input
                  type="email"
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white text-gray-800 px-4 py-3 rounded-l-md w-full outline-none"
                  required
                />
                <button type="submit" className="bg-[#2563eb] px-4 py-3 rounded-r-md transition-colors hover:bg-blue-700">
                  <FaArrowRight className="text-white" />
                </button>
              </form>
              {isSubmitted && (
                <p className="text-blue-500 text-sm font-medium animate-fade-in">
                  Thankyou for your message. it has been sent.
                </p>
              )}
            </div>
            <div className="flex gap-4">
              <a href="#" className="bg-[#1e2330] p-3 rounded-md hover:bg-blue-600 transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="bg-[#1e2330] p-3 rounded-md hover:bg-blue-600 transition-colors">
                <FaFacebookF />
              </a>
              <a href="#" className="bg-[#1e2330] p-3 rounded-md hover:bg-blue-600 transition-colors">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Column 2: Our Service */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative inline-block">
              Our Service
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-blue-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className="text-gray-400 hover:text-blue-500 transition-colors text-sm">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-blue-600 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-400 hover:text-blue-500 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Recent Blog */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative inline-block">
              Recent Blog
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-blue-600 rounded-full"></span>
            </h3>
            <div className="space-y-6">
              {recentBlogs.map((blog) => (
                <div key={blog.id} className="flex gap-4">
                  <div className="relative w-20 h-16 flex-shrink-0">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover rounded-md"
                      sizes="80px"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] text-blue-500 uppercase font-bold">
                      <FaCalendarAlt />
                      {blog.date}
                    </div>
                    <Link href="#" className="text-sm font-semibold hover:text-blue-500 transition-colors line-clamp-2">
                      {blog.title}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#2563eb] py-6 px-4 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium text-white/90">
            © Momentum IT Services {new Date().getFullYear()} | All Rights Reserved
          </p>
          <div className="flex gap-6 text-sm font-medium text-white/90">
            <Link href="/services" className="hover:underline">Digital Marketing</Link>
            <Link href="/services" className="hover:underline">PC Repairs</Link>
            <Link href="/services" className="hover:underline">Web Development</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
