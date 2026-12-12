import DoctorPatients from "@/components/doctor/patients/Patients";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Patients",
  description:
    "Find patients with records related to your practice in the protected DoctorSheba doctor workspace.",
  path: "/doctor/patients",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><DoctorPatients /></Suspense>;
};

export default page;
