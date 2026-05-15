"use client";
import React from "react";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";
import { Eye, Radar, CheckCircle, Shield, Lock, Search } from "lucide-react";

export default function NetworkMonitoringSecurityPage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg md:text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "You can't protect a network you can't see — and you can't afford to find threats after the fact"
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        Continuous network monitoring and layered security measures that keep your organisation available and protected.
      </p>
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        Modern attacks are quieter and more targeted. That's why real, continuous monitoring of what's actually happening across your infrastructure is just as important as the protective measures themselves.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Network Monitoring & Security"
      breadcrumb="HOME / NETWORK MONITORING & SECURITY"
      description={introDescription}
      imageSrc="/cloud/Network-Monitoring.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-base md:text-lg leading-relaxed">
          <p>
            There's a version of network security that a lot of organisations are still running: set up a firewall, install some antivirus software, and hope for the best. The problem is that the threat landscape has moved well past that. Without visibility into your network's performance and behaviour, you're not managing risk; you're just hoping nothing goes wrong.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 my-10">
            <div className="p-8 md:p-10 border border-blue-50 rounded-2xl md:rounded-[2rem] bg-[#f8fafc] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:rotate-3">
                <Search className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-xl md:text-2xl text-[#1a233a] mb-4 group-hover:text-blue-600 transition-colors">Deep Visibility</h4>
              <p className="text-gray-500 leading-relaxed font-medium text-sm md:text-base">Monitoring gives you the data — traffic anomalies, unexpected connections, and performance dips that suggest something isn't right.</p>
            </div>
            
            <div className="p-8 md:p-10 border border-blue-50 rounded-2xl md:rounded-[2rem] bg-[#f8fafc] shadow-sm hover:shadow-xl transition-all duration-500 group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:-rotate-3">
                <Lock className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
              </div>
              <h4 className="font-bold text-xl md:text-2xl text-[#1a233a] mb-4 group-hover:text-blue-600 transition-colors">Adaptive Controls</h4>
              <p className="text-gray-500 leading-relaxed font-medium text-sm md:text-base">Security measures provide the controls: firewalls, access policies, and response procedures that kick in when threats are flagged.</p>
            </div>
          </div>

          <p>
            The goal of all of it is the same: keeping your network available and performing well, preventing data loss before it happens, and making sure that a vulnerability in one part of your IT environment doesn't become an organisation-wide incident.
          </p>
          
          <p>
            Momentum's network monitoring and security services are built around giving you that visibility and protection without requiring your internal team to become network specialists overnight.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Security Methodology</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: Eye, title: "Visibility", desc: "Full network visibility and analysis", highlight: "24/7 Monitoring" },
            { icon: Radar, title: "Real-time", desc: "Threat detection and response", highlight: "Threat Radar" },
            { icon: CheckCircle, title: "Resilient", desc: "Maximum uptime for your business", highlight: "Continuity" }
          ].map((card, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 md:p-10 bg-[#f8fafc] rounded-2xl md:rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-blue-100 group">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl shadow-blue-200">
                <card.icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1a233a] mb-2 group-hover:text-blue-600 transition-colors">{card.title}</h3>
              <p className="text-blue-600 font-bold text-xs mb-3 uppercase tracking-widest">{card.highlight}</p>
              <p className="text-gray-500 font-medium text-xs md:text-sm mb-0">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Client />
    </PageLayout>
  );
}
