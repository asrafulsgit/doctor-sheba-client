import CreateHealthTipForm from "@/components/doctor/healthTips/CreateHealthTip";

import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Create a Health Tip",
  description:
    "Write a new educational health tip for DoctorSheba in the protected doctor workspace.",
  path: "/doctor/health-tips/create",
  noindex: true,
});

const page = () => {
  return <CreateHealthTipForm />;
};

export default page;
