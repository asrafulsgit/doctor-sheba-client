import PatientPayments from "@/components/patient/payments/Payments";
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Payment History",
  description:
    "View your payment records and related appointment charges in the protected DoctorSheba patient workspace.",
  path: "/patient/payments",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <PatientPayments />
    </Suspense>
  );
};

export default page;
