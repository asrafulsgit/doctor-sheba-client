import PatientAppointments from "@/components/patient/appointments/Appointments";
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Appointments",
  description:
    "Review and filter your upcoming and past appointments in the protected DoctorSheba patient workspace.",
  path: "/patient/appointments",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><PatientAppointments /></Suspense>;
};

export default page;
