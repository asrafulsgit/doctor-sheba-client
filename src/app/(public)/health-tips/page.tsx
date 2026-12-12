import HealthTips from "@/components/public/health-tips/HealthTips"; 
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Health Tips",
  description:
    "Browse general health information from DoctorSheba to prepare questions for a doctor. These educational articles do not replace professional diagnosis or treatment.",
  path: "/health-tips",
});

const page = () => {
  return <Suspense fallback={null}><HealthTips /></Suspense>;
};

export default page;
