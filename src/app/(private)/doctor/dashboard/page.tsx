import DoctorDashboard from "@/components/doctor/dashboard/Dashboard";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Doctor Dashboard",
  description:
    "Review today's appointments, recent activity, and practice summaries in the protected DoctorSheba doctor workspace.",
  path: "/doctor/dashboard",
  noindex: true,
});

const page = () => {
  return <DoctorDashboard />;
};

export default page;
