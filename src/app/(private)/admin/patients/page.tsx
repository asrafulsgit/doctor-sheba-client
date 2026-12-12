import AdminPatients from "@/components/admin/patients/Patients";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Administration",
  description:
    "Search patient accounts and records in the protected DoctorSheba administration workspace.",
  path: "/admin/patients",
  noindex: true,
});

const page = () => {
  return <Suspense fallback={null}>
        <AdminPatients />
      </Suspense>;
};

export default page;
