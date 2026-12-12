import CreateDoctor from "@/components/admin/doctors/CreateDoctor";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Create Doctor Account",
  description:
    "Create a doctor account in the protected DoctorSheba administration workspace.",
  path: "/admin/doctors/create",
  noindex: true,
});

const page = () => {
  return (
    <>
      <CreateDoctor />
    </>
  );
};

export default page;
