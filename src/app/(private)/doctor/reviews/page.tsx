import DoctorReviews from "@/components/doctor/reviews/Reviews";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Reviews",
  description:
    "Review patient feedback and rating summaries in the protected DoctorSheba doctor workspace.",
  path: "/doctor/reviews",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><DoctorReviews /></Suspense>;
};

export default page;
