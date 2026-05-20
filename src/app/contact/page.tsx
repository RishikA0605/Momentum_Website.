"use client";

import React, { useState } from "react";
import PageLayout from "@/lib/ui/layout";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaCheckCircle,
    FaTimes
} from "react-icons/fa";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });
    const [showSuccess, setShowSuccess] = useState(false);
    const [activeMap, setActiveMap] = useState<"goa" | "delhi">("goa");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name.trim()) {
            setShowSuccess(true);
            // Reset form fields
            setFormData({
                name: "",
                email: "",
                phone: "",
                message: ""
            });
            // Hide popup after 5 seconds
            setTimeout(() => setShowSuccess(false), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const description = (
        <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
                We are here to help you with any questions or concerns you may have.
                Reach out to us through any of the channels below or fill out the form,
                and our team will get back to you as soon as possible.
            </p>
        </div>
    );

    return (
        <PageLayout
            title="Contact Us"
            breadcrumb="HOME / CONTACT US"
            description={description}
            imageSrc="/AboutPg/about4.jpg"
            bannerImage="/contactbanner.jpg"
        >
            {/* Success Popup */}
            {showSuccess && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[1001] w-[90%] max-w-xl animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="bg-white border-l-8 border-green-500 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-8 relative overflow-hidden">
                        {/* Decorative background element */}
                        <div className="absolute -right-4 -top-4 text-green-50 opacity-10">
                            <FaCheckCircle size={120} />
                        </div>
                        
                        <div className="flex items-start gap-5 relative z-10">
                            <div className="bg-green-100 p-3 rounded-full text-green-600 flex-shrink-0">
                                <FaCheckCircle size={28} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-gray-900">Success!</h3>
                                <p className="text-green-600 font-medium text-lg leading-relaxed">
                                    Thanks for being with us, <span className="font-black text-green-700">{formData.name}</span>. 
                                    We got your e-mail! We'll reply you very soon...
                                </p>
                            </div>
                            <button 
                                onClick={() => setShowSuccess(false)}
                                className="ml-auto text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <FaTimes size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Contact Cards & Map Section */}
            <section className="relative -mt-16 z-20 px-4">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {/* Phone Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-6 group hover:-translate-y-2 transition-all duration-300">
                            <div className="bg-blue-600 p-4 rounded-xl text-white shadow-lg shadow-blue-200">
                                <FaPhoneAlt size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Contacts us</h3>
                                <p className="text-gray-500 font-medium">+91 9910744922</p>
                            </div>
                        </div>

                        {/* Email Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-6 group hover:-translate-y-2 transition-all duration-300">
                            <div className="bg-blue-600 p-4 rounded-xl text-white shadow-lg shadow-blue-200">
                                <FaEnvelope size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Your Email</h3>
                                <p className="text-gray-500 font-medium">info@momentumitservices.in</p>
                            </div>
                        </div>

                        {/* Goa Location Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-6 group hover:-translate-y-2 transition-all duration-300">
                            <div className="bg-blue-600 p-4 rounded-xl text-white shadow-lg shadow-blue-200 flex-shrink-0">
                                <FaMapMarkerAlt size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Goa Office</h3>
                                <p className="text-gray-500 font-medium leading-tight text-sm">F-9, 1st Floor, Philip Retreat, Cunchelim, Mapusa - 403507</p>
                            </div>
                        </div>

                        {/* Delhi Location Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex items-center gap-6 group hover:-translate-y-2 transition-all duration-300">
                            <div className="bg-blue-600 p-4 rounded-xl text-white shadow-lg shadow-blue-200 flex-shrink-0">
                                <FaMapMarkerAlt size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Delhi Office</h3>
                                <p className="text-gray-500 font-medium leading-tight text-sm">101 Pratap Nagar, Mayur Vihar, Phase 1, Delhi 110091</p>
                            </div>
                        </div>
                    </div>

                    {/* Map Selection Tabs */}
                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                        <button
                            onClick={() => setActiveMap("goa")}
                            className={`px-8 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 shadow-md ${
                                activeMap === "goa"
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-300 scale-105"
                                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100"
                            }`}
                        >
                            Goa Head Office Map
                        </button>
                        <button
                            onClick={() => setActiveMap("delhi")}
                            className={`px-8 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 shadow-md ${
                                activeMap === "delhi"
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-300 scale-105"
                                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-100"
                            }`}
                        >
                            Delhi Branch Office Map
                        </button>
                    </div>

                    {/* Google Map */}
                    <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white transition-all duration-500">
                        {activeMap === "goa" ? (
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.757018861162!2d73.81814731485098!3d15.597510189173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfea9634d0b0b1%3A0x6335967008064d1f!2sMomentum%20IT%20Services!5e0!3m2!1sen!2sin!4v1714567890123!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        ) : (
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.4150532289454!2d77.28601137633276!3d28.602353175681604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4fa8e2ea557%3A0x7d028fa2d5a374b5!2s101%2C%20Pratap%20Nagar%2C%20Mayur%20Vihar%20Phase%201%2C%20Delhi%2C%20110091!5e0!3m2!1sen!2sin!4v1714567999999!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        )}
                    </div>
                </div>
            </section>

            {/* Newsletter Bar */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-7xl">
                    <div className="bg-blue-600 p-8 md:p-12 rounded-[2rem] flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                        {/* Decorative Background */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

                        <h2 className="text-3xl md:text-4xl font-black text-white z-10">
                            Subscribe To Our Newsletter
                        </h2>

                        <div className="flex w-full lg:w-auto max-w-md z-10">
                            <input
                                type="email"
                                placeholder="Your e-mail address"
                                className="flex-grow px-6 py-4 rounded-l-xl outline-none text-gray-800 font-medium"
                            />
                            <button className="bg-[#0b0e1a] text-white px-8 py-4 rounded-r-xl font-bold hover:bg-black transition-colors uppercase tracking-wider text-sm">
                                Submit now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Get in Touch Section */}
            <section className="py-24 px-4 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Left Column */}
                        <div className="lg:w-1/2 space-y-10">
                            <div>
                                <h2 className="text-4xl font-black text-gray-900 mb-6">Get in touch with us</h2>
                                <p className="text-gray-500 text-lg leading-relaxed">
                                    We deliver a wide range of IT services, all of them designed with our customers' needs in mind to provide the right technical and business assistance.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-lg text-orange-500 flex-shrink-0">
                                        <FaMapMarkerAlt size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-xs uppercase tracking-wider text-orange-600 block mb-0.5">Goa Head Office</span>
                                        <p className="text-gray-700 font-medium leading-relaxed">
                                            F-9, 1st Floor, Philip Retreat, Cunchelim, St. Jose Vaddo Mapusa - 403507
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-lg text-orange-500 flex-shrink-0">
                                        <FaMapMarkerAlt size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-xs uppercase tracking-wider text-orange-600 block mb-0.5">Delhi Branch Office</span>
                                        <p className="text-gray-700 font-medium leading-relaxed">
                                            101 Pratap Nagar, Mayur Vihar, Phase 1, Delhi 110091
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-lg text-orange-500 flex-shrink-0">
                                        <FaPhoneAlt size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-xs uppercase tracking-wider text-orange-600 block mb-0.5">Phone Number</span>
                                        <p className="text-gray-700 font-medium">+91 9910744922</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-orange-100 p-3 rounded-lg text-orange-500 flex-shrink-0">
                                        <FaEnvelope size={20} />
                                    </div>
                                    <div>
                                        <span className="font-bold text-xs uppercase tracking-wider text-orange-600 block mb-0.5">Email Address</span>
                                        <p className="text-gray-700 font-medium">info@momentumitservices.in</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column (Form) */}
                        <div className="lg:w-1/2">
                            <div className="bg-[#ffc13b] p-10 md:p-14 rounded-3xl shadow-2xl shadow-orange-100">
                                <form className="space-y-8" onSubmit={handleSubmit}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-white font-bold text-sm">Name*</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your Name"
                                                className="w-full bg-white px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-gray-300 text-gray-800 font-medium"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-white font-bold text-sm">Email*</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="example@email.com"
                                                className="w-full bg-white px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-gray-300 text-gray-800 font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-white font-bold text-sm">Contact Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Your Contact Number"
                                            className="w-full bg-white px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-gray-300 text-gray-800 font-medium"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-white font-bold text-sm">Your Message*</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your Message Here"
                                            rows={5}
                                            className="w-full bg-white px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-white/50 transition-all placeholder:text-gray-300 resize-none text-gray-800 font-medium"
                                        ></textarea>
                                    </div>

                                    <button 
                                        type="submit"
                                        className="w-full md:w-auto bg-white/10 hover:bg-white/20 text-white border-2 border-white font-bold py-5 px-12 rounded-xl transition-all flex items-center justify-center gap-3 group"
                                    >
                                        Send Message <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}

