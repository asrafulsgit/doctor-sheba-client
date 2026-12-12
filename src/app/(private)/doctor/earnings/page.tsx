import DoctorEarnings from "@/components/doctor/earnings/Earnings";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Earnings & Payments",
  description:
    "Review earnings summaries and payment records in the protected DoctorSheba doctor workspace.",
  path: "/doctor/earnings",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><DoctorEarnings /></Suspense>;
};

export default page;
