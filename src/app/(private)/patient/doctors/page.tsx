import PatientMyDoctors from "@/components/patient/my-doctors/MyDoctors";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "My Doctors",
  description:
    "View doctors saved to or previously connected with your account in the protected DoctorSheba patient workspace.",
  path: "/patient/doctors",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <PatientMyDoctors />
    </Suspense>
  );
};

export default page;
