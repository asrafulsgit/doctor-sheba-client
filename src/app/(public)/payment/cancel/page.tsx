import PaymentCancel from "@/components/patient/payment/Cancel";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Payment Cancelled",
  description:
    "Review the appointment payment status after leaving the payment provider checkout flow. Sign in to manage your DoctorSheba appointments.",
  path: "/payment/cancel",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}>
      <PaymentCancel />
    </Suspense>;
};

export default page;
