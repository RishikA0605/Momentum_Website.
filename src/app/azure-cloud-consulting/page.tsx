"use client";
import React from "react";
import Client from "@/components/Client";
import PageLayout from "@/lib/ui/layout";
import { Cloud, Layers, MessageSquare } from "lucide-react";

export default function AzureCloudConsultingPage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-lg md:text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "Moving to Azure is only the beginning — getting it to actually work for your business is where most teams get stuck"
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        Compute, storage, networking, AI, cloud migration and optimisation — managed end to end.
      </p>
      <p className="text-gray-600 leading-relaxed text-base md:text-lg">
        Microsoft Azure is one of the most capable cloud platforms available — but capability and simplicity aren't the same thing. Momentum's Azure cloud consulting service exists to close that gap.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Microsoft Azure Cloud Consulting"
      breadcrumb="HOME / AZURE CLOUD CONSULTING"
      description={introDescription}
      imageSrc="/cloud/microsoft-cloud.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-base md:text-lg leading-relaxed">
          <p>
            Between configuring compute services, managing storage and Active Directory, setting up network services securely, and keeping everything compliant and cost-efficient, there's a lot of ground to cover before Azure starts working the way it should. We help organisations migrate workloads to Azure, deploy environments the right way from day one, and put monitoring in place that catches problems before they reach your users.
          </p>
          <p>
            Our consulting covers the full Azure stack — from data analytics and AI services to DevOps advising and cloud optimisation. If you're already on Azure but suspect you're paying for more than you're using, our <strong>Cloud Optimise Advising</strong> service takes a hard look at what's running and where the waste is. 
          </p>
          <p>
            Alongside Azure infrastructure, Momentum also provides <strong>messaging consultancy</strong> for organisations managing complex mail environments. Whether you're on Microsoft 365, G Suite, or a hybrid setup, we handle messaging administration, monitor mail servers, and manage user roles in a way that actually reflects how your team works.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Expert Azure Advisory</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: Cloud, title: "Platform", desc: "Microsoft Azure" },
            { icon: Layers, title: "Services", desc: "Compute, DevOps, AI & more" },
            { icon: MessageSquare, title: "Also includes", desc: "Messaging consultancy" }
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