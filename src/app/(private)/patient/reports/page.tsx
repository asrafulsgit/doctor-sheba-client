import PatientReports from "@/components/patient/reports/Reports";
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Medical Reports",
  description:
    "Upload, review, and manage your medical reports in the protected DoctorSheba patient workspace.",
  path: "/patient/reports",
  noindex: true,
});

const page = () => {
  return (
    <Suspense fallback={null}>
      <PatientReports />
    </Suspense>
  );
};

export default page;
