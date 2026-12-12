import BecomeADoctor from "@/components/public/home/BecomeADoctor";
import EmergencyCta from "@/components/public/home/EmergencyCta";
import FeaturedDoctors from "@/components/public/home/FeaturedDoctors";
import FeaturedSpecialties from "@/components/public/home/FeaturedSpecialties";
import Hero from "@/components/public/home/Hero";
import HowItWorks from "@/components/public/home/HowItWorks";
import Services from "@/components/public/home/Services";
import Testimonials from "@/components/public/home/Testimonials";
import TrustedAndSafety from "@/components/public/home/TrustedAndSafety";
import WhyDoctorSheba from "@/components/public/home/WhyDoctorSheba";
import { getApplicationMetadata } from "@/lib/api/api-client";
import {
  createPageMetadata,
  getSiteUrl,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Find Doctors & Book Care",
  description:
    "DoctorSheba helps people in Bangladesh find doctors, compare specialties, book appointments, and manage health records through one online healthcare platform.",
  path: "/",
});

const page = async () => {
  const response = await getApplicationMetadata();
  const applicationMetadata = response?.data ?? null;
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "DoctorSheba",
        url: siteUrl,
        logo: new URL("/android-chrome-512x512.png", siteUrl).toString(),
        description:
          "An online healthcare platform for doctor discovery, appointments, and patient care management.",
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "DoctorSheba",
        url: siteUrl,
        inLanguage: "en-BD",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredData),
        }}
      />
      <Hero metadata={applicationMetadata}/>
      <FeaturedSpecialties />
      <FeaturedDoctors />
      <HowItWorks />
      <WhyDoctorSheba />
      <TrustedAndSafety />
      <Services />
      <BecomeADoctor metadata={applicationMetadata}/>
      <Testimonials />
      <EmergencyCta />
    </>
  );
};

export default page;
