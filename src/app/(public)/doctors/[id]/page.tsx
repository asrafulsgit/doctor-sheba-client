import DoctorProfile from "@/components/doctor/doctorProfile/DoctorProfile";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return createPageMetadata({
    title: "Doctor Profile",
    description:
      "View a doctor's specialties, qualifications, experience, consultation details, schedules, and patient reviews on DoctorSheba.",
    path: `/doctors/${encodeURIComponent(id)}`,
    noindex: true,
  });
}

const page = () => {
  return <DoctorProfile />;
};

export default page;
