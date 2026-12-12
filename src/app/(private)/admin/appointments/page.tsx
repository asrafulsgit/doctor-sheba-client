import AdminAppointments from "@/components/admin/appointments/Appointments";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Admin Appointments",
  description:
    "Review and manage appointment records in the protected DoctorSheba administration workspace.",
  path: "/admin/appointments",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <AdminAppointments />
    </Suspense>
  );
};

export default page;
