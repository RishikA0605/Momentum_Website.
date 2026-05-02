import React from "react";
import PageLayout from "@/lib/ui/layout";

export default function StorageSolutionsPage() {
    const description = (
        <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
                Storage solutions refer to the various methods and technologies used to store and manage data. There are two main types of storage solutions: on-premise storage and cloud storage. On-premise storage refers to storage systems that are located within a physical location, such as a business or home. This type of storage solution typically involves the use of physical storage devices, such as hard drives, tape drives, and flash drives, that are directly attached to a computer or network. The main advantage of on-premise storage is that the user has full control over the data and the storage system, and can access the data directly and quickly. </p>
        </div>
    );

    return (
        <PageLayout
            title="Storage Solutions"
            breadcrumb="HOME / PRODUCTS / STORAGE SOLUTIONS"
            description={description}
            imageSrc="/product/data.jpeg"
            bannerImage="/banner.jpg"
        />
    );
}
