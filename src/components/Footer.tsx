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

  const handleQuickLinkClick = (e: React.MouseEvent, href: string) => {
    if (href === '/' && window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };


  return (
    <footer className="w-full text-slate-900 font-sans bg-[#f0f0f0]">
      {/* Top Info Bar Container */}
      <div className="px-4 md:px-12 lg:px-24 relative z-20 pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto bg-[#2563eb] py-10 px-8 md:px-12 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8 shadow-2xl">
          {/* Contacts Info */}
          <div className="flex items-start gap-4">
            <a href="tel:+919910744922" className="bg-white/20 p-3 rounded-md hover:bg-white/30 transition-colors">
              <FaPhoneAlt className="text-white text-xl" />
            </a>
            <div>
              <h3 className="font-bold text-lg mb-1">Contacts Info</h3>
              <a href="tel:+919910744922" className="block text-white/90 text-sm font-medium hover:text-white transition-colors">+91 9910744922</a>
              <a href="mailto:info@momentumitservices.in" className="block text-white/90 text-sm font-medium hover:text-white transition-colors">info@momentumitservices.in</a>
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
              <h3 className="font-bold text-lg mb-2">Locations</h3>
              <div className="space-y-3">
                <div>
                  <span className="font-bold text-xs uppercase tracking-wider block text-white/70 mb-0.5">Goa Head Office</span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Philip+Retreat,+Cunchelim,+St.+Jose+Vaddo+Mapusa+-+403507"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 text-sm font-medium leading-tight block hover:text-white transition-colors"
                  >
                    F-9, 1st Floor, Philip Retreat, Cunchelim, St. Jose Vaddo Mapusa - 403507
                  </a>
                </div>
                <div>
                  <span className="font-bold text-xs uppercase tracking-wider block text-white/70 mb-0.5">Delhi Branch Office</span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=101+Pratap+Nagar,+Mayur+Vihar,+Phase+1,+Delhi+110091"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/90 text-sm font-medium leading-tight block hover:text-white transition-colors"
                  >
                    101 Pratap Nagar, Mayur Vihar, Phase 1, Delhi 110091
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="bg-[#f0f0f0] pb-12 px-4 md:px-12 lg:px-24 pt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-12">
          {/* Column 1: Logo & Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Momentum IT Logo"
                width={180}
                height={60}
                className="object-contain"
                sizes="(max-width: 768px) 180px, 180px"
              />
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              We deliver a wide range of IT services, all of them designed with our customers' needs in mind to provide the right technical and business assistance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white p-3 rounded-md shadow-sm text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                <FaTwitter />
              </a>
              <a href="#" className="bg-white p-3 rounded-md shadow-sm text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                <FaFacebookF />
              </a>
              <a href="#" className="bg-white p-3 rounded-md shadow-sm text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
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
                  <Link href={service.href} className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium">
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
                  <Link
                    href={link.href}
                    onClick={(e) => handleQuickLinkClick(e, link.href)}
                    className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Offices */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative inline-block">
              Our Offices
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-blue-600 rounded-full"></span>
            </h3>
            <div className="space-y-6">
              {/* Goa Office */}
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0 text-blue-600">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-blue-600 uppercase font-bold">Goa Head Office</div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Philip+Retreat,+Cunchelim,+St.+Jose+Vaddo+Mapusa+-+403507"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors block"
                  >
                    F-9, 1st Floor, Philip Retreat, Cunchelim, St. Jose Vaddo Mapusa - 403507
                  </a>
                </div>
              </div>

              {/* Delhi Office */}
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0 text-blue-600">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-sm text-blue-600 uppercase font-bold">Delhi Branch Office</div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=101+Pratap+Nagar,+Mayur+Vihar,+Phase+1,+Delhi+110091"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors block"
                  >
                    101 Pratap Nagar, Mayur Vihar, Phase 1, Delhi 110091
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black py-6 px-4 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-medium text-white/90">
            © Momentum IT Services LLP {new Date().getFullYear()} | All Rights Reserved
          </p>
          <div className="text-sm font-medium text-white/90">
            <span>Conceived & Designed by </span>
            <span>
              <a href="https://www.suvrin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Suvrin Technologies</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
