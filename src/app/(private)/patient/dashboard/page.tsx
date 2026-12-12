import PatientDashboard from "@/components/patient/dashboard/Dashboard";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Patient Dashboard",
  description:
    "Review your health summary and upcoming care in the protected DoctorSheba patient workspace.",
  path: "/patient/dashboard",
  noindex: true,
});

const page = () => {
  return <PatientDashboard />;
};

export default page;
