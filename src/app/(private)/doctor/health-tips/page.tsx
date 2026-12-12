import MyHealthTips from "@/components/doctor/healthTips/MyHealthTips";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Health Tips",
  description:
    "Manage health tips you have authored, including their publication status, in the protected DoctorSheba doctor workspace.",
  path: "/doctor/health-tips",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <MyHealthTips />
    </Suspense>
  );
};

export default page;
