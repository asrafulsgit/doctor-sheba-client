import HealthTipDetails from "@/components/public/health-tips/HealthTipDetials";

import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return createPageMetadata({
    title: "Health Article",
    description:
      "Read general educational health information on DoctorSheba. Health tips do not diagnose conditions or replace advice from a qualified healthcare professional.",
    path: `/health-tips/${encodeURIComponent(slug)}`,
    noindex: true,
  });
}

const page = () => {
  return <HealthTipDetails />;
};

export default page;
