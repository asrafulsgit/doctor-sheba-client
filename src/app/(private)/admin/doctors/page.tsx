import AdminDoctors from "@/components/admin/doctors/Doctors";
import { Suspense } from "react";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Doctor Administration",
  description:
    "Search and manage doctor records in the protected DoctorSheba administration workspace.",
  path: "/admin/doctors",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <AdminDoctors />
    </Suspense>
  );
};

export default page;
