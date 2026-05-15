"use client";
import React from "react";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";
import { ShieldCheck, Lock, Fingerprint } from "lucide-react";

export default function AuthenticationPage() {
  const introDescription = (
    <div className="space-y-6">
      <blockquote className="border-l-4 border-blue-600 pl-4 italic text-xl text-[#1a233a] mb-6 font-medium bg-blue-50/30 py-3 pr-4 rounded-r-lg">
        "If your systems can't tell who's knocking, they can't decide who gets in."
      </blockquote>
      <p className="text-blue-600 font-bold mb-4 text-lg md:text-xl">
        Password verification, multi-factor authentication, device trust, and access control — built into every layer.
      </p>
      <p className="text-gray-600 leading-relaxed text-lg">
        At <strong>Momentum</strong>, we know that keeping your digital environment secure starts well before anyone even lands on your homepage. Authentication sits at the very foundation of that security.
      </p>
    </div>
  );

  return (
    <PageLayout
      title="Authentication"
      breadcrumb="HOME / AUTHENTICATION"
      description={introDescription}
      imageSrc="/cloud/Authenticate.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <div className="max-w-4xl mx-auto px-4 mb-24">
        <div className="space-y-8 text-gray-600 text-lg leading-relaxed">
          <p>
            Think of authentication as the front door of your business: without the right key, nobody gets in. Whether you're running a SaaS platform, a client portal, or an internal dashboard, making sure the right people access the right things is something we take seriously, and build into every solution we deliver.
          </p>
          <p>
            The most familiar form of authentication is the classic username-and-password combination. But relying on a single password alone leaves real gaps. That's why Momentum implements <strong>two-factor authentication (2FA)</strong> across our managed services wherever it's applicable.
          </p>
          <p>
            By pairing a password with a second layer — such as a one-time code sent to a trusted device, a hardware security token, or a biometric like a fingerprint — we dramatically reduce the risk of unauthorized access. It's a straightforward step that makes an enormous difference to your security posture.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 p-6 md:p-16 mb-24 relative overflow-hidden max-w-7xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-60 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1a233a] tracking-tight">Comprehensive Protection</h2>
          <div className="w-20 h-2 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
          {[
            { icon: Lock, title: "Method", desc: "Password + 2FA" },
            { icon: ShieldCheck, title: "Coverage", desc: "All managed services" },
            { icon: Fingerprint, title: "Options", desc: "Token, Biometric, OTP" }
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
