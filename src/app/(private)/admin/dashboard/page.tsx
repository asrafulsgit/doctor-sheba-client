import AdminDashboard from "@/components/admin/dashboard/Dashboard";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Platform Dashboard",
  description:
    "View platform metrics and operational summaries in the protected DoctorSheba administration workspace.",
  path: "/admin/dashboard",
  noindex: true,
});

const page = () => {
  return <AdminDashboard />;
};

export default page;
