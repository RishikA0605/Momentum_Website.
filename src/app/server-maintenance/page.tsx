"use client";
import React from "react";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";
import { Zap, Shield, Database } from "lucide-react";

export default function ServerMaintenancePage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg md:text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "A server that isn't maintained regularly is just a downtime waiting to happen"
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        Routine checks, software updates, hardware monitoring, and data backups — handled before problems find you.
      </p>
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        Server maintenance is easy to deprioritise until the moment your server goes down at the worst possible time. Regular maintenance is exactly what prevents that.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Server Maintenance"
      breadcrumb="HOME / SERVER MAINTENANCE"
      description={introDescription}
      imageSrc="/cloud/Server.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-base md:text-lg leading-relaxed">
          <p>
            Servers don't fail randomly. They fail because patches were skipped, hardware warnings were ignored, and backups weren't verified. We separate organisations that have reliable uptime from those that don't through unglamorous but essential routine updates and hardware checks.
          </p>
          <p>
            The security angle matters more than most realise. An unpatched server isn't just a performance risk — it's an open door. Cybercriminals actively look for known vulnerabilities. Staying on top of security patches isn't optional; it's a foundational requirement for any modern business.
          </p>
          <p>
            At <strong>Momentum</strong>, server maintenance is an ongoing commitment. We schedule regular checks, monitor hardware health, and ensure your backups are always ready. If your servers lack a proper maintenance routine, let's talk before uncertainty becomes a problem.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Proactive Server Care</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: Zap, title: "Proactive", desc: "Not reactive fixes" },
            { icon: Shield, title: "Zero Gaps", desc: "In security patches" },
            { icon: Database, title: "Reliable", desc: "Tested data backups" }
          ].map((card, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 md:p-10 bg-[#f8fafc] rounded-2xl md:rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-blue-100 group">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl shadow-blue-200">
                <card.icon className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-[#1a233a] mb-2 group-hover:text-blue-600 transition-colors">{card.title}</h3>
              <p className="text-gray-500 font-medium text-xs md:text-sm mb-0 uppercase tracking-widest">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Client />
    </PageLayout>
  );
}
