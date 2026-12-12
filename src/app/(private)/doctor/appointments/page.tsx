import DoctorAppointments from "@/components/doctor/appointments/Appointments";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Doctor Appointments",
  description:
    "Review and manage your patient appointments in the protected DoctorSheba practice workspace.",
  path: "/doctor/appointments",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}>
      <DoctorAppointments />
    </Suspense>;
};

export default page;
