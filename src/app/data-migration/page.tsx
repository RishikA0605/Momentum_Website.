"use client";
import React from "react";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";
import { Cloud, Repeat, MonitorSmartphone } from "lucide-react";

export default function DataMigrationPage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg md:text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "Moving your data to a new platform shouldn't mean days of disruption and crossed fingers"
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        G Suite, Microsoft 365, OneDrive, Google Drive, Exchange, Lotus Notes — migrated securely and completely.
      </p>
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        Switching cloud platforms is one of those decisions that looks straightforward on paper until you're deep in the middle of it. At Momentum, we make sure it stays simple.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Data Migration"
      breadcrumb="HOME / DATA MIGRATION"
      description={introDescription}
      imageSrc="/cloud/migration.jpeg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-base md:text-lg leading-relaxed">
          <p>
            Emails go missing, folder structures don't transfer cleanly, shared drives end up in the wrong hands, and suddenly a two-day project has turned into a two-week problem. Whether you're moving from G Suite to Microsoft 365 or consolidating environments, we manage the entire process so your team barely notices the switch happened. 
          </p>
          <p>
            Our migration service covers the full spectrum of cloud transfers. Each migration is handled with a clear plan: we audit what you have, map it to where it's going, run controlled transfer batches to catch issues early, and verify everything on the other side.
          </p>
          <p>
            We also take care of the details that often get overlooked — user permissions, shared calendars, contact lists, and mobile device access. Momentum handles both, with post-migration support built in so any stragglers are caught and resolved quickly.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Seamless Cloud Migration</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: Cloud, title: "Platforms", desc: "G Suite, M365 & more" },
            { icon: Repeat, title: "Transfer", desc: "Encrypted end-to-end" },
            { icon: MonitorSmartphone, title: "Includes", desc: "Device & app management" }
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
