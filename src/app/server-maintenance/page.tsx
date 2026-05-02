"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function ServerMaintenancePage() {
  const description = "Server maintenance is the process of performing regular checks and updates to ensure that a server is operating correctly and securely. This can include tasks such as applying software updates, checking for hardware failures, and backing up data. The goal of server maintenance is to prevent downtime, ensure data reliability, and maintain the security of the server and the data it stores. Software updates: Installing security patches and software updates to ensure that the server is running the latest and most secure version of the operating system and any applications that are installed.";

  return (
    <PageLayout
      title="Server Maintenance"
      breadcrumb="HOME / SERVER MAINTENANCE"
      description={description}
      imageSrc="/cloud/Server.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
