import UpdateHealthTip from "@/components/doctor/healthTips/UpdateHealthTip";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return createPageMetadata({
    title: "Update Health Tip",
    description:
      "Edit an authored health tip in the protected DoctorSheba doctor workspace.",
    path: `/doctor/health-tips/${encodeURIComponent(slug)}/update`,
    noindex: true,
  });
}

const page = () => {
  return <UpdateHealthTip />;
};

export default page;
