import React from "react";
import PageLayout from "@/lib/ui/layout";

export default function SoftwareLicensesPage() {
    const description = (
        <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
                Software licenses are agreements between software developers and users that specify the terms and conditions under which the software can be used. A software license defines what the user is allowed to do with the software, and typically includes restrictions on the number of computers the software can be installed on, the length of time the software can be used, and the scope of support and upgrades provided by the software vendor.</p>
            <ul className="grid   gap-4">
                {[
                    "Commercial software licenses: These are licenses for software that is sold to customers for a fee. They usually come with strict restrictions on how the software can be used, and the user must agree to these terms in order to use the software.",
                    "Open-source software licenses: These are licenses for software that is made available to the public for free, and users are free to use, modify, and distribute the software as they see fit. Examples of open-source software include the Linux operating system and the Apache web server.",


                ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                        <div className="w-7 h-2 bg-blue-600 rounded-full" />
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <PageLayout
            title="Software Licenses"
            breadcrumb="HOME / PRODUCTS / SOFTWARE LICENSES"
            description={description}
            imageSrc="/product/license.jpg"
            bannerImage="/banner.jpg"
        />
    );
}
