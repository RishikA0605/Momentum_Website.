"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function InfrastructureManagementPage() {
  const description = "Infrastructure management is a branch of IT services that deals with the maintenance, operation, and administration of an organization's critical information systems. We provide comprehensive management of your hardware, software, networks, and data centers. Our goal is to minimize downtime, optimize resource utilization, and ensure that your infrastructure can scale with your business needs. By outsourcing your infrastructure management to us, you gain access to world-class expertise and cutting-edge monitoring tools.";

  return (
    <PageLayout
      title="Infrastructure Management"
      breadcrumb="HOME / INFRASTRUCTURE MANAGEMENT"
      description={description}
      imageSrc="/cloud/infrastructure.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
