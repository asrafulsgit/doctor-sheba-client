import DoctorSchedules from "@/components/admin/doctors/DoctorSchedules";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createPageMetadata({
    title: "Admin Doctor Schedules",
    description:
      "Review and manage schedules for a doctor in the protected DoctorSheba administration workspace.",
    path: `/admin/doctors/schedules/${encodeURIComponent(id)}`,
    noindex: true,
  });
}

const page = () => {
  return <DoctorSchedules />;
};

export default page;
