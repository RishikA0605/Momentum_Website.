import React from "react";
import PageLayout from "@/lib/ui/layout";

export default function EmailServicesPage() {
    const description = (
        <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
                Email services are a type of information technology (IT) service that provides individuals and organizations with a means of communicating electronically. Messaging Consultancy services to manage messaging infrastructure and monitor mail servers and mail files in a secure way. Support services on platform like Microsoft Office 365, G Suite, Messaging Administration, User & Role Management, and License consulting as per customer requirements.
            </p>

        </div>
    );

    return (
        <PageLayout
            title="Email Services"
            breadcrumb="HOME / PRODUCTS / EMAIL SERVICES"
            description={description}
            imageSrc="/product/email.png"
            bannerImage="/banner.jpg"
        />
    );
}
