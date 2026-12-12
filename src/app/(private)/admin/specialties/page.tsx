import AdminSpecialties from "@/components/admin/specialties/Specialties";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Specialty Administration",
  description:
    "Create, review, and manage the medical specialties listed in DoctorSheba's protected administration workspace.",
  path: "/admin/specialties",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <AdminSpecialties />
    </Suspense>
  );
};

export default page;
