import AdminAdmins from "@/components/admin/admins/Admins";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Manage Admin Users",
  description:
    "Manage DoctorSheba administrator accounts and review the user access available to platform staff.",
  path: "/admin/admins",
  noindex: true,
});

const page = () => {
  return <AdminAdmins />;
};

export default page;
