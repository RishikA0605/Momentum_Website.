"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function DataBackupDisasterRecoveryPage() {
  const description = "Data backup and disaster recovery are essential components of an organization’s overall IT strategy. The goal of data backup and disaster recovery is to ensure that critical data and systems are protected in the event of a disaster or other unexpected event, and to minimize downtime and data loss. Data backup involves regularly creating copies of important data and storing them in a safe and secure location. This enables organizations to quickly restore data in the event of a disaster or data loss. Disaster recovery, on the other hand, involves having a plan in place for how to respond to a disaster or other unexpected event, and to quickly restore critical systems and data. ";

  return (
    <PageLayout
      title="Data Backup & Disaster Recovery"
      breadcrumb="HOME / DATA BACKUP & DISASTER RECOVERY"
      description={description}
      imageSrc="/cloud/Data-Backup.jpg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
