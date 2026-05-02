"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function CloudStoragePage() {
  const description = "Cloud storage is a type of data storage where data is stored on remote servers that can be accessed from anywhere with an internet connection. Instead of storing data on a local hard drive or other physical storage device, data is stored in the cloud, which is a network of remote servers managed by a cloud storage provider. The main advantage of cloud storage is that it allows users to access their data from anywhere, on any device, as long as they have an internet connection. This makes it an ideal solution for individuals and organizations that need to store and access large amounts of data from multiple locations. Additionally, cloud storage providers typically offer more storage capacity than local storage solutions";

  return (
    <PageLayout
      title="Cloud Storage"
      breadcrumb="HOME / CLOUD STORAGE"
      description={description}
      imageSrc="/cloud/cloud3.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
