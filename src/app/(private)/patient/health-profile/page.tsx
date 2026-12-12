import PatientHealthProfile from "@/components/patient/health-profile/HealthProfile";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Health Profile",
  description:
    "Maintain your personal health details in the protected DoctorSheba patient workspace.",
  path: "/patient/health-profile",
  noindex: true,
});

const page = () => {
  return <PatientHealthProfile />;
};

export default page;
