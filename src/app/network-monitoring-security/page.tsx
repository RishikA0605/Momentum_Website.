"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function NetworkMonitoringSecurityPage() {
  const description = "Network monitoring and security are critical components of an organization’s overall IT strategy. Network monitoring refers to the continuous monitoring of a network to ensure that it is functioning correctly, and security refers to the measures that are taken to protect the network from potential threats and vulnerabilities. The goal of network monitoring and security is to ensure the availability, performance, and security of the network, and to prevent downtime, data loss, and other issues that could have a negative impact on the organization.";

  return (
    <PageLayout
      title="Network Monitoring & Security"
      breadcrumb="HOME / NETWORK MONITORING & SECURITY"
      description={description}
      imageSrc="/cloud/Network-Monitoring.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
