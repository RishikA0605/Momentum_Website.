"use client";
import Client from '@/components/Client';
import PageLayout from "@/lib/ui/layout";

export default function DataMigrationPage() {
  const description = "Data migration is the process of moving data from one location to another, one format to another, or one application to another. We specialize in seamless data migrations with zero data loss and minimal downtime. Whether you are moving to a new server, transitioning to the cloud, or upgrading your database systems, our experts ensure a smooth transition of your critical business information.";

  return (
    <PageLayout
      title="Data Migration"
      breadcrumb="HOME / DATA MIGRATION"
      description={description}
      imageSrc="/cloud/migration.jpeg"
      bannerImage="/cloud/cloud_banner-2.jpg"
    >
      <Client />
    </PageLayout>
  );
}
