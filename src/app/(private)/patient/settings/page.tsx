import PatientSettings from "@/components/patient/settings/Settings";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Account Settings",
  description:
    "Update account details and password settings in the protected DoctorSheba patient workspace.",
  path: "/patient/settings",
  noindex: true,
});

const page = () => {
  return <PatientSettings />;
};

export default page;
