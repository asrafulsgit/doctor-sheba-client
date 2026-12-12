import DoctorSettings from "@/components/doctor/settings/Settings";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Doctor Settings",
  description:
    "Update your doctor profile and practice settings in the protected DoctorSheba workspace.",
  path: "/doctor/settings",
  noindex: true,
});

const page = () => {
  return <DoctorSettings />;
};

export default page;
