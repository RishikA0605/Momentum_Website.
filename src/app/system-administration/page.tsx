"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function SystemAdministrationPage() {
  const description = "System administration is the process of managing and maintaining the computer systems and networks of an organization. System administrators are responsible for ensuring the availability, performance, and security of the systems and networks under their control.";

  return (
    <PageLayout
      title="System Administration"
      breadcrumb="HOME / SYSTEM ADMINISTRATION"
      description={description}
      imageSrc="/cloud/Syste.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
