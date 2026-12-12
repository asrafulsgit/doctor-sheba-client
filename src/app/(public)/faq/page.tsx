import FAQ from "@/components/public/faq/FAQ";
import { FAQS } from "@/constants/faq";
import { createPageMetadata, serializeJsonLd } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers about discovering doctors, choosing appointment schedules, account access, payments, cancellations, specialties, and emergency care on DoctorSheba.",
  path: "/faq",
});

const page = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <FAQ />
    </>
  );
};

export default page;
