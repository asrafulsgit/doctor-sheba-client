import DoctorSchedules from "@/components/doctor/schedules/Schedules";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Doctor Schedules",
  description:
    "Review available and scheduled appointment slots in the protected DoctorSheba doctor workspace.",
  path: "/doctor/schedules",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><DoctorSchedules /></Suspense>;
};

export default page;
