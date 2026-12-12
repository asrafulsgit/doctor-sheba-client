import PatientPrescriptions from "@/components/patient/prescriptions/Prescriptions";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Prescriptions",
  description:
    "View and download prescriptions associated with your account in the protected DoctorSheba patient workspace.",
  path: "/patient/prescriptions",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <PatientPrescriptions />
    </Suspense>
  );
};

export default page;
