import AdminSchedules from "@/components/admin/schedules/Schedules";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "All Doctor Schedules",
  description:
    "Review and create doctor availability schedules in the protected DoctorSheba administration workspace.",
  path: "/admin/schedules",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <AdminSchedules />
    </Suspense>
  );
};

export default page;
