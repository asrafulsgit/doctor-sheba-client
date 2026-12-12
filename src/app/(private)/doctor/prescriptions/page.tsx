import DoctorPrescriptions from "@/components/doctor/prescriptions/Prescriptions";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Doctor Prescriptions",
  description:
    "Browse prescriptions created through your DoctorSheba practice in the protected doctor workspace.",
  path: "/doctor/prescriptions",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}><DoctorPrescriptions /></Suspense>;
};

export default page;
