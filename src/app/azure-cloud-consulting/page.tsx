"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function AzureCloudConsultingPage() {
  const description = "Manage Azure Cloud infrastructure. Migrate, deploy and monitor Azure cloud in a secure way to accelerate cloud adoption. What we cover: Compute Services, Storage & Active Directory, Data Analytics & AI, Network Services, Cloud Migration, Cloud Operates, DevOps Advising, and Cloud Optimize Advising. Messaging Consultancy services to manage messaging infrastructure and monitor mail servers and mail files in a secure way. Support services on platform like Microsoft Office 365, G Suite, Messaging Administration, User & Role Management, and License consulting as per customer requirements.";

  return (
    <PageLayout
      title="Microsoft Azure Cloud Consulting"
      breadcrumb="HOME / AZURE CLOUD CONSULTING"
      description={description}
      imageSrc="/cloud/microsoft-cloud.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
