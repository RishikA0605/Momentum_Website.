"use client";
import React from "react";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";
import { HardDrive, RefreshCw, LifeBuoy } from "lucide-react";

export default function DataBackupDisasterRecoveryPage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg md:text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "Losing your data isn't a question of if — it's a question of whether you're ready when it happens"
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        Scheduled backups, offsite storage, recovery planning, and system restoration — in place long before you ever need them.
      </p>
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        At Momentum, data backup is never an afterthought. We set up automated copies of your critical data and store them securely — both locally and offsite.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Data Backup & Disaster Recovery"
      breadcrumb="HOME / DATA BACKUP & DISASTER RECOVERY"
      description={introDescription}
      imageSrc="/cloud/Data-Backup.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-base md:text-lg leading-relaxed">
          <p>
            Every business generates data that matters — client records, financial files, project history, operational documents. The truth is that any of it can disappear in an instant: a ransomware attack, a hardware failure, or an accidental deletion. When something goes wrong, the answer isn't "how do we rebuild?" but "how quickly can we restore?" 
          </p>
          <p>
            Backup alone is only half the picture. Having copies of your data doesn't mean much if there's no clear plan for how to use them under pressure. That's where disaster recovery comes in. Momentum builds a structured recovery plan tailored to your business — mapping out exactly what gets restored first and who's responsible for what.
          </p>
          <p>
            Momentum tests your backup and recovery processes on a regular basis to make sure everything actually works when it counts. Systems change, teams grow, and data volumes shift — your recovery plan should keep pace with all of that. 
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Resilient Data Protection</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: HardDrive, title: "Backup Type", desc: "Local + offsite" },
            { icon: RefreshCw, title: "Schedule", desc: "Automated & regular" },
            { icon: LifeBuoy, title: "Recovery", desc: "Tested & documented" }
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
