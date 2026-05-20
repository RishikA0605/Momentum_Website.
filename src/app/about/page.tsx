"use client";

import PageLayout from "@/lib/ui/layout";
import AboutMiddle1 from "@/components/About-middle1";

export default function AboutPage() {
  const description = "Momentum IT Services LLP is a Microsoft & Google Cloud Partner with customer success experience & helping their client to transform their business. We do not only help you to grow your business but also help you out completely transform your business in a new way to utilize the power of latest offerings. The company’s areas of expertise include Systems and Network Installation, Computer Hardware and Peripherals, Security, Software Support, Server Support, Project Management and Messaging Solution. We deliver a wide range of IT services, all of them designed with our customers’ needs in mind to provide the right technical and business assistance.";

  return (
    <PageLayout
      title="About Us"
      breadcrumb="HOME / ABOUT US"
      description={description}
      imageSrc="/AboutPg/About1.jpg"
      bannerImage="/AboutPg/About_banner-1.jpg"
    >
      <AboutMiddle1 />
    </PageLayout>
  );
}
