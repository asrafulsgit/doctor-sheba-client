import PaymentSuccess from "@/components/patient/payment/Success";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Payment Complete",
  description:
    "Review appointment and payment details returned from checkout, and access the invoice from your signed-in DoctorSheba account.",
  path: "/payment/success",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><PaymentSuccess /></Suspense>;
};

export default page;
